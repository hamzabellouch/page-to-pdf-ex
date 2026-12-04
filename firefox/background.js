// Event page (Firefox): converts the tab to PDF using the Firefox-only tabs.saveAsPDF API.
// Firefox has no chrome.debugger / Page.printToPDF, so this is the supported route.

const PAPER_MM = {
  A4:     [210, 297],
  A3:     [297, 420],
  Letter: [215.9, 279.4],
  Legal:  [215.9, 355.6]
};

function sanitize(name) {
  const clean = (name || "page")
    .replace(/[\\/:*?"<>|\u0000-\u001f]/g, "_")
    .trim()
    .slice(0, 100)
    .replace(/^[.\s]+|[.\s]+$/g, "");
  return clean || "page";
}

// Runs inside the page: optionally scrolls to trigger lazy loading, then measures the layout.
async function measurePage(loadLazy) {
  if (loadLazy) {
    const y0 = window.scrollY, step = window.innerHeight;
    const maxSteps = 40;
    let steps = 0;
    for (let y = 0; y < document.documentElement.scrollHeight && steps < maxSteps; y += step, steps++) {
      window.scrollTo({ top: y, behavior: "instant" });
      await new Promise(r => setTimeout(r, 120));
    }
    window.scrollTo({ top: y0, behavior: "instant" });
  }
  return {
    vh: document.documentElement.clientHeight,
    sy: Math.round(window.scrollY),
    w: document.documentElement.clientWidth,
    h: Math.max(document.documentElement.scrollHeight, document.body ? document.body.scrollHeight : 0)
  };
}

// Runs inside the page: clips the document to what is currently visible.
function applyVisibleClip() {
  const vh = document.documentElement.clientHeight, sy = Math.round(window.scrollY);
  const st = document.createElement("style");
  st.id = "__page_to_pdf_clip";
  st.textContent = `html,body{margin:0 !important;}` +
                   `html{height:${vh}px !important;overflow:hidden !important;}` +
                   `body{transform:translateY(${-sy}px) !important;}`;
  document.documentElement.appendChild(st);
}
function removeVisibleClip() {
  document.getElementById("__page_to_pdf_clip")?.remove();
}

async function convertTab(tabId, opts) {
  const tab = await browser.tabs.get(tabId);
  if (!/^(https?|file|ftp):/.test(tab.url || "")) {
    throw new Error("This page can't be converted (browser-internal pages and add-on stores are blocked).");
  }

  let dims;
  try {
    const res = await browser.scripting.executeScript({
      target: { tabId },
      func: measurePage,
      args: [!(opts.keepWindowSize && opts.capture === "visible")]
    });
    dims = res[0].result;
  } catch (e) {
    throw new Error("Couldn't access this page (restricted by Firefox).");
  }

  const base = { toFileName: sanitize(tab.title) + ".pdf" };
  let settings;

  const visibleOnly = opts.keepWindowSize && opts.capture === "visible";

  const MAX_INCHES = 200;
  if (opts.keepWindowSize) {
    if (!dims || dims.w <= 0 || dims.vh <= 0) {
      throw new Error("Couldn't measure page dimensions (window may be minimized or hidden).");
    }
    const common = {
      ...base,
      paperSizeUnit: 0,                   // inches
      orientation: 0,
      shrinkToFit: false,
      showBackgroundColors: true,
      showBackgroundImages: true,
      marginTop: 0, marginBottom: 0, marginLeft: 0, marginRight: 0,
      headerLeft: "", headerCenter: "", headerRight: "",
      footerLeft: "", footerCenter: "", footerRight: ""
    };
    if (visibleOnly) {
      settings = { ...common, paperWidth: dims.w / 96, paperHeight: dims.vh / 96, scaling: 1.0 };
    } else if (opts.pageSplit === "multi") {
      // Multiple pages: maintain window width and viewport height, splitting content across pages
      settings = { ...common, paperWidth: dims.w / 96, paperHeight: dims.vh / 96, scaling: 1.0 };
    } else {
      // Whole page on ONE PDF page; very tall pages are scaled down proportionally.
      const total = dims.h + 2;
      const s = Math.max(0.1, Math.min(1, (MAX_INCHES - 1) * 96 / total));
      const paperHeight = (total * s) / 96;
      if (paperHeight > MAX_INCHES) {
        throw new Error("Page is too tall for a single PDF page. Please use \"Multiple pages\" instead.");
      }
      settings = { ...common, paperWidth: (dims.w * s) / 96, paperHeight, scaling: s };
    }
  } else {
    const [w, h] = PAPER_MM[opts.paper] || PAPER_MM.A4;
    settings = {
      ...base,
      paperSizeUnit: 1,                   // millimetres
      paperWidth: w,
      paperHeight: h,
      orientation: opts.landscape ? 1 : 0,
      scaling: Math.min(2, Math.max(0.1, (Number(opts.scale) || 100) / 100)),
      shrinkToFit: false,
      showBackgroundColors: !!opts.background,
      showBackgroundImages: !!opts.background,
      marginTop: 0.4, marginBottom: 0.4, marginLeft: 0.4, marginRight: 0.4,
      headerLeft: "", headerCenter: opts.headerFooter ? "&T" : "", headerRight: "",
      footerLeft: opts.headerFooter ? "&U" : "", footerCenter: "", footerRight: opts.headerFooter ? "&PT" : ""
    };
  }

  let status;
  try {
    const [activeTab] = await browser.tabs.query({ active: true, currentWindow: tab.windowId });
    if (activeTab?.id !== tabId) {
      await browser.tabs.update(tabId, { active: true });
    }
    if (visibleOnly) {
      await browser.scripting.executeScript({ target: { tabId }, func: applyVisibleClip });
      await new Promise(r => setTimeout(r, 150));
    }
    status = await browser.tabs.saveAsPDF(settings);
  } finally {
    if (visibleOnly) {
      try { await browser.scripting.executeScript({ target: { tabId }, func: removeVisibleClip }); } catch (_) {}
    }
  }
  if (status === "canceled") throw new Error("Save canceled.");
  if (status === "not_saved" || status === "not_replaced") throw new Error("Firefox couldn't save the PDF.");
}

browser.runtime.onMessage.addListener((msg) => {
  if (msg?.type !== "convert") return;
  return convertTab(msg.tabId, msg.options)
    .then(() => ({ ok: true }))
    .catch(err => ({ ok: false, error: err.message || String(err) }));
});
