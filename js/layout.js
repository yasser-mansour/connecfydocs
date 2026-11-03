/* Connecfy Documentation — shared chrome renderer.
   Renders the sidebar + prev/next nav from nav-data.js, wires the mobile
   drawer and theme toggle. Content itself is plain HTML in each page —
   only cross-page chrome is generated here, so a page still reads fine
   with JS disabled. */
(function(){
  "use strict";

  var body = document.body;
  var root = body.getAttribute("data-root") || "./";
  var page = body.getAttribute("data-page") || "/";

  function resolve(logicalPath){
    // logicalPath is like "/sms/sending/" or "/" — strip the leading slash
    // and join with this page's relative root prefix.
    var rel = logicalPath.replace(/^\//, "");
    if (rel === "") return root === "" ? "./" : root;
    return root + rel;
  }

  /* ---- Sidebar ---------------------------------------------------- */
  function renderSidebar(){
    var mount = document.getElementById("sidebar-nav");
    if (!mount || mount.children.length || typeof CONNECFY_NAV === "undefined") return;
    var html = "";
    CONNECFY_NAV.forEach(function(section){
      html += '<div class="sidebar-section"><h3>' + section.section + '</h3><ul>';
      section.items.forEach(function(item){
        var active = item.url === page ? ' class="is-active"' : "";
        var aria = item.url === page ? ' aria-current="page"' : "";
        html += '<li><a href="' + resolve(item.url) + '"' + active + aria + '>' + item.title + '</a></li>';
      });
      html += "</ul></div>";
    });
    mount.innerHTML = html;
  }

  /* ---- Prev / Next footer ------------------------------------------ */
  function renderPageNav(){
    var mount = document.getElementById("page-nav-mount");
    if (!mount || mount.children.length || typeof CONNECFY_FLOW === "undefined") return;
    var idx = -1;
    for (var i = 0; i < CONNECFY_FLOW.length; i++){
      if (CONNECFY_FLOW[i].url === page){ idx = i; break; }
    }
    if (idx === -1) return;
    var prev = CONNECFY_FLOW[idx - 1];
    var next = CONNECFY_FLOW[idx + 1];
    var html = "";
    if (prev){
      html += '<a class="nav-prev" href="' + resolve(prev.url) + '"><span class="pn-label">&larr; Previous</span><span class="pn-title">' + prev.title + '</span></a>';
    } else { html += "<span></span>"; }
    if (next){
      html += '<a class="nav-next" href="' + resolve(next.url) + '"><span class="pn-label">Next &rarr;</span><span class="pn-title">' + next.title + '</span></a>';
    }
    mount.innerHTML = html;
  }

  /* ---- Mobile drawer ------------------------------------------------ */
  function wireDrawer(){
    var btn = document.getElementById("menu-btn");
    var sidebar = document.getElementById("sidebar");
    var backdrop = document.getElementById("sidebar-backdrop");
    if (!btn || !sidebar || !backdrop) return;
    function open(){ sidebar.classList.add("is-open"); backdrop.classList.add("is-open"); btn.setAttribute("aria-expanded","true"); btn.setAttribute("aria-label","Close navigation"); }
    function close(){ sidebar.classList.remove("is-open"); backdrop.classList.remove("is-open"); btn.setAttribute("aria-expanded","false"); btn.setAttribute("aria-label","Open navigation"); }
    btn.addEventListener("click", function(){
      sidebar.classList.contains("is-open") ? close() : open();
    });
    backdrop.addEventListener("click", close);
    sidebar.addEventListener("click", function(e){
      if (e.target.tagName === "A") close();
    });
    document.addEventListener("keydown", function(e){
      if (e.key === "Escape") close();
    });
  }

  /* ---- Theme toggle --------------------------------------------------
     Three-state isn't worth the UI complexity here: the toggle just flips
     between light/dark and remembers the explicit choice. Until a choice
     is made, prefers-color-scheme (handled entirely in CSS) decides. ---- */
  function wireTheme(){
    var btn = document.getElementById("theme-toggle");
    var stored = null;
    try { stored = localStorage.getItem("connecfy-docs-theme"); } catch (e) {}
    if (stored === "light" || stored === "dark"){
      document.documentElement.setAttribute("data-theme", stored);
    }
    if (!btn) return;
    btn.addEventListener("click", function(){
      var current = document.documentElement.getAttribute("data-theme");
      var isDark = current ? current === "dark" : window.matchMedia("(prefers-color-scheme: dark)").matches;
      var next = isDark ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", next);
      try { localStorage.setItem("connecfy-docs-theme", next); } catch (e) {}
    });
  }

  /* ---- Page TOC (right rail) + scroll-spy ---------------------------- */
  function renderToc(){
    var mount = document.getElementById("page-toc-list");
    if (!mount) return;
    var headings = document.querySelectorAll(".content h2[id], .content h3[id]");
    if (headings.length < 2){
      var tocBox = document.getElementById("page-toc");
      if (tocBox) tocBox.style.display = "none";
      return;
    }
    var html = "";
    headings.forEach(function(h){
      var cls = h.tagName === "H3" ? ' class="toc-h3"' : "";
      html += '<li' + cls + '><a href="#' + h.id + '">' + h.textContent + '</a></li>';
    });
    mount.innerHTML = html;

    var links = mount.querySelectorAll("a");
    function onScroll(){
      var pos = window.scrollY + 90;
      var current = null;
      headings.forEach(function(h){
        if (h.offsetTop <= pos) current = h;
      });
      links.forEach(function(a){
        a.classList.toggle("is-active", current && a.getAttribute("href") === "#" + current.id);
      });
    }
    document.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  /* ---- Smooth-scroll for in-page anchors ----------------------------- */
  function wireAnchors(){
    document.addEventListener("click", function(e){
      var a = e.target.closest('a[href^="#"]');
      if (!a) return;
      var id = a.getAttribute("href").slice(1);
      var target = id && document.getElementById(id);
      if (!target) return;
      e.preventDefault();
      var calm = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      target.scrollIntoView({ behavior: calm ? "auto" : "smooth", block: "start" });
      history.pushState(null, "", "#" + id);
      target.setAttribute("tabindex", "-1");
      target.focus({ preventScroll: true });
    });
  }

  renderSidebar();
  renderPageNav();
  wireDrawer();
  wireTheme();
  renderToc();
  wireAnchors();
})();
