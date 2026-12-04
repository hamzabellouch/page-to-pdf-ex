// Service worker: converts the tab to PDF via the DevTools protocol (Page.printToPDF)

const PAPER = {
  A4:     { w: 8.27, h: 11.69 },
  A3:     { w: 11.69, h: 16.54 },
  Letter: { w: 8.5,  h: 11 },
  Legal:  { w: 8.5,  h: 14 }
};

const send = (target, method, params) => chrome.debugger.sendCommand(target, method, params);

function sanitize(name) {
  const clean = (name || "page")
    .replace(/[\\/:*?"<>|\u0000-\u001f]/g, "_")
    .trim()
    .slice(0, 100)
    .replace(/^[.\s]+|[.\s]+$/g, "");
  return clean || "page";
}

async function convertTab(tabId, opts) {
  const tab = await chrome.tabs.get(tabId);
  if (!tab.url || /^(chrome|edge|brave|opera|vivaldi|about|chrome-extension|devtools|view-source):/.test(tab.url) ||
      tab.url.startsWith("https://chromewebstore.google.com")) {
    throw new Error("This page can't be converted (browser-internal pages and extension stores are blocked).");
  }

  const target = { tabId };
  let attached = false;

  try {
    await chrome.debugger.attach(target, "1.3");
    attached = true;
    await send(target, "Page.enable");

    const evalJs = async (expression) => {
      const res = await send(target, "Runtime.evaluate", { expression, awaitPromise: true, returnByValue: true });
      if (res.exceptionDetails) {
        throw new Error(res.exceptionDetails.exception?.description || res.exceptionDetails.text || "Page script failed.");
      }
      return res.result.value;
    };

    // 1) Detect the current appearance (dark / light) so the PDF matches what the user sees
    const isDark = await evalJs(`matchMedia("(prefers-color-scheme: dark)").matches`);

    // 2) Keep screen styles (not print styles) + the same colour scheme as the live page
    const usePrintStyles = !opts.keepWindowSize && !!opts.printStyles;
    await send(target, "Emulation.setEmulatedMedia", {
      media: usePrintStyles ? "print" : "screen",
      features: [{ name: "prefers-color-scheme", value: isDark ? "dark" : "light" }]
    });

    // 3) Load lazy content by scrolling through the page
    const visibleOnly = opts.keepWindowSize && opts.capture === "visible";
    if (!visibleOnly) {
      await evalJs(`(async () => {
        const y0 = window.scrollY, step = window.innerHeight;
        const maxSteps = 40;
        let steps = 0;
        for (let y = 0; y < document.documentElement.scrollHeight && steps < maxSteps; y += step, steps++) {
          window.scrollTo({ top: y, behavior: "instant" });
          await new Promise(r => setTimeout(r, 120));
        }
        window.scrollTo({ top: y0, behavior: "instant" });
        return true;
      })()`);
    }

    // 4) Build the page geometry
    const MAX_INCHES = 200; // Chrome's maximum page dimension
    let params;

    if (opts.keepWindowSize) {
      const dims = await evalJs(`({
        w: document.documentElement.clientWidth,
        vh: document.documentElement.clientHeight,
        sy: Math.round(window.scrollY),
        fullH: Math.max(document.documentElement.scrollHeight, document.body ? document.body.scrollHeight : 0)
      })`);

      if (!dims || dims.w <= 0 || dims.vh <= 0) {
        throw new Error("Couldn't measure page dimensions (window may be minimized or hidden).");
      }

      const common = {
        landscape: false,
        printBackground: true,
        marginTop: 0, marginBottom: 0, marginLeft: 0, marginRight: 0,
        displayHeaderFooter: false,
        preferCSSPageSize: false,
        generateTaggedPDF: true
      };

      if (visibleOnly) {
        // Make every PDF page exactly one window tall, shift the document so the visible
        // top lands on a page boundary, then keep only that page.
        const pad = (dims.vh - (dims.sy % dims.vh)) % dims.vh;
        const page = Math.round((dims.sy + pad) / dims.vh) + 1;
        await evalJs(`(() => {
          const st = document.createElement("style");
          st.id = "__page_to_pdf_style";
          st.textContent = "html{padding-top:${pad}px !important} *{break-inside:auto !important;break-before:auto !important;break-after:auto !important}";
          document.documentElement.appendChild(st);
          return true;
        })()`);
        params = { ...common, paperWidth: dims.w / 96, paperHeight: dims.vh / 96, scale: 1, pageRanges: String(page) };
      } else if (opts.pageSplit === "multi") {
        // Multiple pages: maintain window width and viewport height, splitting content across pages
        params = { ...common, paperWidth: dims.w / 96, paperHeight: dims.vh / 96, scale: 1 };
      } else {
        // Whole page on ONE PDF page. If it is taller than Chrome's page limit,
        // scale everything down proportionally instead of splitting it.
        const total = dims.fullH + 2;
        const s = Math.max(0.1, Math.min(1, (MAX_INCHES - 1) * 96 / total));
        const paperHeight = (total * s) / 96;
        if (paperHeight > MAX_INCHES) {
          throw new Error("Page is too tall for a single PDF page. Please use \"Multiple pages\" instead.");
        }
        params = { ...common, paperWidth: (dims.w * s) / 96, paperHeight, scale: s, pageRanges: "1" };
      }
    } else {
      const paper = PAPER[opts.paper] || PAPER.A4;
      const headerTemplate = `<div style="font-size:8px;width:100%;padding:0 12mm;color:#666;"><span class="title"></span></div>`;
      const footerTemplate = `<div style="font-size:8px;width:100%;padding:0 12mm;color:#666;display:flex;justify-content:space-between;">
        <span class="url"></span><span><span class="pageNumber"></span> / <span class="totalPages"></span></span></div>`;
      params = {
        landscape: !!opts.landscape,
        printBackground: !!opts.background,
        paperWidth: paper.w,
        paperHeight: paper.h,
        scale: Math.min(2, Math.max(0.1, (Number(opts.scale) || 100) / 100)),
        marginTop: 0.4, marginBottom: 0.4, marginLeft: 0.4, marginRight: 0.4,
        displayHeaderFooter: !!opts.headerFooter,
        headerTemplate: opts.headerFooter ? headerTemplate : "",
        footerTemplate: opts.headerFooter ? footerTemplate : "",
        preferCSSPageSize: false,
        generateTaggedPDF: true
      };
    }

    const { data } = await send(target, "Page.printToPDF", params);

    await chrome.downloads.download({
      url: "data:application/pdf;base64," + data,
      filename: sanitize(tab.title) + ".pdf"
    });
  } finally {
    if (attached) {
      try { await send(target, "Runtime.evaluate", { expression: `document.getElementById("__page_to_pdf_style")?.remove()` }); } catch (_) {}
      try { await send(target, "Emulation.setEmulatedMedia", { media: "", features: [] }); } catch (_) {}
      try { await chrome.debugger.detach(target); } catch (_) {}
    }
  }
}

chrome.runtime.onMessage.addListener((msg, _sender, sendResponse) => {
  if (msg?.type !== "convert") return;
  convertTab(msg.tabId, msg.options)
    .then(() => sendResponse({ ok: true }))
    .catch(err => sendResponse({ ok: false, error: err.message || String(err) }));
  return true;
});
