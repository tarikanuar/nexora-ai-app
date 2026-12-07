(function () {
  var script =
    document.currentScript ||
    document.querySelector('script[data-agent][src*="widget.js"]');
  if (!script) return;

  var agentId = (script.getAttribute("data-agent") || "").trim();
  if (!agentId) return;

  if (document.getElementById("xora-ai-widget-root")) return;

  var side = script.getAttribute("data-position") === "left" ? "left" : "right";
  var customColor = (script.getAttribute("data-color") || "").trim();
  var bgStyle =
    customColor || "linear-gradient(135deg, #06b6d4, #3b82f6, #8b5cf6)";
  var chatUrl = new URL(
    "./?agent=" + encodeURIComponent(agentId),
    script.src
  ).href;

  function init() {
    if (document.getElementById("xora-ai-widget-root")) return;

    var root = document.createElement("div");
    root.id = "xora-ai-widget-root";

    var style = document.createElement("style");
    style.textContent =
      "#xora-ai-widget-root{position:fixed;bottom:20px;" +
      side +
      ":20px;z-index:2147483647;font-family:Inter,system-ui,sans-serif;}" +
      "#xora-ai-btn{width:58px;height:58px;border-radius:9999px;border:none;cursor:pointer;display:flex;align-items:center;justify-content:center;color:#fff;background:" +
      bgStyle +
      ";box-shadow:0 10px 28px rgba(0,0,0,.28);transition:transform .18s ease,box-shadow .18s ease;}" +
      "#xora-ai-btn:hover{transform:scale(1.06);box-shadow:0 14px 34px rgba(0,0,0,.34);}" +
      "#xora-ai-box{position:fixed;bottom:90px;" +
      side +
      ":20px;width:370px;max-width:calc(100vw - 24px);height:540px;max-height:calc(100vh - 112px);border-radius:20px;overflow:hidden;background:#131314;box-shadow:0 18px 50px rgba(0,0,0,.35);border:1px solid rgba(255,255,255,.12);opacity:0;transform:translateY(14px) scale(.97);pointer-events:none;transition:opacity .2s ease,transform .2s ease;}" +
      "#xora-ai-box.xora-open{opacity:1;transform:translateY(0) scale(1);pointer-events:auto;}" +
      "#xora-ai-frame{width:100%;height:100%;border:none;display:block;}" +
      "@media (max-width:480px){#xora-ai-widget-root{bottom:16px;" +
      side +
      ":16px;}#xora-ai-box{bottom:84px;" +
      side +
      ":12px;width:calc(100vw - 24px);height:74vh;}}";

    var box = document.createElement("div");
    box.id = "xora-ai-box";

    var iframe = document.createElement("iframe");
    iframe.id = "xora-ai-frame";
    iframe.title = "Xora AI Chat";
    iframe.setAttribute("allow", "clipboard-write");
    box.appendChild(iframe);

    var btn = document.createElement("button");
    btn.id = "xora-ai-btn";
    btn.type = "button";
    btn.setAttribute("aria-label", "Open AI Chat");

    var chatSvg =
      '<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>';
    var closeSvg =
      '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M18 6L6 18M6 6l12 12"/></svg>';

    btn.innerHTML = chatSvg;

    var isOpen = false;
    var loaded = false;

    function toggle(forceState) {
      isOpen = typeof forceState === "boolean" ? forceState : !isOpen;
      if (isOpen && !loaded) {
        iframe.src = chatUrl;
        loaded = true;
      }
      box.classList.toggle("xora-open", isOpen);
      btn.innerHTML = isOpen ? closeSvg : chatSvg;
      btn.setAttribute("aria-label", isOpen ? "Close AI Chat" : "Open AI Chat");
    }

    btn.addEventListener("click", function () {
      toggle();
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && isOpen) toggle(false);
    });

    root.appendChild(style);
    root.appendChild(box);
    root.appendChild(btn);
    document.body.appendChild(root);
  }

  if (document.body) {
    init();
  } else {
    document.addEventListener("DOMContentLoaded", init);
  }
})();
