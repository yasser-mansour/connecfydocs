/* Connecfy Documentation — copy-to-clipboard for code blocks.
   Works on any element with [data-copy-btn]; copies the sibling
   [data-copy-source]'s textContent. Falls back to execCommand for
   contexts without the async Clipboard API (older WebViews). */
(function(){
  "use strict";

  function copyText(text){
    if (navigator.clipboard && window.isSecureContext){
      return navigator.clipboard.writeText(text);
    }
    return new Promise(function(resolve, reject){
      var ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.focus();
      ta.select();
      try {
        document.execCommand("copy");
        resolve();
      } catch (err) {
        reject(err);
      } finally {
        document.body.removeChild(ta);
      }
    });
  }

  document.addEventListener("click", function(e){
    var btn = e.target.closest("[data-copy-btn]");
    if (!btn) return;
    var block = btn.closest(".code-block");
    var source = block && block.querySelector("[data-copy-source]");
    if (!source) return;
    var text = source.textContent.replace(/\n$/, "");
    copyText(text).then(function(){
      var label = btn.querySelector(".copy-label");
      var original = label ? label.textContent : btn.textContent;
      btn.classList.add("is-copied");
      if (label) label.textContent = "Copied";
      setTimeout(function(){
        btn.classList.remove("is-copied");
        if (label) label.textContent = original;
      }, 1800);
    });
  });

  /* Code tabs (cURL / Python / Node.js / PHP switchers) */
  document.addEventListener("click", function(e){
    var tab = e.target.closest(".code-tab");
    if (!tab) return;
    var list = tab.closest(".code-tab-list");
    var wrap = tab.closest(".code-tabs");
    if (!list || !wrap) return;
    list.querySelectorAll(".code-tab").forEach(function(t){ t.classList.remove("is-active"); t.setAttribute("aria-selected","false"); });
    tab.classList.add("is-active");
    tab.setAttribute("aria-selected","true");
    wrap.querySelectorAll(".code-panel").forEach(function(p){ p.classList.remove("is-active"); });
    var target = wrap.querySelector("#" + tab.getAttribute("data-tab"));
    if (target) target.classList.add("is-active");
  });

  /* Arrow keys move between the tabs of a code switcher (WAI-ARIA tabs pattern). */
  document.addEventListener("keydown", function(e){
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    var tab = e.target.closest && e.target.closest(".code-tab");
    if (!tab) return;
    var tabs = Array.prototype.slice.call(tab.closest(".code-tab-list").querySelectorAll(".code-tab"));
    var next = tabs[(tabs.indexOf(tab) + (e.key === "ArrowRight" ? 1 : tabs.length - 1)) % tabs.length];
    next.focus();
    next.click();
  });
})();
