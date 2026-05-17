// ╔════════════════════════════════════════════════════════════╗
// ║  VIEW.JS — Rendu HTML dynamique                           ║
// ║  Responsable de l'affichage. Ne contient pas de données.  ║
// ╚════════════════════════════════════════════════════════════╝

const V = {

  // ── Icônes SVG inline ────────────────────────────────────────
  svgIcon(name, color = '#666') {
    const p = {
      bolt:     `<polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>`,
      users:    `<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>`,
      stack:    `<rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/>`,
      mail:     `<path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/>`,
      calendar: `<rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/>`,
      share:    `<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/>`,
    };
    return `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="${color}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${p[name] || ''}</svg>`;
  },

  // ── Section Home : tag pills ──────────────────────────────────
  renderTags() {
    const el = document.getElementById('home-tags');
    if (!el) return;
    el.innerHTML = M.tags.map(t => `<span class="tag-pill">${t}</span>`).join('');
  },

  // ── Section About : statistiques ─────────────────────────────
  renderStats() {
    const el = document.getElementById('stats-row');
    if (!el) return;
    el.innerHTML = M.stats.map((s, i) => `
      <div data-v="up" style="transition-delay:${i * .1}s">
        <div class="stat-n" style="color:${s.color}" data-t="${s.n}" data-s="${s.suf}">0</div>
        <p style="font-size:11px;font-weight:600;text-transform:uppercase;letter-spacing:.1em;color:#555;margin-top:10px">${s.label}</p>
      </div>`).join('');
    C.observeAll(el.querySelectorAll('[data-v]'));
  },

  // ── Section About : cartes philosophie ───────────────────────
  renderPhil() {
    const el = document.getElementById('phil-cards');
    if (!el) return;
    el.innerHTML = M.phil.map(c => `
      <div class="phil-card">
        <div style="margin-bottom:26px">${this.svgIcon(c.ic, c.color)}</div>
        <h3 style="font-weight:700;font-size:17px;margin-bottom:12px">${c.title}</h3>
        <p style="color:#666;font-size:13.5px;line-height:1.8">${c.desc}</p>
      </div>`).join('');
  },

  // ── Section Blog : étapes du processus ───────────────────────
  renderProcess() {
    const el = document.getElementById('process-list');
    if (!el) return;
    el.innerHTML = M.process.map((s, i) => `
      <div class="proc-step" data-v="up" style="transition-delay:${i * .12}s">
        <div class="proc-circle ${s.done ? 'done' : 'pend'}">${s.done ? '✓' : s.n}</div>
        <div style="padding-top:5px">
          <h4 style="font-size:18px;font-weight:700;margin-bottom:10px">${s.title}</h4>
          <p style="color:#666;font-size:14px;line-height:1.85">${s.desc}</p>
        </div>
      </div>`).join('');
    C.observeAll(el.querySelectorAll('[data-v]'));
  },

  // ── Section Portfolio : filtres ───────────────────────────────
  renderFilters() {
    const el = document.getElementById('filter-row');
    if (!el) return;
    el.innerHTML = M.filters.map(f =>
      `<button class="fpill${f.v === M.st.filter ? ' act' : ''}" data-f="${f.v}">${f.l}</button>`
    ).join('');
  },

  // ── Section Portfolio : grille de projets ─────────────────────
  renderProjects() {
    const g = document.getElementById('proj-grid');
    if (!g) return;
    const list = M.filtered();
    if (!list.length) {
      g.innerHTML = '<p style="color:#444;padding:40px 0;text-align:center">Aucun projet dans cette catégorie.</p>';
      return;
    }
    const [feat, ...rest] = list;
    let html = `
      <div class="proj-card fade-in" style="display:flex;margin-bottom:14px">
        <div class="proj-img" style="width:260px;flex-shrink:0;height:210px">${feat.emoji}</div>
        <div style="padding:28px;flex:1">
          <div style="display:flex;align-items:center;gap:10px;margin-bottom:14px">
            <span style="padding:4px 13px;border-radius:99px;font-size:11px;font-weight:700;background:${feat.tc};color:${feat.tt}">${feat.tag}</span>
            <span style="color:#555;font-size:13px">${feat.year}</span>
          </div>
          <h3 style="font-size:22px;font-weight:800;margin-bottom:12px">${feat.title}</h3>
          <p style="color:#666;font-size:13.5px;line-height:1.8;margin-bottom:18px">${feat.desc}</p>
          <a href="#" style="color:#cbff00;font-size:13px;font-weight:700;text-decoration:none">View Case Study →</a>
        </div>
      </div>`;
    if (rest.length) {
      html += `<div style="display:grid;grid-template-columns:1fr 1fr;gap:14px">` +
        rest.map((p, i) => `
          <div class="proj-card fade-in" style="animation-delay:${i * .07}s">
            <div class="proj-img" style="height:150px">${p.emoji}</div>
            <div style="padding:20px">
              <div style="display:flex;align-items:center;gap:8px;margin-bottom:10px">
                <span style="padding:3px 10px;border-radius:99px;font-size:10px;font-weight:700;background:#1e1e1e;color:#888;border:1px solid #2a2a2a">${p.tag}</span>
                <span style="color:#555;font-size:12px">${p.year}</span>
              </div>
              <h3 style="font-size:15.5px;font-weight:700;margin-bottom:8px">${p.title}</h3>
              <p style="color:#666;font-size:12.5px;line-height:1.75;margin-bottom:12px">${p.desc}</p>
              <a href="#" style="color:#cbff00;font-size:12px;font-weight:700;text-decoration:none">View Case Study →</a>
            </div>
          </div>`).join('') + `</div>`;
    }
    g.innerHTML = html;
  },

  // ── Section Portfolio : stack tech ───────────────────────────
  renderTechs() {
    const el = document.getElementById('tech-grid');
    if (!el) return;
    el.innerHTML = M.techs.map(t => `
      <div class="tech-item">
        <div style="font-size:22px;margin-bottom:6px">${t.i}</div>
        <p style="font-size:12px;color:#666">${t.n}</p>
      </div>`).join('');
  },

  // ── Section Portfolio : travaux en cours ─────────────────────
  renderWIP() {
    const el = document.getElementById('wip-grid');
    if (!el) return;
    el.innerHTML = M.wip.map(w => `
      <div class="wip-card">
        <h4 style="font-weight:700;font-size:14px;margin-bottom:8px">${w.t}</h4>
        <p style="color:#555;font-size:12.5px;line-height:1.75;margin-bottom:18px">${w.d}</p>
        <div class="wip-track"><div class="wip-fill" data-p="${w.p}"></div></div>
        <p style="text-align:right;font-size:11px;color:#555;margin-top:6px">${w.p}%</p>
      </div>`).join('');
  },

  // ── Section Contact : type de projet ─────────────────────────
  renderTypes() {
    const el = document.getElementById('type-pills');
    if (!el) return;
    el.innerHTML = M.types.map(t =>
      `<button class="type-pill${t.v === M.st.type ? ' act' : ''}" data-t="${t.v}">${t.l}</button>`
    ).join('');
  },

  // ── Section Contact : infos ───────────────────────────────────
  renderCinfo() {
    const el = document.getElementById('cinfo');
    if (!el) return;
    el.innerHTML = M.cinfo.map(c => `
      <div style="display:flex;gap:16px;align-items:flex-start">
        <div class="info-icon">${this.svgIcon(c.icon, '#cbff00')}</div>
        <div>
          <p style="font-weight:600;font-size:14px;margin-bottom:5px">${c.label}</p>
          <p style="color:#666;font-size:13.5px;line-height:1.65">${c.val}</p>
        </div>
      </div>`).join('');
  },

  // ── Animations ───────────────────────────────────────────────
  animateCounters() {
    document.querySelectorAll('.stat-n').forEach(el => {
      const t = +el.dataset.t, s = el.dataset.s || '';
      let v = 0;
      const step = t / 60;
      const tm = setInterval(() => {
        v = Math.min(v + step, t);
        el.textContent = Math.floor(v) + (v >= t ? s : '');
        if (v >= t) clearInterval(tm);
      }, 18);
    });
  },

  animateBars() {
    document.querySelectorAll('.wip-fill').forEach(b => {
      requestAnimationFrame(() => b.style.width = b.dataset.p + '%');
    });
  },

  // ── Helpers d'état nav ────────────────────────────────────────
  setNavScrolled(s) { document.getElementById('nav').classList.toggle('scrolled', s); },
  setNavActive(id)  { document.querySelectorAll('.nl').forEach(l => l.classList.toggle('act', l.dataset.s === id)); },

  // ── Feedback formulaire ───────────────────────────────────────
  showOk() {
    const m = document.getElementById('ok-msg');
    m.style.display = 'block';
    setTimeout(() => m.style.display = 'none', 4000);
  },
  shakeBtn() {
    const b = document.getElementById('send-btn');
    b.style.animation = 'shake .35s ease';
    setTimeout(() => b.style.animation = '', 350);
  },
};
