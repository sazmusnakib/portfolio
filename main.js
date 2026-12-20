(() => {
  "use strict";
  const S = window.SITE, L = S.links;
  const IDS = ["home", "about", "education", "experience", "research", "projects", "recommendations", "contact"];
  const N = IDS.length;
  const $ = (q, el = document) => el.querySelector(q);
  const track = $("#track"), modal = $("#modal"), md = $("#md");
  let lang = pickLang(), T = S[lang], idx = 0, locked = false, lastWheel = 0, modalState = null;

  /* ---------- language ---------- */
  function pickLang() {
    if (/\/de\/?$/.test(location.pathname)) return "de";
    const q = new URLSearchParams(location.search).get("lang");
    if (q === "de" || q === "en") return q;
    let saved = null; try { saved = localStorage.getItem("lang"); } catch (e) {}
    return saved === "de" ? "de" : "en";
  }
  function setLang(l, push = true) {
    if (l === lang && push) return;
    lang = l; T = S[l];
    try { localStorage.setItem("lang", l); } catch (e) {}
    render();
    go(idx, true);
    if (push) updateUrl();
  }
  const href = (k) => (k in L ? L[k] : k);
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

  /* ---------- render slides ---------- */
  function facts(arr) {
    return `<div class="fx">${arr.map(([l, v]) => `<div><span class="l">${l}</span>${v}</div>`).join("")}</div>`;
  }
  function lines(arr) {
    return `<div class="xs">${arr.map(([l, v]) => `<div><span class="l">${l}</span><span>${v}</span></div>`).join("")}</div>`;
  }
  function render() {
    document.documentElement.lang = lang;
    document.title = T.title;
    const u = T.ui;
    const slides = [];
    // 1 Home
    slides.push(`<div class="k">${T.home.kicker}</div><h1>${T.home.name}</h1><p class="big">${T.home.line}</p><p class="sub">${T.home.sub}</p>
      <div class="row"><button class="b p" data-open="cv">${u.viewCv}</button><button class="b" data-open="contact">${u.contactMe}</button></div>`);
    // 2 About
    const a = T.about;
    slides.push(`<div class="about"><img class="photo" src="assets/photo.jpg" alt="${a.photoAlt}" width="250" height="250"><div>${a.kicker ? `<div class="k">${a.kicker}</div>` : ""}<h2>${a.title}</h2><p class="txt">${a.text}</p>${facts(a.facts)}</div></div>`);
    // 3 Education
    const e = T.education;
    slides.push(`<div class="k">${e.kicker}</div><div class="edu">${e.degrees.map((d) => `
      <div class="er"><div class="ey">${d.years}</div><div><h3>${d.title}${d.tag ? `<span class="tag">${d.tag}</span>` : ""}</h3>
      <p class="eu"><a class="dt" href="${href(d.uniLink)}" target="_blank" rel="noopener">${d.uni}</a>${d.place}</p>${facts(d.facts)}
      ${d.thesis ? `<p class="th"><span class="l">${d.thesis.label}</span><a class="dt" href="${L.thesis}" target="_blank" rel="noopener">${d.thesis.title}&nbsp;↗</a><em>${d.thesis.note}</em></p>` : ""}
      </div></div>`).join("")}</div><p class="note">${e.note} <button class="lnk" data-open="contact">${u.contactLink}</button></p>`);
    // 4 Experience
    const x = T.experience;
    slides.push(`<div class="k">${x.kicker}</div><div class="cards2">${x.roles.map((r, i) => `
      <div class="card xc" role="button" tabindex="0" data-open="exp" data-i="${i}"><div class="gl">${r.label}</div><div class="xy">${r.years}</div>
      <div class="ch"><div><div class="xr">${r.title}</div><div class="xo">${r.org}</div></div><span class="xa" aria-hidden="true">→</span></div>${lines(r.lines)}</div>`).join("")}</div>`);
    // 5 Research
    const r = T.research;
    slides.push(`<div class="k">${r.kicker}</div><p class="venue">${r.venue}</p><h2 class="serif">${r.title}</h2><p class="auth">${r.authors}</p>
      <div class="row"><a class="b p" href="${L.paper}" target="_blank" rel="noopener">${u.readPaper}</a><a class="b" href="${L.arxiv}" target="_blank" rel="noopener">arXiv</a><button class="b" data-cite>${u.cite}</button></div>
      <p class="int">${r.interests}</p><p class="look">${r.looking}</p>`);
    // 6 Projects
    const p = T.projects;
    slides.push(`<div class="k">${p.kicker}</div><div class="cards3">${p.items.map((it, i) => `
      <div class="card pc" role="button" tabindex="0" data-open="proj" data-i="${i}"><div class="gl">${it.label}</div><div class="xy">${it.years}</div>
      <div class="xr">${it.title}</div>${lines(it.lines)}
      <div class="pl">${it.links.map(([t, h]) => h === "#report" ? `<a href="${L.report}" data-open="report">${t}</a>` : `<a href="${href(h)}" target="_blank" rel="noopener">${t}</a>`).join("")}</div>
      <span class="xa" aria-hidden="true">→</span></div>`).join("")}</div>`);
    // 7 Recommendations
    const c = T.recommendations;
    slides.push(`<div class="k">${c.kicker}</div>${c.title ? `<h2>${c.title}</h2>` : ""}<div class="cards3">${c.items.map((it, i) => `
      <div class="card rc" role="button" tabindex="0" data-open="letter" data-i="${i}" lang="${lang === "de" ? "de" : "en"}"><div class="gl">${it.label}</div><div class="qm">“</div>
      <p class="qt" lang="en">${it.quote}</p><div class="qn"><b>${it.name}</b><span>${it.role}</span></div><span class="xa" aria-hidden="true">→</span></div>`).join("")}</div>`);
    // 8 Contact
    slides.push(`${T.contact.kicker ? `<div class="k">${T.contact.kicker}</div>` : ""}<h1>${T.contact.title}</h1>
      <p class="mail"><a href="mailto:${L.email}">${L.email}</a><button class="sm" data-copy="${L.email}">${u.copy}</button></p>
      <div class="row"><a class="b" href="${L.linkedin}" target="_blank" rel="noopener">LinkedIn</a><a class="b" href="${L.github}" target="_blank" rel="noopener">GitHub</a>
      <button class="b p" data-open="cv">${u.viewCv}</button><button class="b" data-open="book">${u.book}</button></div>
      <p class="foot"><span>${u.footer}</span><button data-open="privacy">${u.privacy}</button><button data-go="0">↑ ${T.nav[0]}</button></p>`);

    track.innerHTML = slides.map((h, i) => `<section class="slide" id="s-${IDS[i]}" aria-label="${T.nav[i]}"><div class="c">${h}</div></section>`).join("");
    $("#menu").innerHTML = T.nav.slice(1).map((n, i) => `<button data-go="${i + 1}">${n}</button>`).join("");
    $("#dots").innerHTML = T.nav.map((n, i) => `<button data-go="${i}" aria-label="${n}"><span>${n}</span></button>`).join("");
    $("#fab span").textContent = u.contact;
    $("#fab").setAttribute("aria-label", u.contact);
    $("#burger").setAttribute("aria-label", u.menu);
    document.querySelectorAll("#lng button").forEach((b) => b.classList.toggle("on", b.dataset.lang === lang));
    renderMobileMenu();
    if (modalState) openModal(modalState.type, modalState.i);
  }
  function renderMobileMenu() {
    const u = T.ui;
    $("#mobileMenu").innerHTML = T.nav.map((n, i) => `<button data-go="${i}" class="${i === idx ? "on" : ""}">${n}</button>`).join("") +
      `<div class="mm-foot"><button class="b p" data-open="cv">${u.viewCv}</button><div class="lng" style="display:flex;border:0;margin:0;padding:0"><button data-lang="en" class="${lang === "en" ? "on" : ""}">EN</button><button data-lang="de" class="${lang === "de" ? "on" : ""}">DE</button></div></div>`;
  }

  /* ---------- navigation ---------- */
  function go(i, instant = false) {
    i = Math.max(0, Math.min(N - 1, i));
    const changed = i !== idx;
    idx = i;
    if (instant) track.style.transition = "none";
    track.style.transform = `translateX(${-i * 100}%)`;
    if (instant) { track.offsetHeight; track.style.transition = ""; }
    document.querySelectorAll(".slide").forEach((s, k) => s.classList.toggle("in", k === i));
    document.querySelectorAll("#menu button").forEach((b) => b.classList.toggle("on", +b.dataset.go === i));
    document.querySelectorAll("#dots button").forEach((b) => b.classList.toggle("on", +b.dataset.go === i));
    $("#prev").classList.toggle("off", i === 0);
    $("#next").classList.toggle("off", i === N - 1);
    $("#fab").classList.toggle("off", i === N - 1 || !modal.hidden);
    const s = track.children[i]; if (s) s.scrollTop = 0;
    if (changed) {
      updateUrl();
      locked = true;
      setTimeout(() => (locked = false), instant ? 0 : 650);
    }
    renderMobileMenu();
  }
  function updateUrl() {
    const root = window.SITE_ROOT || "/", base = lang === "de" ? root + "de/" : root;
    const url = base + (idx ? "#" + IDS[idx] : "");
    try { history.replaceState(null, "", url); } catch (e) { location.hash = IDS[idx]; }
  }
  const next = () => go(idx + 1), prev = () => go(idx - 1);

  // mouse wheel / trackpad
  window.addEventListener("wheel", (ev) => {
    if (!modal.hidden || !$("#mobileMenu").hidden) return;
    const d = Math.abs(ev.deltaX) > Math.abs(ev.deltaY) ? ev.deltaX : ev.deltaY;
    const s = track.children[idx];
    // let a tall slide scroll inside itself first (small screens)
    if (s && Math.abs(ev.deltaY) >= Math.abs(ev.deltaX) && s.scrollHeight > s.clientHeight + 2) {
      const atTop = s.scrollTop <= 0, atBottom = s.scrollTop + s.clientHeight >= s.scrollHeight - 2;
      if ((d > 0 && !atBottom) || (d < 0 && !atTop)) return;
    }
    ev.preventDefault();
    const now = Date.now(), gap = now - lastWheel;
    lastWheel = now;
    // one gesture = one screen: a trackpad keeps firing events while it glides
    if (locked || (gap < 120 && Math.abs(d) < 40)) return;
    if (Math.abs(d) < 8) return;
    d > 0 ? next() : prev();
  }, { passive: false });

  // keyboard
  window.addEventListener("keydown", (ev) => {
    if (!modal.hidden) { if (ev.key === "Escape") closeModal(); return; }
    if (!$("#mobileMenu").hidden && ev.key === "Escape") return toggleMenu(false);
    if (ev.target.closest("input,textarea")) return;
    const k = ev.key;
    if (["ArrowRight", "ArrowDown", "PageDown"].includes(k) || (k === " " && !ev.target.closest("button,a,[role=button]"))) { ev.preventDefault(); next(); }
    else if (["ArrowLeft", "ArrowUp", "PageUp"].includes(k)) { ev.preventDefault(); prev(); }
    else if (k === "Home") { ev.preventDefault(); go(0); }
    else if (k === "End") { ev.preventDefault(); go(N - 1); }
    else if ((k === "Enter") && ev.target.matches(".card")) { ev.preventDefault(); ev.target.click(); }
  });

  // touch: swipe left = next
  let tx = 0, ty = 0, tt = 0;
  window.addEventListener("touchstart", (ev) => { const t = ev.touches[0]; tx = t.clientX; ty = t.clientY; tt = Date.now(); }, { passive: true });
  window.addEventListener("touchend", (ev) => {
    if (!modal.hidden || !$("#mobileMenu").hidden) return;
    const t = ev.changedTouches[0], dx = t.clientX - tx, dy = t.clientY - ty;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.3 && Date.now() - tt < 800) dx < 0 ? next() : prev();
  }, { passive: true });

  /* ---------- clicks ---------- */
  document.addEventListener("click", (ev) => {
    const el = ev.target.closest("[data-go],[data-open],[data-lang],[data-copy],[data-cite],[data-mi]");
    if (!el) {
      if (ev.target === modal) closeModal();
      return;
    }
    if (el.dataset.go !== undefined) { toggleMenu(false); if (!modal.hidden) closeModal(); go(+el.dataset.go); }
    else if (el.dataset.lang) { setLang(el.dataset.lang); }
    else if (el.dataset.copy !== undefined) { copy(el.dataset.copy); }
    else if (el.dataset.cite !== undefined) { copy(S.bibtex); }
    else if (el.dataset.mi !== undefined) { openModal(modalState.type, +el.dataset.mi); }
    else if (el.dataset.open) {
      if (el.tagName === "A" && el.dataset.open !== "report") return;
      ev.preventDefault(); ev.stopPropagation(); toggleMenu(false);
      openModal(el.dataset.open, +(el.dataset.i || 0));
    }
  });
  // links inside cards should not open the card popup
  track.addEventListener("click", (ev) => { const a = ev.target.closest(".card a"); if (a && !a.dataset.open) ev.stopPropagation(); }, true);
  $("#prev").onclick = prev; $("#next").onclick = next;
  $("#fab").onclick = () => openModal("contact");
  $("#burger").onclick = () => toggleMenu();
  function toggleMenu(force) {
    const m = $("#mobileMenu"), show = force === undefined ? m.hidden : force;
    m.hidden = !show; $("#burger").textContent = show ? "✕" : "☰";
  }

  function copy(text) {
    const done = () => toast(T.ui.copied);
    if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(text).then(done, fallback); else fallback();
    function fallback() { const t = document.createElement("textarea"); t.value = text; document.body.appendChild(t); t.select(); try { document.execCommand("copy"); done(); } catch (e) {} t.remove(); }
  }
  let toastT;
  function toast(msg) { const t = $("#toast"); t.textContent = msg; t.hidden = false; clearTimeout(toastT); toastT = setTimeout(() => (t.hidden = true), 1600); }

  /* ---------- popups ---------- */
  const X = () => `<button class="x" data-close aria-label="${T.ui.close}">✕</button>`;
  const pn = (n, i) => n > 1 ? `<div class="pn"><button data-mi="${(i - 1 + n) % n}">← ${T.ui.prev}</button><button data-mi="${(i + 1) % n}">${T.ui.next} →</button></div>` : "";
  const head = (over, title, sub, extra = "") => `<div class="mh"><div>${over ? `<span class="ov2">${over}</span><br>` : ""}<b>${title}</b>${sub ? `<div class="ms">${sub}</div>` : ""}</div><div class="acts">${extra}${X()}</div></div>`;
  const onReq = (what) => `${what} ${T.ui.onRequest} <button class="lnk" data-open="contact">${T.ui.contactLink}</button>`;

  function openModal(type, i = 0) {
    const u = T.ui; let h = "", cls = "";
    if (type === "cv") {
      cls = "cv";
      h = head("", u.cvTitle, "", `<a class="sm p" href="${L.cv[lang]}" download>⬇ ${u.download}</a><a class="sm" href="${L.cv[lang]}" target="_blank" rel="noopener">${u.openTab} ↗</a>`) +
        `<div class="mb pages">${L.cvPages[lang].map((src, k) => `<img src="${src}" alt="CV page ${k + 1}">`).join("")}</div>`;
    } else if (type === "report") {
      cls = "cv";
      const imgs = Array.from({ length: L.reportPages }, (_, k) => `<img loading="lazy" src="assets/report/p-${String(k + 1).padStart(2, "0")}.jpg" alt="Report page ${k + 1}">`).join("");
      h = head("", u.reportTitle, "", `<a class="sm p" href="${L.report}" download>⬇ ${u.download}</a>`) + `<div class="mb pages">${imgs}</div>`;
    } else if (type === "contact") {
      cls = "narrow";
      h = head("", u.contactTitle, "") + `<div class="mb pad">
        <div class="crow"><span class="l">${u.email}</span><a class="v" href="mailto:${L.email}">${L.email}</a><button class="sm" data-copy="${L.email}">${u.copy}</button></div>
        <div class="crow"><span class="l">LinkedIn</span><span class="v">${L.linkedinLabel}</span><a class="sm" href="${L.linkedin}" target="_blank" rel="noopener">${u.open} ↗</a></div>
        <div class="crow"><span class="l">GitHub</span><span class="v">${L.githubLabel}</span><a class="sm" href="${L.github}" target="_blank" rel="noopener">${u.open} ↗</a></div>
        <div class="crow"><span class="l">${u.location}</span><span class="v">${u.locationValue}</span></div>
        <div class="bookbox"><div><b>${u.bookTitle}</b><span>${u.bookSub}</span></div><button class="b g" data-open="book">${u.book}</button></div></div>`;
    } else if (type === "book") {
      cls = L.cal ? "" : "narrow";
      const body = L.cal
        ? `<div class="cal" id="cal-inline"></div>`
        : `<div class="ptxt">${u.bookFallback}<div class="row" style="margin-top:22px"><a class="b g" href="mailto:${L.email}?subject=Meeting">${u.email}</a><button class="sm" data-copy="${L.email}">${u.copy}</button></div></div>`;
      h = head("", u.bookTitle, u.bookNote) + `<div class="mb">${body}</div>`;
    } else if (type === "exp") {
      const roles = T.experience.roles, r = roles[i].popup;
      h = head(r.over, r.title, r.sub) + `<div class="mb"><div class="cols">${r.cols.map(([l, v]) => `<div><div class="gl">${l}</div><div class="dl">${v}</div></div>`).join("")}</div></div>
        <div class="mf"><span>${onReq(r.foot)}</span>${pn(roles.length, i)}</div>`;
    } else if (type === "proj") {
      const items = T.projects.items, it = items[i], p = it.popup;
      const btns = p.buttons.map(([t, hh, main]) => hh === "#report" ? `<button class="sm ${main ? "p" : ""}" data-open="report">${t}</button>` : `<a class="sm ${main ? "p" : ""}" href="${href(hh)}" target="_blank" rel="noopener">${t}</a>`).join("");
      h = head(p.over, it.title, p.sub) + `<div class="mb"><div class="cols">${p.cols.map(([l, v]) => `<div><div class="gl">${l}</div><div class="dl" style="line-height:1.6">${v}</div></div>`).join("")}</div></div>
        <div class="mf"><div class="btns">${btns}</div>${pn(items.length, i)}</div>`;
    } else if (type === "letter") {
      const items = T.recommendations.items, it = items[i];
      const letter = it.letter || S.en.recommendations.items[it.letterFrom].letter;
      const over = it.letter ? letter.over : T.nav[6];
      h = head(`${over} · ${i + 1} / ${items.length}`, it.name, it.letter ? letter.sub : it.role) +
        `<div class="mb"><div class="lt" lang="en">${letter.paras.map((p) => `<p>${p}</p>`).join("")}</div></div>
        <div class="mf"><span>${u.letterNote} <button class="lnk" data-open="contact">${u.contactLink}</button></span>${pn(items.length, i)}</div>`;
    } else if (type === "privacy") {
      cls = "narrow";
      h = head("", u.privacyTitle, "") + `<div class="mb ptxt">${u.privacyText}<p style="margin-top:16px">${u.email}: <a href="mailto:${L.email}">${L.email}</a></p></div>`;
    }
    md.className = "md " + cls;
    md.innerHTML = h;
    modal.hidden = false;
    modalState = { type, i };
    $("#fab").classList.add("off");
    if (type === "book" && L.cal) mountCal();
    const xb = md.querySelector("[data-close]"); if (xb) { xb.onclick = closeModal; xb.focus({ preventScroll: true }); }
  }
  /* Cal.com official inline embed (needed so the booking confirmation page shows) */
  function mountCal() {
    (function (C, A, Lx) { const p = function (a, ar) { a.q.push(ar); }; const d = C.document;
      C.Cal = C.Cal || function () { const cal = C.Cal; const ar = arguments;
        if (!cal.loaded) { cal.ns = {}; cal.q = cal.q || []; d.head.appendChild(d.createElement("script")).src = A; cal.loaded = true; }
        if (ar[0] === Lx) { const api = function () { p(api, arguments); }; const namespace = ar[1]; api.q = api.q || [];
          if (typeof namespace === "string") { cal.ns[namespace] = cal.ns[namespace] || api; p(cal.ns[namespace], ar); p(cal, ["initNamespace", namespace]); } else p(cal, ar); return; }
        p(cal, ar); };
    })(window, "https://app.cal.com/embed/embed.js", "init");
    if (!window.__calInit) { window.Cal("init", "book", { origin: "https://app.cal.com" }); window.__calInit = true; }
    window.Cal.ns.book("inline", { elementOrSelector: "#cal-inline", calLink: L.cal, config: { layout: "month_view", theme: "light" } });
    window.Cal.ns.book("ui", { theme: "light", hideEventTypeDetails: false, layout: "month_view" });
  }
  function closeModal() {
    modal.hidden = true; md.innerHTML = ""; modalState = null;
    $("#fab").classList.toggle("off", idx === N - 1);
  }

  /* ---------- start: load everything once, then show ---------- */
  render();
  const start = Math.max(0, IDS.indexOf(location.hash.slice(1)));
  go(start, true);
  updateUrl();

  const warm = [L.cv.en, L.cv.de, ...L.cvPages.en, ...L.cvPages.de, "assets/photo.jpg"];
  let loaded = 0;
  const bar = $("#loader .bar i");
  const step = () => { loaded++; bar.style.width = Math.round((loaded / (warm.length + 1)) * 100) + "%"; };
  const jobs = warm.map((u) => fetch(u, { cache: "force-cache" }).then((r) => r.blob()).catch(() => {}).finally(step));
  jobs.push((document.fonts ? document.fonts.ready : Promise.resolve()).finally(step));
  const reveal = () => $("#loader").classList.add("done");
  Promise.all(jobs).then(reveal);
  setTimeout(reveal, 5000); // never keep a visitor waiting on a very slow connection

  // one-time language hint for German browsers
  let hasPref = true; try { hasPref = !!localStorage.getItem("lang"); } catch (e) {}
  if (!hasPref && lang === "en" && /^de\b/i.test(navigator.language || "")) {
    setTimeout(() => {
      const t = $("#toast"); t.innerHTML = `<button data-lang="de" style="color:#fff">${S.en.ui.langAsk} →</button>`; t.hidden = false;
      setTimeout(() => (t.hidden = true), 6000);
    }, 1500);
  }
  window.addEventListener("hashchange", () => { const k = IDS.indexOf(location.hash.slice(1)); if (k >= 0 && k !== idx) go(k); });
})();
