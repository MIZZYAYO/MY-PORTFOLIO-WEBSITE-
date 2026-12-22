/* Builds the whole page from window.PORTFOLIO (js/data.js).
   You normally never need to edit this file. */
(() => {
  const D = window.PORTFOLIO;
  const $ = s => document.querySelector(s);
  const esc = v => String(v ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const has = v => v != null && String(v).trim() !== "";
  const { profile: P, contact: C } = D;

  /* ---------- Hero ---------- */
  $("#logo").innerHTML = `<span class="lg-bars" aria-hidden="true"><i></i><i></i><i></i></span><span class="lg-name">${esc(P.lastName)} <b>${esc(P.firstName)}</b><span class="lg-dot">.</span></span>`;
  $("#logo").setAttribute("aria-label", `${P.lastName} ${P.firstName}, back to top`);
  $("#hero").innerHTML = `
    <div>
      ${P.available ? `<span class="badge"><i></i>Open to opportunities</span>` : ""}
      <h1>${esc(P.lastName)}<b>${esc(P.firstName)}</b></h1>
      <p class="role">${esc(P.role)}</p>
    </div>
    <div class="intro">
      ${has(P.avatar) ? `<span class="avatar"><img src="${esc(P.avatar)}" alt="${esc(P.firstName)} ${esc(P.lastName)}"></span>` : ""}
      <p>${esc(P.tagline)}</p>
      <div class="btns">
        <a class="btn" href="#work">See my work</a>
        ${has(P.cv) ? `<a class="btn ghost" href="${esc(P.cv)}" download>Download CV</a>` : `<a class="btn ghost" href="#contact">Get in touch</a>`}
      </div>
    </div>`;

  /* ---------- Mini charts (decorative, seeded so they never change) ---------- */
  const mini = (type, seedNum, W = 290, H = 70) => {
    let s = seedNum * 9301 + 49297;
    const rnd = () => (s = s * 16807 % 2147483647) / 2147483647;
    const n = 12, v = Array.from({ length: n }, (_, i) => .25 + .55 * rnd() + i * .015);
    const x = i => 6 + i * (W - 12) / (n - 1), y = a => H - 4 - a * (H - 10);
    let out = "";
    if (type === "bar") {
      const bw = (W - 12) / n * .6;
      out = v.map((a, i) => `<rect x="${x(i) - bw / 2}" y="${y(a)}" width="${bw}" height="${H - 4 - y(a)}" rx="3" fill="var(--c)" opacity="${i === n - 1 ? 1 : .45}"/>`).join("");
    } else if (type === "scatter") {
      out = Array.from({ length: 40 }, () => { const a = rnd(); return `<circle cx="${8 + a * (W - 16)}" cy="${y(.1 + a * .7 + (rnd() - .5) * .25)}" r="3" fill="var(--c)" opacity=".75"/>`; }).join("")
        + `<line x1="8" y1="${y(.1)}" x2="${W - 8}" y2="${y(.8)}" stroke="#fff" stroke-width="1.5" stroke-dasharray="4 4"/>`;
    } else {
      const p = v.map((a, i) => `${x(i)},${y(a)}`).join(" ");
      out = (type === "area" ? `<polygon points="${x(0)},${H} ${p} ${x(n - 1)},${H}" fill="var(--c)" opacity=".22"/>` : "")
        + `<polyline points="${p}" fill="none" stroke="var(--c)" stroke-width="2.5" stroke-linejoin="round"/><circle cx="${x(n - 1)}" cy="${y(v[n - 1])}" r="4" fill="var(--c)"/>`;
    }
    return `<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="none" aria-hidden="true">${out}</svg>`;
  };

  /* ---------- Project stacks ---------- */
  $("#tracks").innerHTML = D.tracks.map(t => `
    <article class="track panel" style="--c:${esc(t.color)}" data-id="${esc(t.id)}">
      <div class="thead">
        <h3>${esc(t.title)}<small>${esc(t.subtitle)} &middot; ${t.projects.length} project${t.projects.length === 1 ? "" : "s"}</small></h3>
        <div class="ctrl">
          <button class="prev" aria-label="Previous ${esc(t.title)} project">&larr;</button>
          <button class="fan" aria-label="Spread the ${esc(t.title)} stack" aria-pressed="false">&#8801;</button>
          <button class="next" aria-label="Next ${esc(t.title)} project">&rarr;</button>
        </div>
      </div>
      <div class="deck">
        ${t.projects.map((p, i) => `
          <div class="card" data-i="${i}">
            <span class="no"><span>Project ${i + 1} of ${t.projects.length}</span><span>${esc(p.year)}</span></span>
            <h4>${esc(p.title)}</h4>
            ${has(p.context) ? `<span class="ctx">${esc(p.context)}</span>` : ""}
            <p>${esc(p.summary)}</p>
            <div class="chips">${(p.tools || []).slice(0, 3).map(k => `<span>${esc(k)}</span>`).join("")}</div>
            <div class="cardlinks"><button class="more" data-i="${i}">View project &rarr;</button>${has(p.links?.live) ? `<a href="${esc(p.links.live)}" target="_blank" rel="noopener">Live demo &nearr;</a>` : ""}${has(p.links?.github) ? `<a href="${esc(p.links.github)}" target="_blank" rel="noopener">Code &nearr;</a>` : ""}</div>
            <div class="viz${has(p.image) ? " shot" : ""}">${has(p.image) ? `<img src="${esc(p.image)}" alt="" loading="lazy">` : mini(p.chart, i + t.id.length * 7)}</div>
          </div>`).join("")}
      </div>
      <p class="hint">Click a card to open it, or spread the stack</p>
    </article>`).join("");

  const canTilt = matchMedia("(hover: hover) and (pointer: fine)").matches && !matchMedia("(prefers-reduced-motion: reduce)").matches;
  document.querySelectorAll(".track").forEach(sec => {
    const track = D.tracks.find(t => t.id === sec.dataset.id);
    const cards = [...sec.querySelectorAll(".card")];
    const fanBtn = sec.querySelector(".fan");
    let order = cards.map((_, i) => i), fan = false;
    const untilt = c => { c.classList.remove("tilting"); ["--rx", "--ry"].forEach(v => c.style.removeProperty(v)); };
    const lay = () => {
      const n = order.length, mid = (n - 1) / 2;
      const ang = Math.min(9, 40 / Math.max(1, n - 1)), off = Math.min(46, 180 / Math.max(1, n - 1));
      order.forEach((ci, pos) => {
        const c = cards[ci], front = !fan && pos === 0;
        if (!front) untilt(c);
        if (fan || front) c.style.removeProperty("--peek");
        c.style.zIndex = n - pos;
        c.style.transformOrigin = front ? "50% 50%" : "";   // the front card tilts around its centre
        c.style.transform = fan
          ? `translateX(${(pos - mid) * -off}px) rotate(${(pos - mid) * -ang}deg)`
          : front
            ? "perspective(900px) rotateX(var(--rx,0deg)) rotateY(var(--ry,0deg))"
            : `translate(calc(${Math.min(pos, 4) * 12}px + var(--peek,0px)),calc(${Math.min(pos, 4) * -12}px - var(--peek,0px))) rotate(${Math.min(pos, 4) * 2.5}deg) scale(${1 - Math.min(pos, 4) * .04})`;
        c.style.opacity = fan ? 1 : Math.max(0, 1 - pos * .18);
        c.setAttribute("aria-hidden", !fan && pos > 0);
      });
    };
    const setFan = f => { fan = f; fanBtn.classList.toggle("on", f); fanBtn.setAttribute("aria-pressed", f); lay(); };
    const next = () => { order.push(order.shift()); lay(); };
    const prev = () => { order.unshift(order.pop()); lay(); };
    cards.forEach((c, i) => c.addEventListener("click", e => {
      if (e.target.closest("a")) return;
      if (e.target.closest(".more")) { untilt(c); openProject(track, i, c); return; }
      if (fan) { order = [i, ...order.filter(o => o !== i)]; setFan(false); }
      else if (order[0] === i) { untilt(c); openProject(track, i, c); }   // the front card opens its full details
      else { while (order[0] !== i) order.push(order.shift()); lay(); }   // a card peeking from behind: bring it to the front
    }));
    // hovering a card that peeks out from behind slides it out a little, to show it can be clicked
    cards.forEach((c, i) => {
      c.addEventListener("pointerenter", () => { if (!fan && order[0] !== i) c.style.setProperty("--peek", "10px"); });
      c.addEventListener("pointerleave", () => c.style.removeProperty("--peek"));
    });
    // 3D tilt: only the card on top of a closed stack follows the pointer (never in the spread-out view)
    if (canTilt) cards.forEach((c, i) => {
      c.addEventListener("pointermove", e => {
        if (fan || order[0] !== i) return;
        const r = c.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
        c.classList.add("tilting");
        c.style.setProperty("--ry", `${((x - .5) * 16).toFixed(2)}deg`);
        c.style.setProperty("--rx", `${((.5 - y) * 12).toFixed(2)}deg`);
      });
      c.addEventListener("pointerleave", () => untilt(c));
    });
    sec.querySelector(".next").onclick = next;
    sec.querySelector(".prev").onclick = prev;
    fanBtn.onclick = () => setFan(!fan);
    lay();
  });

  /* ---------- Project details modal ---------- */
  const modal = $("#modal");
  const linkNames = { github: "View code", live: "Live demo", article: "Read write-up" };
  let fromCard = null, closing = false;
  const calm = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
  const EASE = "cubic-bezier(.2,.8,.2,1)";
  // transform that makes the dialog sit exactly over the card it came from
  const morphFrom = (el) => {
    const a = el.getBoundingClientRect(), b = modal.getBoundingClientRect();
    return `translate(${a.left - b.left}px,${a.top - b.top}px) scale(${a.width / b.width},${a.height / b.height})`;
  };
  function closeProject() {
    if (!modal.open || closing) return;
    closing = true;
    [modal, modal.querySelector(".mbody")].forEach(el => el && el.getAnimations().forEach(a => a.finish()));   // if it is still opening, jump to the end first
    const done = () => {
      if (!closing) return;
      closing = false; modal.classList.remove("closing"); modal.close();
      [modal, modal.querySelector(".mbody")].forEach(el => el && el.getAnimations().forEach(a => a.cancel()));
    };
    modal.classList.add("closing");
    if (calm()) return done();
    const body = modal.querySelector(".mbody");
    body.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 160, fill: "forwards" });
    const to = fromCard && fromCard.isConnected && fromCard.getClientRects().length
      ? [{ transform: "none", opacity: 1 }, { transform: morphFrom(fromCard), opacity: 0 }]
      : [{ transform: "none", opacity: 1 }, { transform: "translateY(16px) scale(.96)", opacity: 0 }];
    modal.animate(to, { duration: 420, easing: "cubic-bezier(.4,0,.2,1)", fill: "forwards" }).onfinish = done;
    setTimeout(done, 700);   // safety net in case the animation is interrupted
  }
  modal.addEventListener("cancel", e => { e.preventDefault(); closeProject(); });   // Esc key
  function openProject(t, i, card) {
    fromCard = card || null;
    const p = t.projects[i];
    const steps = [["The problem", p.problem], ["My approach", p.approach], ["The result", p.result]].filter(s => has(s[1]));
    const links = Object.entries(p.links || {}).filter(([, u]) => has(u));
    modal.style.setProperty("--c", t.color);
    modal.innerHTML = `
      <div class="mbody">
        <div class="mtop">
          <div><span class="no">${esc(t.title)} &middot; ${esc(p.year)}</span><h3 id="mTitle">${esc(p.title)}</h3>${has(p.context) ? `<span class="ctx">${esc(p.context)}</span>` : ""}</div>
          <button class="close" aria-label="Close">&times;</button>
        </div>
        ${has(p.image) ? `<div class="mimg"><img src="${esc(p.image)}" alt="Screenshot of ${esc(p.title)}"></div>` : `<div class="mviz">${mini(p.chart, i + t.id.length * 7, 640, 120)}</div>`}
        <div class="chips">${(p.tools || []).map(k => `<span>${esc(k)}</span>`).join("")}</div>
        <div class="steps">${steps.map(([h, b]) => `<div><h5>${h}</h5><p>${esc(b)}</p></div>`).join("")}</div>
        ${links.length ? `<div class="mlinks">${links.map(([k, u], j) => `<a class="btn${j ? " ghost" : ""}" style="${j ? "" : `background:${esc(t.color)};border-color:${esc(t.color)}`}" href="${esc(u)}" target="_blank" rel="noopener">${linkNames[k] || esc(k)} &nearr;</a>`).join("")}</div>` : ""}
      </div>`;
    modal.querySelector(".close").onclick = closeProject;
    modal.showModal();
    modal.scrollTop = 0;
    document.documentElement.classList.remove("has-cursor");
    if (calm()) return;
    // grow out of the card, then let the content rise in
    const from = fromCard ? morphFrom(fromCard) : "translateY(16px) scale(.96)";
    modal.animate([{ transform: from, opacity: fromCard ? .6 : 0, borderRadius: "18px" }, { transform: "none", opacity: 1, borderRadius: "22px" }],
      { duration: 560, easing: EASE });
    modal.querySelector(".mbody").animate([{ opacity: 0, transform: "translateY(14px)" }, { opacity: 1, transform: "none" }],
      { duration: 420, delay: 220, easing: EASE, fill: "backwards" });
  }
  modal.addEventListener("click", e => { if (e.target === modal) closeProject(); });
  modal.addEventListener("close", () => { if (window.__cursorOn) document.documentElement.classList.add("has-cursor"); });

  /* ---------- About ---------- */
  const projectCount = D.tracks.reduce((s, t) => s + t.projects.length, 0);
  const itemName = it => Array.isArray(it) ? it[0] : it;
  const toolCount = new Set(D.skills.flatMap(g => g.items.map(itemName))).size;
  const stats = [
    [projectCount, "projects shipped"],
    [D.tracks.length, "specialist tracks"],
    [toolCount, "skills and tools"],
    P.yearsExperience ? [`${P.yearsExperience}+`, "years of experience"] : null
  ].filter(Boolean);
  $("#about").innerHTML = `
    <div class="about">
      <div class="photo-wrap"><div class="photo-frame"><div class="photo">${has(P.photo) ? `<img src="${esc(P.photo)}" alt="${esc(P.firstName)} ${esc(P.lastName)}">` : esc(P.initials)}</div></div></div>
      <div>
        <h2>About me</h2>
        ${has(P.location) ? `<p class="lede" style="margin-bottom:20px">Based in ${esc(P.location)}</p>` : ""}
        ${P.bio.map(b => `<p>${esc(b)}</p>`).join("")}
        <div class="stats">${stats.map(([n, l]) => `<div class="stat panel"><b>${esc(n)}</b><span>${l}</span></div>`).join("")}</div>
      </div>
    </div>`;

  // the About photo tilts toward the pointer, like the front project card
  if (canTilt) {
    const frame = $(".about .photo-frame");
    frame.addEventListener("pointermove", e => {
      const r = frame.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
      frame.classList.add("tilting");
      frame.style.setProperty("--ry", `${((x - .5) * 16).toFixed(2)}deg`);
      frame.style.setProperty("--rx", `${((.5 - y) * 12).toFixed(2)}deg`);
    });
    frame.addEventListener("pointerleave", () => {
      frame.classList.remove("tilting");
      ["--rx", "--ry"].forEach(v => frame.style.removeProperty(v));
    });
  }

  /* ---------- Skills ---------- */
  // Each group is a dropdown: closed it shows a stack of overlapping logos, open it shows every tool.
  // Tools with a logo show as icon tiles; plain text items (methods) show as tags underneath.
  const hues = ["var(--sky)", "#ffd166", "var(--pink)", "#7ee0b5", "#c3b5ff"];
  $("#skillList").innerHTML = D.skills.map((g, i) => {
    const tools = g.items.filter(Array.isArray), tags = g.items.filter(it => !Array.isArray(it));
    const shown = tools.slice(0, 5), extra = g.items.length - shown.length;
    const stack = shown.length
      ? shown.map(([name, logo], j) => `<span class="st" style="--j:${j}"><img src="assets/logos/${esc(logo)}" alt="" loading="lazy"></span>`).join("")
        + (extra ? `<span class="st more" style="--j:${shown.length}">+${extra}</span>` : "")
      : `<span class="st-text">${tags.slice(0, 3).map(esc).join(" · ")}${tags.length > 3 ? " …" : ""}</span>`;
    return `
    <div class="skill-row${i === 0 ? " open" : ""}" style="--c:${hues[i % hues.length]}">
      <button class="skill-head" type="button" aria-expanded="${i === 0}" aria-controls="sk${i}">
        <span class="sk-title">${esc(g.group)}<small>${g.items.length} skill${g.items.length === 1 ? "" : "s"}</small></span>
        <span class="stack" aria-hidden="true">${stack}</span>
        <span class="chev" aria-hidden="true"></span>
      </button>
      <div class="skill-body" id="sk${i}"><div class="skill-inner">
        ${tools.length ? `<ul class="tools">${tools.map(([name, logo], j) => `
          <li class="tool" style="--j:${j}"><span class="ico"><img src="assets/logos/${esc(logo)}" alt="" loading="lazy"></span>${esc(name)}</li>`).join("")}</ul>` : ""}
        ${tags.length ? `<div class="chips">${tags.map(k => `<span>${esc(k)}</span>`).join("")}</div>` : ""}
      </div></div>
    </div>`;
  }).join("");
  $("#skillList").addEventListener("click", e => {
    const head = e.target.closest(".skill-head");
    if (!head) return;
    const row = head.parentElement, opening = !row.classList.contains("open");
    $("#skillList").querySelectorAll(".skill-row").forEach(r => {
      const on = r === row && opening;
      r.classList.toggle("open", on);
      r.querySelector(".skill-head").setAttribute("aria-expanded", on);
    });
  });

  /* ---------- Experience, education, certifications ---------- */
  $("#timeline").innerHTML = D.experience.length ? D.experience.map(x => `
    <li>
      <span class="when">${esc(x.start)}${has(x.end) ? ` &ndash; ${esc(x.end)}` : ""}</span>
      <h3>${esc(x.role)}</h3>
      <p class="org">${esc(x.org)}${has(x.place) ? `, ${esc(x.place)}` : ""}</p>
      ${x.points?.length ? `<ul>${x.points.map(pt => `<li>${esc(pt)}</li>`).join("")}</ul>` : ""}
    </li>`).join("") : `<li class="empty">Experience coming soon.</li>`;

  const sideList = (title, items) => `
    <h3>${title}</h3>
    ${items.length ? `<ul>${items.map(e => `<li class="panel"><b>${has(e.url) ? `<a href="${esc(e.url)}" target="_blank" rel="noopener">${esc(e.title)}</a>` : esc(e.title)}</b><span>${esc(e.org)}${has(e.year) ? ` &middot; ${esc(e.year)}` : ""}</span></li>`).join("")}</ul>` : `<p class="empty">Coming soon.</p>`}`;
  $("#side").innerHTML = sideList("Education", D.education) + sideList("Certifications", D.certifications);

  /* ---------- Contact ---------- */
  const links = C.links.filter(l => has(l.url));
  $("#contact").innerHTML = `
    <div class="contact panel">
      <div>
        <h2>Let's work together</h2>
        <p>Have a data problem, a role or a collaboration in mind? I'd love to hear about it.</p>
        ${has(C.email) || has(C.phone) ? `
        <div class="reach">
          <button class="reach-btn" type="button" aria-expanded="false" aria-controls="reachPanel">
            <span class="reach-ico" aria-hidden="true"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg></span>
            <span class="reach-label">Contact me</span>
            <span class="reach-chev" aria-hidden="true"></span>
          </button>
          <div class="reach-panel" id="reachPanel"><div class="reach-inner">
            ${has(C.email) ? `<div class="reach-row">
              <span class="ri" aria-hidden="true"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg></span>
              <span class="rt"><small>Email</small><a href="mailto:${esc(C.email)}">${esc(C.email)}</a></span>
              <button class="copy" type="button" data-copy="${esc(C.email)}">Copy</button>
            </div>` : ""}
            ${has(C.phone) ? `<div class="reach-row">
              <span class="ri" aria-hidden="true"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.5c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z"/></svg></span>
              <span class="rt"><small>Phone</small><a href="tel:${esc(C.phone.replace(/\s/g, ""))}">${esc(C.phone)}</a></span>
              <button class="copy" type="button" data-copy="${esc(C.phone)}">Copy</button>
            </div>` : ""}
          </div></div>
        </div>` : ""}
      </div>
      <div class="btns">${links.map((l, i) => `<a class="btn${i ? " ghost" : ""}" href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.label)} &nearr;</a>`).join("")}
        ${has(P.cv) ? `<a class="btn ghost" href="${esc(P.cv)}" download>Download CV</a>` : ""}</div>
    </div>`;
  // "Contact me" opens a small panel with email and phone; Copy puts them on the clipboard
  const reach = $(".reach");
  if (reach) {
    const btn = reach.querySelector(".reach-btn");
    btn.addEventListener("click", () => {
      const open = reach.classList.toggle("open");
      btn.setAttribute("aria-expanded", open);
    });
    reach.addEventListener("click", async e => {
      const b = e.target.closest(".copy");
      if (!b) return;
      try { await navigator.clipboard.writeText(b.dataset.copy); b.textContent = "Copied ✓"; }
      catch { b.textContent = "Press Ctrl+C"; getSelection().selectAllChildren(b.previousElementSibling.querySelector("a")); }
      b.classList.add("done");
      setTimeout(() => { b.textContent = "Copy"; b.classList.remove("done"); }, 1600);
    });
  }
  $("#footer").textContent = `© ${new Date().getFullYear()} ${P.firstName} ${P.lastName}`;

  /* ---------- Scroll reveal: things rise into view as you reach them ---------- */
  // data-rv="up|left|right|zoom|down|line" fades an element in; data-split reveals a heading word by word (or letter by letter).
  // Nothing is hidden if the visitor prefers reduced motion.
  if (!matchMedia("(prefers-reduced-motion: reduce)").matches && "IntersectionObserver" in window) {
    const root = document.documentElement;
    root.classList.add("rv-on");
    const mark = (targets, kind = "up", base = 0, step = 0) => {
      const els = typeof targets === "string" ? document.querySelectorAll(targets) : targets;
      [...els].forEach((el, i) => { el.dataset.rv = kind; el.style.setProperty("--d", base + i * step); });
    };
    const split = (el, base = 0, step = 70, chars = false) => {
      let n = 0;
      const walk = node => [...node.childNodes].forEach(c => {
        if (c.nodeType === 1) return walk(c);
        if (c.nodeType !== 3) return;
        const frag = document.createDocumentFragment();
        c.textContent.split(/(\s+)/).forEach(part => {
          if (!part) return;
          if (/^\s+$/.test(part)) return frag.append(part);
          const w = document.createElement("span"); w.className = "w";
          (chars ? [...part] : [part]).forEach(t => {
            const s = document.createElement("span"); s.textContent = t;
            s.style.transitionDelay = `${base + n++ * step}ms`;
            w.append(s);
          });
          frag.append(w);
        });
        c.replaceWith(frag);
      });
      el.setAttribute("aria-label", el.innerText.replace(/\s+/g, " ").trim());
      walk(el);
      el.dataset.split = "";
    };

    // Hero and nav: play once the loading screen lifts
    mark("nav", "down");
    mark("#hero .badge", "up", 150);
    split($("#hero h1"), 250, 38, true);
    mark("#hero .role", "up", 900);
    mark("#hero .avatar", "zoom", 450);
    mark("#hero .intro p", "up", 600);
    mark("#hero .intro .btns", "up", 750);

    // Sections
    document.querySelectorAll(".sec h2").forEach(h => split(h, 0, 80));
    mark(".sec .lede", "up", 250);
    mark(".track", "up", 200, 180);
    mark(".about .photo-wrap", "left");
    mark(".about > div:last-child > p", "up", 200, 120);
    mark(".stat", "up", 300, 120);
    mark(".skill-row", "up", 150, 90);
    mark(".tl", "line");
    mark(".tl > li", "left", 200, 180);
    mark(".side h3", "up", 100, 0);
    mark(".side li", "right", 250, 120);
    mark(".contact", "zoom");
    mark("#footer", "up");

    // Count the About numbers up from zero
    const countUp = el => {
      const b = el.querySelector("b"), m = b && b.textContent.match(/^(\d+)(.*)$/);
      if (!m) return;
      const end = +m[1], rest = m[2], t0 = performance.now() + 300;
      let done = false;
      b.textContent = "0" + rest;
      const tick = () => {
        if (done) return;
        const k = Math.min(1, Math.max(0, (performance.now() - t0) / 1200));
        b.textContent = Math.round(end * (1 - Math.pow(1 - k, 3))) + rest;
        if (k < 1) requestAnimationFrame(tick); else done = true;
      };
      requestAnimationFrame(tick);
      setTimeout(() => { done = true; b.textContent = end + rest; }, 1700);   // always land on the real number
    };

    const show = el => { el.classList.add("in"); if (el.classList.contains("stat")) countUp(el); };
    const io = new IntersectionObserver(es => es.forEach(e => {
      // reveal on entry, or straight away if the page was reloaded already scrolled past it
      if (e.isIntersecting || e.boundingClientRect.bottom < 0) { show(e.target); io.unobserve(e.target); }
    }), { threshold: 0.12, rootMargin: "0px 0px -8% 0px" });
    const start = () => document.querySelectorAll("[data-rv],[data-split]").forEach(el => io.observe(el));
    if (document.body.classList.contains("loading")) {
      const wait = new MutationObserver(() => {
        if (!document.body.classList.contains("loading")) { wait.disconnect(); setTimeout(start, 150); }
      });
      wait.observe(document.body, { attributes: true, attributeFilter: ["class"] });
    } else start();
  }

  /* ---------- Back to top: appears once you scroll past the intro ---------- */
  const toTop = $("#toTop");
  const showTop = () => {
    const on = scrollY > innerHeight * .8;
    toTop.classList.toggle("show", on);
    toTop.tabIndex = on ? 0 : -1;
  };
  addEventListener("scroll", showTop, { passive: true }); showTop();
  toTop.addEventListener("click", () => scrollTo({ top: 0, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" }));

  /* ---------- Active nav link ---------- */
  const navLinks = [...document.querySelectorAll("nav ul a")];
  const spy = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) navLinks.forEach(a => a.classList.toggle("on", a.getAttribute("href") === "#" + e.target.id));
  }), { rootMargin: "-45% 0px -50% 0px" });
  document.querySelectorAll("section[id]").forEach(s => spy.observe(s));

  /* ---------- Moving background: drifting neural-network particles ---------- */
  const cv = $("#bg"), cx = cv.getContext("2d");
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let W, H, pts = [];
  const m = { x: -999, y: -999 };
  const size = () => {
    const r = devicePixelRatio || 1;
    W = innerWidth; H = innerHeight;
    cv.width = W * r; cv.height = H * r; cx.setTransform(r, 0, 0, r, 0, 0);
    const n = Math.min(110, Math.round(W * H / 11000));
    pts = Array.from({ length: n }, () => ({ x: Math.random() * W, y: Math.random() * H, vx: (Math.random() - .5) * .35, vy: (Math.random() - .5) * .35, r: 1 + Math.random() * 1.8, pink: Math.random() < .18 }));
  };
  addEventListener("resize", size);
  addEventListener("pointermove", e => { m.x = e.clientX; m.y = e.clientY; });
  const frame = () => {
    const g = cx.createRadialGradient(W * .8, H * .1, 0, W * .8, H * .1, W * .9);
    g.addColorStop(0, "#071427"); g.addColorStop(1, "#02050c");
    cx.fillStyle = g; cx.fillRect(0, 0, W, H);
    for (const p of pts) {
      p.x += p.vx; p.y += p.vy;
      if (p.x < 0 || p.x > W) p.vx *= -1;
      if (p.y < 0 || p.y > H) p.vy *= -1;
      const dx = p.x - m.x, dy = p.y - m.y, d = Math.hypot(dx, dy);
      if (d < 120 && d > 0) { p.x += dx / d * 1.2; p.y += dy / d * 1.2; }
    }
    for (let i = 0; i < pts.length; i++) for (let j = i + 1; j < pts.length; j++) {
      const a = pts[i], b = pts[j], d = Math.hypot(a.x - b.x, a.y - b.y);
      if (d < 140) { cx.strokeStyle = `rgba(143,211,255,${(1 - d / 140) * .35})`; cx.lineWidth = 1; cx.beginPath(); cx.moveTo(a.x, a.y); cx.lineTo(b.x, b.y); cx.stroke(); }
    }
    for (const p of pts) { cx.fillStyle = p.pink ? "#ff5c8a" : "#8fd3ff"; cx.beginPath(); cx.arc(p.x, p.y, p.r, 0, 7); cx.fill(); }
    if (!still) requestAnimationFrame(frame);
  };
  size(); frame();

  /* ---------- Magnetic buttons: buttons lean toward the pointer, then spring back ---------- */
  // Uses the CSS `translate` property, so it never fights with transforms used elsewhere.
  if (matchMedia("(hover: hover) and (pointer: fine)").matches && !still) {
    const MAGNETS = ".btn:not(.contact .btn), .close, .chev";   // cards, stack controls and the contact box stay static   // project cards and the stack controls are left out on purpose
    const REACH = 40;                      // the pull starts this many px outside a button's edge
    const state = new Map();               // element -> { x, y, tx, ty }
    let px = -1e5, py = -1e5, running = false;
    const kick = () => { if (!running) { running = true; requestAnimationFrame(step); } };
    addEventListener("pointermove", e => { px = e.clientX; py = e.clientY; kick(); }, { passive: true });
    document.documentElement.addEventListener("mouseleave", () => { px = py = -1e5; kick(); });
    addEventListener("scroll", kick, { passive: true });
    function step() {
      document.querySelectorAll(MAGNETS).forEach(el => {
        const r = el.getBoundingClientRect();
        if (!r.width) return;
        const st = state.get(el) || { x: 0, y: 0, tx: 0, ty: 0 };
        // resting box = current box minus the offset we already applied
        const L = r.left - st.x, T = r.top - st.y, R = r.right - st.x, B = r.bottom - st.y;
        const ox = Math.max(L - px, 0, px - R), oy = Math.max(T - py, 0, py - B);
        const edge = Math.hypot(ox, oy);
        if (edge < REACH) {
          const small = el.matches(".chev");
          const k = (small ? 0.22 : 0.35) * (1 - edge / REACH * 0.6);
          st.tx = (px - (L + R) / 2) * k; st.ty = (py - (T + B) / 2) * k;
        } else { st.tx = 0; st.ty = 0; }
        state.set(el, st);
      });
      let moving = false;
      state.forEach((st, el) => {
        if (!el.isConnected) { state.delete(el); return; }
        st.x += (st.tx - st.x) * 0.18; st.y += (st.ty - st.y) * 0.18;
        if (Math.abs(st.tx - st.x) < 0.05 && Math.abs(st.ty - st.y) < 0.05) { st.x = st.tx; st.y = st.ty; } else moving = true;
        el.style.translate = st.x || st.y ? `${st.x.toFixed(2)}px ${st.y.toFixed(2)}px` : "";
      });
      if (moving) requestAnimationFrame(step); else running = false;
    }
  }

  /* ---------- Custom cursor: a dot that follows the mouse and a ring that trails it ---------- */
  if (matchMedia("(hover: hover) and (pointer: fine)").matches) {
    const dot = document.createElement("div"), ring = document.createElement("div");
    dot.className = "cur-dot"; ring.className = "cur-ring";
    document.body.append(dot, ring);
    document.documentElement.classList.add("has-cursor");
    window.__cursorOn = true;
    const ease = still ? 1 : 0.4;   // how quickly the ring catches up with the pointer (1 = instantly)
    let mx = -100, my = -100, rx = -100, ry = -100;
    addEventListener("pointermove", e => {
      mx = e.clientX; my = e.clientY;
      dot.style.transform = `translate3d(${mx}px,${my}px,0)`;
      document.body.classList.add("cur-on");
    });
    document.documentElement.addEventListener("mouseleave", () => document.body.classList.remove("cur-on"));
    addEventListener("pointerover", e => {
      const on = !!e.target.closest("a, button, .card, #loader");
      ring.classList.toggle("hover", on); dot.classList.toggle("hover", on);
    });
    addEventListener("pointerdown", () => ring.classList.add("down"));
    addEventListener("pointerup", () => ring.classList.remove("down"));
    const follow = () => {
      rx += (mx - rx) * ease; ry += (my - ry) * ease;
      ring.style.transform = `translate3d(${rx}px,${ry}px,0)`;
      requestAnimationFrame(follow);
    };
    follow();
  }
})();
