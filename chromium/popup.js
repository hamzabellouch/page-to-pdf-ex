const IDS = ["paper", "scale", "landscape", "background", "headerFooter", "printStyles"];
const $ = id => document.getElementById(id);
const DEFAULTS = { keepWindowSize: true, capture: "full", pageSplit: "single", paper: "A4", scale: 100, landscape: false, background: true,
                   headerFooter: false, printStyles: false };

let mode = "screen";       // "screen" = keep window size & appearance, "paper" = custom paper settings
let capture = "full";      // (screen mode) "full" = whole page, "visible" = only what's showing
let pageSplit = "single";  // (screen full mode) "single" = one tall page, "multi" = split across pages

const MODE_HINTS = {
  screen: "Same width and look as your current window.",
  paper: "Choose paper size, scale and orientation."
};

function read() {
  const o = {};
  for (const id of IDS) {
    const el = $(id);
    o[id] = el.type === "checkbox" ? el.checked : el.value;
  }
  o.keepWindowSize = mode === "screen";
  o.capture = capture;
  o.pageSplit = pageSplit;
  return o;
}

function refresh() {
  document.querySelectorAll("#modeSeg button").forEach(b =>
    b.setAttribute("aria-pressed", String(b.dataset.mode === mode)));
  document.querySelectorAll('input[name="capture"]').forEach(r => { r.checked = r.value === capture; });
  document.querySelectorAll('input[name="pageSplit"]').forEach(r => { r.checked = r.value === pageSplit; });

  $("paperOptions").hidden = mode === "screen";
  $("screenOptions").hidden = mode !== "screen";
  $("fullPageSubOptions").hidden = mode !== "screen" || capture !== "full";
  $("modeHint").textContent = MODE_HINTS[mode];
}

(async function init() {
  const saved = await chrome.storage.local.get({
    capture: DEFAULTS.capture,
    pageSplit: DEFAULTS.pageSplit
  });
  for (const id of IDS) {
    const el = $(id);
    if (el) {
      if (el.type === "checkbox") el.checked = DEFAULTS[id]; else el.value = DEFAULTS[id];
    }
  }
  $("scaleOut").textContent = $("scale").value;
  mode = "screen";
  capture = saved.capture === "visible" ? "visible" : "full";
  pageSplit = saved.pageSplit === "multi" ? "multi" : "single";
  refresh();
})();

document.querySelectorAll("#modeSeg button").forEach(b =>
  b.addEventListener("click", () => { mode = b.dataset.mode; refresh(); }));
document.querySelectorAll('input[name="capture"]').forEach(r =>
  r.addEventListener("change", () => { if (r.checked) { capture = r.value; refresh(); } }));
document.querySelectorAll('input[name="pageSplit"]').forEach(r =>
  r.addEventListener("change", () => { if (r.checked) { pageSplit = r.value; refresh(); } }));
$("scale").addEventListener("input", () => { $("scaleOut").textContent = $("scale").value; });

$("go").addEventListener("click", async () => {
  const btn = $("go"), status = $("status");
  btn.disabled = true;
  status.className = "";
  status.textContent = "Converting…";

  try {
    const options = read();
    await chrome.storage.local.set({
      capture: options.capture,
      pageSplit: options.pageSplit
    });
    const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
    if (!tab?.id) throw new Error("No active tab found.");
    const res = await chrome.runtime.sendMessage({ type: "convert", tabId: tab.id, options });
    if (!res?.ok) throw new Error(res?.error || "Unknown error");
    status.className = "ok";
    status.textContent = "Done! Your PDF is downloading.";
  } catch (e) {
    status.className = "error";
    status.textContent = e.message;
  } finally {
    btn.disabled = false;
  }
});
