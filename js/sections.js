/* ==========================================================================
   AIESEC in Bangladesh: interactive sections
   Draws whatever of these a page contains:
     [data-reports]         annual reports         (window.AIESEC_REPORTS)
     [data-journeys]        EP stories carousel    (window.AIESEC_JOURNEYS)
     [data-lc-structure]    LC map + list + pop-up (js/lcs-data.js)
     [data-lc-list]         LC list + pop-up only  (js/lcs-data.js)
     [data-partner-grid]    partner logo rows      (window.AIESEC_PARTNERS)
     [data-storybook]       About: story book      (window.AIESEC_STORY)
     [data-values]          About: six values
     [data-oneof]           About: "one of 100+"
     [data-wwd]             About: what we do
   ========================================================================== */
(function(){
  "use strict";
  function el(tag, cls, text){ var e = document.createElement(tag); if(cls) e.className = cls; if(text != null) e.textContent = text; return e; }
  function svg(path, vb){ return '<svg viewBox="' + (vb || "0 0 24 24") + '" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + path + '</svg>'; }
  var ARROW_L = svg('<path d="M19 12H5M11 18l-6-6 6-6"/>'), ARROW_R = svg('<path d="M5 12h14M13 6l6 6-6 6"/>');
  var PIN = svg('<path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>');
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------------- Annual reports ---------------- */
  document.querySelectorAll("[data-reports]").forEach(function(box){
    (window.AIESEC_REPORTS || []).forEach(function(r){
      var item = el("div", "ar-item");
      var book = el(r.url ? "a" : "div", "ar-book");
      if(r.url){ book.href = r.url; book.target = "_blank"; book.rel = "noopener"; book.setAttribute("aria-label", "Open the " + r.year + " annual report"); }
      if(r.cover) book.style.backgroundImage = "url('" + r.cover + "')";
      if(!r.url) book.appendChild(el("span", "ar-ribbon", "Coming soon"));
      var tab = el("span", "ar-tab"); tab.appendChild(el("i")); book.appendChild(tab);
      var t = el("span", "ar-title", "AIESEC in Bangladesh"); t.appendChild(el("span", null, "Annual Report " + r.year)); book.appendChild(t);
      var meta = el("div", "ar-meta");
      meta.appendChild(el("strong", null, r.year)); meta.appendChild(el("em", null, "Annual Report"));
      if(r.url){ var a = el("a", "ar-btn"); a.href = r.url; a.target = "_blank"; a.rel = "noopener"; a.innerHTML = "View report " + ARROW_R.replace("<svg", '<svg width="18" height="18"'); meta.appendChild(a); }
      else meta.appendChild(el("span", "ar-btn is-soon", r.note || "Coming soon"));
      item.appendChild(book); item.appendChild(meta); box.appendChild(item);
    });
  });

  /* ---------------- EP journeys ---------------- */
  document.querySelectorAll("[data-journeys]").forEach(function(box){
    var list = (window.AIESEC_JOURNEYS || []).filter(function(s){ return s && s.quote; });
    if(!list.length){ box.closest("section").hidden = true; return; }
    var i = 0, timer;
    var card = el("div", "jr-card"); card.setAttribute("aria-live", "polite");
    var ph = el("div", "jr-photo"), img = el("img"); img.alt = ""; img.loading = "lazy"; ph.appendChild(img);
    var txt = el("div", "jr-text");
    var tag = el("span", "jr-tag"), q = el("blockquote", "jr-quote"), nm = el("div", "jr-name"), role = el("div", "jr-role");
    txt.appendChild(tag); txt.appendChild(q); txt.appendChild(nm); txt.appendChild(role);
    card.appendChild(ph); card.appendChild(txt); box.appendChild(card);
    var nav = el("div", "jr-nav"), prev = el("button", "jr-arrow"), next = el("button", "jr-arrow"), dots = el("div", "jr-dots");
    prev.type = next.type = "button"; prev.innerHTML = ARROW_L; next.innerHTML = ARROW_R;
    prev.setAttribute("aria-label", "Previous story"); next.setAttribute("aria-label", "Next story");
    list.forEach(function(s, k){ var d = el("button", "jr-dot"); d.type = "button"; d.setAttribute("aria-label", "Story " + (k + 1) + ": " + s.name); d.appendChild(el("i")); d.onclick = function(){ show(k, true); }; dots.appendChild(d); });
    nav.appendChild(prev); nav.appendChild(dots); nav.appendChild(next); box.appendChild(nav);
    function show(k, user){
      i = (k + list.length) % list.length; var s = list[i];
      img.src = s.photo; img.style.objectPosition = s.focus || "50% 30%";
      tag.textContent = s.programme; tag.setAttribute("data-p", s.p || "GV");
      q.textContent = "“" + s.quote.replace(/^["“]|["”]$/g, "") + "”";
      nm.textContent = s.name; role.textContent = s.role;
      txt.classList.remove("jr-anim"); void txt.offsetWidth; txt.classList.add("jr-anim");
      Array.prototype.forEach.call(dots.children, function(d, n){ d.setAttribute("aria-current", n === i ? "true" : "false"); });
      if(user) restart();
    }
    function restart(){ clearInterval(timer); if(!reduce && list.length > 1) timer = setInterval(function(){ show(i + 1); }, 8000); }
    prev.onclick = function(){ show(i - 1, true); }; next.onclick = function(){ show(i + 1, true); };
    var x0 = null; card.addEventListener("touchstart", function(e){ x0 = e.touches[0].clientX; }, { passive:true });
    card.addEventListener("touchend", function(e){ if(x0 === null) return; var dx = e.changedTouches[0].clientX - x0; if(Math.abs(dx) > 40) show(i + (dx < 0 ? 1 : -1), true); x0 = null; });
    card.addEventListener("mouseenter", function(){ clearInterval(timer); }); card.addEventListener("mouseleave", restart);
    show(0); restart();
  });

  /* ---------------- LCs: list, map, pop-up ---------------- */
  var LCS = window.AIESEC_LCS || [];
  var dlg = null;
  function lcThumb(lc, cls){
    var t = el("div", cls || "lc-thumb"); t.style.setProperty("--lc", lc.color);
    if(lc.photo){ var im = el("img"); im.src = lc.photo; im.alt = ""; im.loading = "lazy"; t.appendChild(im); t.classList.add("has-photo"); }
    else t.textContent = lc.code;
    return t;
  }
  function uniCount(lc){ return lc.groups.reduce(function(n, g){ return n + g.unis.length; }, 0); }
  function anchors(lc){ return lc.groups.map(function(g){ return g.anchor; }).filter(Boolean); }
  function openLC(lc, opener){
    if(!dlg){
      dlg = el("dialog", "lcm"); dlg.setAttribute("aria-labelledby", "lcm-title");
      dlg.addEventListener("click", function(e){ if(e.target === dlg) dlg.close(); });
      dlg.addEventListener("close", function(){ if(dlg._opener) dlg._opener.focus(); });
      document.body.appendChild(dlg);
    }
    dlg._opener = opener; dlg.style.setProperty("--lc", lc.color); dlg.innerHTML = "";
    var grid = el("div", "lcm-grid"), vis = el("div", "lcm-visual"), photo = el("div", "lcm-photo");
    if(lc.photo){ var im = el("img"); im.src = lc.photo; im.alt = lc.name + " team"; photo.appendChild(im); }
    else { var p = el("div", "lcm-ph"); p.appendChild(el("b", null, lc.code)); p.appendChild(el("span", null, "Team photo coming soon")); photo.appendChild(p);
      var w = el("div", "lcm-walkers"); for(var k = 0; k < 6; k++) w.appendChild(el("i")); photo.appendChild(w); }
    vis.appendChild(photo);
    var info = el("div", "lcm-info");
    var close = el("button", "lcm-close"); close.type = "button"; close.setAttribute("aria-label", "Close"); close.innerHTML = svg('<path d="M18 6 6 18M6 6l12 12"/>'); close.onclick = function(){ dlg.close(); };
    var title = el("div", "lcm-title"), logo = el("div", "lcm-logo");
    if(lc.logo){ var li = el("img"); li.src = lc.logo; li.alt = ""; logo.appendChild(li); } else logo.textContent = lc.code;
    var h = el("h3", null, lc.name); h.id = "lcm-title"; title.appendChild(logo); title.appendChild(h);
    info.appendChild(close); info.appendChild(title);
    info.appendChild(el("div", "lcm-label", "About this LC")); info.appendChild(el("p", "lcm-about", lc.about));
    info.appendChild(el("div", "lcm-label", "Universities (" + uniCount(lc) + ")"));
    var groups = el("div", "lcm-groups");
    lc.groups.forEach(function(g){
      var gr = el("div", "lcm-group"); gr.appendChild(el("b", null, g.anchor ? "Anchor campus: " + g.anchor : "Also at"));
      var u = el("div", "lcm-unis"); g.unis.forEach(function(x){ u.appendChild(el("span", x.anchor ? "is-anchor" : "", x.name)); });
      gr.appendChild(u); groups.appendChild(gr);
    });
    info.appendChild(groups);
    var box = el("div", "lcm-box"); box.innerHTML = PIN; var bt = el("div");
    bt.appendChild(el("div", null, lc.address || "Dhaka, Bangladesh"));
    if(lc.email){ var m = el("a", null, lc.email); m.href = "mailto:" + lc.email; bt.appendChild(m); }
    box.appendChild(bt); info.appendChild(box);
    var act = el("div", "lcm-actions");
    var j = el("a", "btn btn-primary btn-sm", "Join " + lc.short); j.href = "join-member.html?lc=" + encodeURIComponent(lc.name);
    var ap = el("a", "btn btn-outline btn-sm", "Go abroad"); ap.href = "apply.html";
    act.appendChild(j); act.appendChild(ap);
    [["facebook","Facebook"],["instagram","Instagram"]].forEach(function(s){ if(lc[s[0]]){ var a = el("a", "btn btn-outline btn-sm", s[1]); a.href = lc[s[0]]; a.target = "_blank"; a.rel = "noopener"; act.appendChild(a); } });
    info.appendChild(act);
    grid.appendChild(vis); grid.appendChild(info); dlg.appendChild(grid);
    if(typeof dlg.showModal === "function") dlg.showModal(); else dlg.setAttribute("open", "");
    close.focus();
  }
  function lcItem(lc){
    var b = el("button", "lc-item"); b.type = "button"; b.style.setProperty("--lc", lc.color); b.dataset.lc = lc.id;
    b.appendChild(lcThumb(lc));
    var d = el("div"); d.appendChild(el("h3", null, lc.name));
    var meta = el("div", "lc-meta"); meta.innerHTML = PIN;
    var a = anchors(lc);
    meta.appendChild(el("span", null, (a.length ? "Anchor campus" + (a.length > 1 ? "es: " : ": ") + a.join(" & ") + " · " : "") + uniCount(lc) + " universities"));
    d.appendChild(meta);
    d.appendChild(el("span", "lc-more", "View LC details →"));
    b.appendChild(d); b.onclick = function(){ openLC(lc, b); };
    return b;
  }
  document.querySelectorAll("[data-lc-list]").forEach(function(box){ LCS.forEach(function(lc){ box.appendChild(lcItem(lc)); }); });

  document.querySelectorAll("[data-lc-structure]").forEach(function(root){
    var MAP = window.AIESEC_LC_MAP; if(!MAP || !LCS.length) return;
    var NS = "http://www.w3.org/2000/svg";
    function s(tag, attrs){ var e = document.createElementNS(NS, tag); for(var k in attrs) e.setAttribute(k, attrs[k]); return e; }
    var chips = root.querySelector(".lcs-chips"), list = root.querySelector(".lcs-list"), wrap = root.querySelector(".lcs-mapwrap");
    root.querySelector("[data-lc-count]").textContent = LCS.length + " Local Committees";
    // Bangladesh overview (divisions) with a lens on Dhaka
    var maps = el("div", "lcs-maps");
    if(MAP.bd){
      var B = MAP.bd, bdBox = el("div", "lcs-bdbox");
      var bd = s("svg", { "class":"lcs-bd", viewBox:"-4 -4 " + (B.w + 8) + " " + (B.h + 8), role:"img", "aria-label":"Map of Bangladesh. All four Local Committees are in Dhaka." });
      B.divisions.forEach(function(dv){ bd.appendChild(s("path", { "class":"div" + (dv.name === "Dhaka" ? " is-home" : ""), d:dv.d })); });
      B.divisions.forEach(function(dv){ var t = s("text", { "class":"divname" + (dv.name === "Dhaka" ? " is-home" : ""), x:dv.lx, y:dv.ly, "text-anchor":"middle" }); t.textContent = dv.name; bd.appendChild(t); });
      var L = B.lens;
      bd.appendChild(s("circle", { "class":"lens-pulse", cx:L.x, cy:L.y, r:L.r }));
      bd.appendChild(s("circle", { "class":"lens", cx:L.x, cy:L.y, r:L.r }));
      LCS.forEach(function(lc, k){ var ang = -Math.PI / 2 + k * Math.PI / 2; bd.appendChild(s("circle", { cx:L.x + Math.cos(ang) * 8, cy:L.y + Math.sin(ang) * 8, r:4, fill:lc.color, stroke:"#fff", "stroke-width":1.5 })); });
      bdBox.appendChild(bd); bdBox.appendChild(el("span", "lcs-cap", "Bangladesh"));
      maps.appendChild(bdBox);
    }
    var zoom = el("div", "lcs-zoom");
    var map = s("svg", { "class":"lcs-map", viewBox:"-10 -10 " + (MAP.w + 20) + " " + (MAP.h + 20), role:"img", "aria-label":"Map of Dhaka showing where each Local Committee's universities are (approximate)" });
    map.appendChild(s("path", { "class":"outline", d:MAP.outline }));
    MAP.rivers.forEach(function(d){ map.appendChild(s("path", { "class":"river", d:d })); });
    MAP.places.forEach(function(p){ var t = s("text", { "class":"place", x:p.x, y:p.y, "text-anchor":"middle" }); t.textContent = p.t; map.appendChild(t); });
    var areas = {}, pins = {};
    LCS.forEach(function(lc){
      var a = s("path", { "class":"area", d:lc.area, fill:lc.color, stroke:lc.color, "data-lc":lc.id, tabindex:"-1" });
      a.addEventListener("mouseenter", function(){ focus(lc.id); }); a.addEventListener("mouseleave", function(){ focus(pinned); });
      a.addEventListener("click", function(){ pin(lc.id); });
      map.appendChild(a); areas[lc.id] = a;
    });
    var tip = el("div", "lcs-tip"); wrap.appendChild(tip);
    LCS.forEach(function(lc){
      var g = s("g", { "class":"pin", "data-lc":lc.id }); pins[lc.id] = g;
      lc.groups.forEach(function(gr){ gr.unis.forEach(function(u){
        var c = s("g", {});
        if(u.anchor){ c.appendChild(s("circle", { "class":"halo", cx:u.x, cy:u.y, r:13, fill:lc.color })); c.appendChild(s("circle", { "class":"core", cx:u.x, cy:u.y, r:6.5, fill:lc.color, stroke:"#fff", "stroke-width":2.5 })); }
        else c.appendChild(s("circle", { "class":"core", cx:u.x, cy:u.y, r:3.6, fill:"#fff", stroke:lc.color, "stroke-width":2.2 }));
        c.addEventListener("mouseenter", function(){
          var r = map.getBoundingClientRect(), vb = map.viewBox.baseVal, k = r.width / vb.width, wr = wrap.getBoundingClientRect();
          tip.textContent = u.name + " · " + lc.short; tip.style.left = (r.left - wr.left + (u.x - vb.x) * k) + "px"; tip.style.top = (r.top - wr.top + (u.y - vb.y) * k) + "px"; tip.classList.add("is-on"); focus(lc.id);
        });
        c.addEventListener("mouseleave", function(){ tip.classList.remove("is-on"); focus(pinned); });
        c.addEventListener("click", function(){ openLC(lc, null); });
        g.appendChild(c);
      }); });
      map.appendChild(g);
    });
    zoom.appendChild(map); zoom.appendChild(el("span", "lcs-cap", "Dhaka, zoomed in"));
    maps.appendChild(zoom); wrap.insertBefore(maps, wrap.firstChild);
    var items = {};
    LCS.forEach(function(lc){ var it = lcItem(lc); items[lc.id] = it; list.appendChild(it);
      it.addEventListener("mouseenter", function(){ focus(lc.id); }); it.addEventListener("mouseleave", function(){ focus(pinned); });
      it.addEventListener("focus", function(){ focus(lc.id); }); it.addEventListener("blur", function(){ focus(pinned); }); });
    var pinned = null;
    function chip(id, label){ var c = el("button", "lcs-chip", label); c.type = "button"; c.dataset.lc = id || ""; c.setAttribute("aria-pressed", id ? "false" : "true"); c.onclick = function(){ pin(id); }; chips.appendChild(c); }
    chip(null, "All"); LCS.forEach(function(lc){ chip(lc.id, lc.short); });
    function focus(id){
      map.classList.toggle("has-focus", !!id);
      LCS.forEach(function(lc){ var on = lc.id === id; areas[lc.id].classList.toggle("is-focus", on); pins[lc.id].classList.toggle("is-focus", on); items[lc.id].classList.toggle("is-focus", on); });
    }
    function pin(id){
      pinned = (pinned === id) ? null : id;
      Array.prototype.forEach.call(chips.children, function(c){ c.setAttribute("aria-pressed", (c.dataset.lc || null) === pinned ? "true" : "false"); });
      LCS.forEach(function(lc){ items[lc.id].hidden = !!pinned && lc.id !== pinned; });
      root.querySelector("[data-lc-listhead]").textContent = pinned ? LCS.filter(function(l){ return l.id === pinned; })[0].name : "All Local Committees";
      focus(pinned);
    }
  });

  /* ---------------- Partner logo rows ---------------- */
  document.querySelectorAll("[data-partner-grid]").forEach(function(box){
    var P = (window.AIESEC_PARTNERS || []).filter(function(p){ return p && p.logo; });
    if(!P.length){ box.closest("section").hidden = true; return; }
    var rows = P.length >= 4 ? 2 : 1;
    for(var r = 0; r < rows; r++){
      // every row shows all partners; the second starts half-way through and scrolls the other way
      var shift = r ? Math.ceil(P.length / 2) : 0, set = P.slice(shift).concat(P.slice(0, shift));
      var row = el("div", "pg-row" + (r % 2 ? " is-reverse" : "")), track = el("div", "pg-track");
      var base = set.slice(); while(base.length < 8) base = base.concat(set);   // fill wide screens
      base.concat(base).forEach(function(p, k){
        var a = el("a", "pg-card"); a.href = p.url || "#"; if(p.url){ a.target = "_blank"; a.rel = "noopener"; }
        a.title = p.name + (p.url ? " (opens in a new tab)" : "");
        var im = el("img"); im.src = p.logo; im.alt = p.name; im.loading = "lazy"; a.appendChild(im);
        if(k >= set.length){ a.setAttribute("aria-hidden", "true"); a.tabIndex = -1; }
        track.appendChild(a);
      });
      track.style.setProperty("--pg-dur", (base.length * 5) + "s");
      row.appendChild(track); box.appendChild(row);
    }
  });

  /* ---------------- About: story book ---------------- */
  document.querySelectorAll("[data-storybook]").forEach(function(box){
    var S = window.AIESEC_STORY || []; if(!S.length) return;
    var tabs = el("div", "sb-tabs"); tabs.setAttribute("role", "tablist");
    var book = el("div", "sb-book"), left = el("div", "sb-page"), right = el("div", "sb-page");
    book.appendChild(left); book.appendChild(right);
    var nav = el("div", "sb-nav"), prev = el("button"), next = el("button", "is-next"), cnt = el("span", "sb-count");
    prev.type = next.type = "button"; prev.innerHTML = ARROW_L; next.innerHTML = ARROW_R; prev.setAttribute("aria-label", "Previous chapter"); next.setAttribute("aria-label", "Next chapter");
    nav.appendChild(prev); nav.appendChild(cnt); nav.appendChild(next);
    var i = 0;
    S.forEach(function(c, k){ var t = el("button", "sb-tab", c.tab || c.year); t.type = "button"; t.setAttribute("role", "tab"); t.onclick = function(){ go(k); }; tabs.appendChild(t); });
    box.appendChild(tabs); box.appendChild(book); box.appendChild(nav);
    function go(k){
      i = Math.max(0, Math.min(S.length - 1, k)); var c = S[i];
      left.innerHTML = ""; right.innerHTML = "";
      left.appendChild(el("span", "sb-running", "AIESEC · Our story"));
      var pol = el("figure", "sb-polaroid"), ph = el("div", "ph");
      if(c.photo){ ph.style.backgroundImage = "url('" + c.photo + "')"; ph.setAttribute("role", "img"); ph.setAttribute("aria-label", c.caption || ""); }
      else { ph.classList.add("is-art"); ph.appendChild(el("b", null, c.year)); var w = el("div", "walkers");
        for(var n = 0; n < (c.walkers || 5); n++){ var f = el("i"); f.style.setProperty("--w", (18 + n * 4) + "px"); f.style.setProperty("--o", (.45 + n * .12).toFixed(2)); w.appendChild(f); }
        ph.appendChild(w); }
      pol.appendChild(ph); pol.appendChild(el("figcaption", null, c.caption || "")); left.appendChild(pol);
      left.appendChild(el("span", "sb-num", String(i * 2 + 1)));
      right.appendChild(el("div", "sb-year", c.year)); right.appendChild(el("div", "sb-rule"));
      right.appendChild(el("h3", null, c.title)); right.appendChild(el("p", null, c.text));
      right.appendChild(el("span", "sb-chapter", "CHAPTER " + ("0" + (i + 1)).slice(-2)));
      right.appendChild(el("span", "sb-num", String(i * 2 + 2)));
      book.classList.remove("sb-flip"); void book.offsetWidth; book.classList.add("sb-flip");
      Array.prototype.forEach.call(tabs.children, function(t, n){ t.setAttribute("aria-selected", n === i ? "true" : "false"); }); var at=tabs.children[i]; if(at && tabs.scrollWidth>tabs.clientWidth){ tabs.scrollTo({ left: at.offsetLeft - (tabs.clientWidth-at.offsetWidth)/2, behavior:"smooth" }); }
      prev.disabled = i === 0; next.disabled = i === S.length - 1; cnt.textContent = (i + 1) + " of " + S.length;
    }
    prev.onclick = function(){ go(i - 1); }; next.onclick = function(){ go(i + 1); };
    go(0);
  });

  /* ---------------- About: six values ---------------- */
  var VALUES = [
    { name:"Activating Leadership", c:"#4B7BEC", icon:'<path d="M5 21V4"/><path d="M5 4h11l-2 4 2 4H5"/>',
      text:"We lead by example and inspire leadership through actions and results. We take full responsibility for developing the potential of people." },
    { name:"Acting Sustainably", c:"#4CBF6B", icon:'<circle cx="12" cy="12" r="8"/><path d="M12 7v5l3 2"/>',
      text:"We act in a way that is sustainable for our organisation and society. Our decisions take into account the needs of future generations." },
    { name:"Striving for Excellence", c:"#4D5560", icon:'<path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0z"/><path d="M17 5h3v2a3 3 0 0 1-3 3M7 5H4v2a3 3 0 0 0 3 3"/>',
      text:"We aim to deliver the highest quality performance in everything we do. Through creativity and innovation, we seek to continuously improve." },
    { name:"Living Diversity", c:"#45B7BF", icon:'<path d="M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.5-7 10-7 10z"/>',
      text:"We seek to learn from the different ways of life and opinions represented in our multicultural environment. We respect and actively encourage the contribution of every individual." },
    { name:"Enjoying Participation", c:"#F2B53A", icon:'<path d="M8 13V5a1.5 1.5 0 0 1 3 0v6M11 11V4a1.5 1.5 0 0 1 3 0v7M14 11V6a1.5 1.5 0 0 1 3 0v8a6 6 0 0 1-6 6h-1a6 6 0 0 1-5-2.7L3 14a1.5 1.5 0 0 1 2.5-1.6L8 15"/>',
      text:"We create a dynamic environment through the active and enthusiastic participation of individuals. We enjoy being involved in AIESEC." },
    { name:"Demonstrating Integrity", c:"#EE8A33", icon:'<path d="M6 3h12l3 6-9 12L3 9z"/><path d="M3 9h18M9 3l3 6 3-6M12 9v12"/>',
      text:"We are consistent and transparent in our decisions and actions. We fulfil our commitments and conduct ourselves in a way that is true to our identity." }
  ];
  document.querySelectorAll("[data-values]").forEach(function(box){
    var hexes = el("div", "hexes"), detail = el("div", "val-detail"); detail.setAttribute("aria-live", "polite");
    // positions (left%, top%) for a ring of six around the centre
    var POS = [[32.5,2],[63.5,20],[63.5,55],[32.5,73],[1.5,55],[1.5,20]];
    VALUES.forEach(function(v, k){
      var h = el("button", "hex"); h.type = "button"; h.style.setProperty("--c", v.c); h.style.left = POS[k][0] + "%"; h.style.top = POS[k][1] + "%";
      h.innerHTML = svg(v.icon); h.appendChild(el("span", null, v.name)); h.setAttribute("aria-pressed", "false");
      h.addEventListener("mouseenter", function(){ show(k); }); h.addEventListener("focus", function(){ show(k); }); h.onclick = function(){ show(k); };
      hexes.appendChild(h);
    });
    hexes.appendChild(el("span", "hex-center")); hexes.appendChild(el("span", "hex-hint", "hover or tap a value"));
    box.appendChild(hexes); box.appendChild(detail);
    function show(k){
      var v = VALUES[k]; detail.innerHTML = "";
      var m = el("div", "hex-mini"); m.style.setProperty("--c", v.c); m.innerHTML = svg(v.icon); detail.appendChild(m);
      detail.appendChild(el("h3", null, v.name)); detail.appendChild(el("p", null, v.text)); detail.appendChild(el("span", "val-src", "From aiesec.org"));
      Array.prototype.forEach.call(hexes.querySelectorAll(".hex"), function(h, n){ h.setAttribute("aria-pressed", n === k ? "true" : "false"); });
    }
    show(0);
  });

  /* ---------------- About: one of 100+ ---------------- */
  document.querySelectorAll("[data-oneof]").forEach(function(ul){
    var others = ["Kenya","Japan","Türkiye","Mexico","Brazil","Germany","India","Egypt","Indonesia","Canada","Nepal","Peru","Poland","Vietnam","Ghana","Italy"];
    var lis = ul.querySelectorAll("li:not(.is-home)"), n = 0;
    if(reduce) return;
    setInterval(function(){
      n = (n + 1) % others.length;
      lis.forEach(function(li, k){ var sp = el("span", "oneof-rot", "AIESEC in " + others[(n + k) % others.length]); li.innerHTML = ""; li.appendChild(sp); });
    }, 2600);
  });

  /* ---------------- About: what we do ---------------- */
  document.querySelectorAll("[data-wwd]").forEach(function(root){
    var X = window.AIESEC_WWD || []; if(!X.length) return;
    var deck = root.querySelector(".wwd-deck"), info = root.querySelector(".wwd-info"), i = 0, cards = [];
    X.forEach(function(x, k){
      var c = el("button", "wwd-card"); c.type = "button"; c.style.setProperty("--c", x.color);
      if(x.photo) c.style.backgroundImage = "url('" + x.photo + "')";
      else if(x.icon){ var ic = el("img", "icon"); ic.src = x.icon; ic.alt = ""; c.appendChild(ic); }
      c.appendChild(el("span", "tag", x.tag));
      var t = el("span", "txt"); t.appendChild(el("b", null, x.card)); t.appendChild(el("span", null, x.time)); t.appendChild(el("i")); c.appendChild(t);
      c.setAttribute("aria-label", x.tag + ": " + x.card); c.onclick = function(){ go(k); };
      deck.appendChild(c); cards.push(c);
    });
    root.querySelector("[data-wwd-prev]").onclick = function(){ go(i - 1); };
    root.querySelector("[data-wwd-next]").onclick = function(){ go(i + 1); };
    function go(k){
      i = (k + X.length) % X.length; var x = X[i];
      cards.forEach(function(c, n){ var off = n - i; if(off > X.length / 2) off -= X.length; if(off < -X.length / 2) off += X.length;
        c.style.setProperty("--off", off); c.style.setProperty("--abs", Math.abs(off)); c.dataset.abs = Math.min(2, Math.abs(off)); c.setAttribute("aria-current", off === 0 ? "true" : "false"); });
      info.innerHTML = "";
      info.appendChild(el("h3", null, x.title));
      var ul = el("ul"); x.points.forEach(function(p){ ul.appendChild(el("li", null, p)); }); info.appendChild(ul);
      var tg = el("div", "wwd-tags"); x.tags.forEach(function(t){ tg.appendChild(el("span", null, t)); }); info.appendChild(tg);
      var p = el("p"); p.appendChild(el("b", null, "For partners: ")); p.appendChild(document.createTextNode(x.partners)); info.appendChild(p);
      var b = el("a", "btn", x.cta + " →"); b.href = x.url; info.appendChild(b);
    }
    go(0);
  });
})();

/* ---------- Instagram "From our community" ---------- */
(function(){
  var host=document.querySelector('[data-ig-feed]'); if(!host) return;
  var profile='https://www.instagram.com/aiesecinbangladesh/';
  if(window.AIESEC_IG_EMBED){ host.className='ig-embed'; host.innerHTML=window.AIESEC_IG_EMBED; return; }
  var glyph='<svg class="ig-glyph" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg>';
  (window.AIESEC_IG_POSTS||[]).forEach(function(p){
    var a=document.createElement('a'); a.className='ig-tile'; a.href=p.url||profile; a.target='_blank'; a.rel='noopener';
    a.setAttribute('aria-label',(p.caption||'Instagram post')+' (opens Instagram)');
    var img=document.createElement('img'); img.src=p.img; img.alt=''; img.loading='lazy'; a.appendChild(img);
    a.insertAdjacentHTML('beforeend',glyph);
    var c=document.createElement('p'); c.textContent=p.caption||''; a.appendChild(c);
    host.appendChild(a);
  });
})();
