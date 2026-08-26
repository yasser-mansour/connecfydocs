/* Connecfy Documentation — client-side search.
   No backend, no build step: SEARCH_INDEX (search-index.js) is a plain
   array baked in by hand, one entry per page, with that page's real
   headings so a match can deep-link straight to the right section. */
(function(){
  "use strict";

  var input = document.getElementById("doc-search-input");
  var results = document.getElementById("doc-search-results");
  if (!input || !results || typeof SEARCH_INDEX === "undefined") return;

  var body = document.body;
  var root = body.getAttribute("data-root") || "./";
  function resolve(logicalPath){
    var rel = logicalPath.replace(/^\//, "");
    return rel === "" ? (root === "" ? "./" : root) : root + rel;
  }

  var activeIndex = -1;
  var currentMatches = [];

  function escapeHtml(s){
    return s.replace(/[&<>"]/g, function(c){
      return { "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;" }[c];
    });
  }

  function highlight(text, q){
    var i = text.toLowerCase().indexOf(q.toLowerCase());
    if (i === -1) return escapeHtml(text);
    return escapeHtml(text.slice(0,i)) + "<mark>" + escapeHtml(text.slice(i,i+q.length)) + "</mark>" + escapeHtml(text.slice(i+q.length));
  }

  function score(entry, q){
    var t = entry.title.toLowerCase(), s = 0;
    if (t === q) s = 100;
    else if (t.indexOf(q) === 0) s = 80;
    else if (t.indexOf(q) !== -1) s = 60;
    else if (entry.keywords && entry.keywords.toLowerCase().indexOf(q) !== -1) s = 30;
    else if (entry.excerpt && entry.excerpt.toLowerCase().indexOf(q) !== -1) s = 20;
    return s;
  }

  function search(q){
    q = q.trim().toLowerCase();
    if (q.length < 2) return [];
    var out = [];
    SEARCH_INDEX.forEach(function(entry){
      var pageScore = score(entry, q);
      if (pageScore > 0){
        out.push({ entry: entry, heading: null, score: pageScore, matchText: entry.title });
      }
      (entry.headings || []).forEach(function(h){
        if (h.text.toLowerCase().indexOf(q) !== -1){
          out.push({ entry: entry, heading: h, score: 40, matchText: h.text });
        }
      });
    });
    out.sort(function(a,b){ return b.score - a.score; });
    return out.slice(0, 8);
  }

  function render(matches, q){
    currentMatches = matches;
    activeIndex = -1;
    if (!matches.length){
      results.innerHTML = '<div class="sr-empty">No results for &ldquo;' + escapeHtml(q) + '&rdquo;</div>';
      results.classList.add("is-open");
      return;
    }
    var html = "";
    matches.forEach(function(m, i){
      var url = resolve(m.entry.url) + (m.heading ? "#" + m.heading.id : "");
      var section = m.entry.section;
      var title = m.heading ? m.entry.title + " &rsaquo; " + highlight(m.heading.text, q) : highlight(m.entry.title, q);
      html += '<a class="sr-item" href="' + url + '" data-idx="' + i + '">' +
        '<div class="sr-section">' + escapeHtml(section) + '</div>' +
        '<div class="sr-title">' + title + '</div>' +
        (m.entry.excerpt ? '<div class="sr-excerpt">' + escapeHtml(m.entry.excerpt) + '</div>' : '') +
        '</a>';
    });
    results.innerHTML = html;
    results.classList.add("is-open");
  }

  function close(){ results.classList.remove("is-open"); activeIndex = -1; }

  input.addEventListener("input", function(){
    var q = input.value;
    if (q.trim().length < 2){ close(); return; }
    render(search(q), q);
  });

  input.addEventListener("focus", function(){
    if (input.value.trim().length >= 2) render(search(input.value), input.value);
  });

  input.addEventListener("keydown", function(e){
    var items = results.querySelectorAll(".sr-item");
    if (e.key === "ArrowDown"){
      e.preventDefault();
      if (!items.length) return;
      activeIndex = Math.min(activeIndex + 1, items.length - 1);
      items.forEach(function(el,i){ el.classList.toggle("is-active", i === activeIndex); });
      items[activeIndex].scrollIntoView({ block: "nearest" });
    } else if (e.key === "ArrowUp"){
      e.preventDefault();
      if (!items.length) return;
      activeIndex = Math.max(activeIndex - 1, 0);
      items.forEach(function(el,i){ el.classList.toggle("is-active", i === activeIndex); });
      items[activeIndex].scrollIntoView({ block: "nearest" });
    } else if (e.key === "Enter"){
      if (activeIndex >= 0 && items[activeIndex]){
        e.preventDefault();
        window.location.href = items[activeIndex].getAttribute("href");
      }
    } else if (e.key === "Escape"){
      close();
      input.blur();
    }
  });

  document.addEventListener("click", function(e){
    if (!e.target.closest(".search-box")) close();
  });

  /* "/" or Ctrl+K / Cmd+K focuses search from anywhere on the page. */
  document.addEventListener("keydown", function(e){
    var tag = (e.target.tagName || "").toLowerCase();
    var typing = tag === "input" || tag === "textarea" || e.target.isContentEditable;
    if ((e.key === "/" && !typing) || ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k")){
      e.preventDefault();
      input.focus();
      input.select();
    }
  });
})();
