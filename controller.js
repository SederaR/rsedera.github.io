// ╔════════════════════════════════════════════════════════════╗
// ║  CONTROLLER.JS — Logique, événements & observers          ║
// ║  Fait le lien entre le Model et la View.                  ║
// ╚════════════════════════════════════════════════════════════╝

const C = {

  // ── Point d'entrée ────────────────────────────────────────────
  init() {
    // Rendu initial de tous les composants dynamiques
    V.renderTags();
    V.renderStats();
    V.renderPhil();
    V.renderProcess();
    V.renderFilters();
    V.renderProjects();
    V.renderTechs();
    V.renderWIP();
    V.renderTypes();
    V.renderCinfo();

    // Branchement des événements
    this.bindNav();
    this.bindMobileMenu();
    this.bindFilters();
    this.bindTypes();
    this.bindForm();
    this.bindCursor();
    this.setupObs();
  },

  // ── Navigation smooth scroll + surlignage actif ───────────────
  bindNav() {
    document.querySelectorAll('a[href^="#"]').forEach(a => {
      a.addEventListener('click', e => {
        e.preventDefault();
        const t = document.querySelector(a.getAttribute('href'));
        if (t) t.scrollIntoView({ behavior: 'smooth' });
      });
    });

    let tick = false;
    window.addEventListener('scroll', () => {
      if (tick) return;
      tick = true;
      requestAnimationFrame(() => {
        const sy = window.scrollY;
        V.setNavScrolled(sy > 60);
        let cur = 'home';
        ['home', 'about', 'blog', 'portfolio', 'contact'].forEach(id => {
          const el = document.getElementById(id);
          if (el && sy >= el.offsetTop - 160) cur = id;
        });
        V.setNavActive(cur);
        tick = false;
      });
    }, { passive: true });
  },

  // ── Menu hamburger mobile ─────────────────────────────────────
  bindMobileMenu() {
    const hamburger = document.getElementById('nav-hamburger');
    const menu      = document.getElementById('nav-mobile-menu');
    const closeBtn  = document.getElementById('nav-mobile-menu-close');

    const openMenu  = () => menu.classList.add('open');
    const closeMenu = () => menu.classList.remove('open');

    hamburger.addEventListener('click', openMenu);
    hamburger.addEventListener('keydown', e => e.key === 'Enter' && openMenu());
    closeBtn.addEventListener('click', closeMenu);

    // Fermer le menu quand on clique un lien
    menu.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => {
        closeMenu();
        // Smooth scroll depuis le menu mobile
        const target = document.querySelector(a.getAttribute('href'));
        if (target) setTimeout(() => target.scrollIntoView({ behavior: 'smooth' }), 150);
      });
    });
  },

  // ── Filtres du portfolio ──────────────────────────────────────
  bindFilters() {
    document.getElementById('filter-row').addEventListener('click', e => {
      const b = e.target.closest('.fpill');
      if (!b) return;
      M.st.filter = b.dataset.f;
      V.renderFilters();
      V.renderProjects();
    });
  },

  // ── Sélection du type de contact ─────────────────────────────
  bindTypes() {
    document.getElementById('type-pills').addEventListener('click', e => {
      const b = e.target.closest('.type-pill');
      if (!b) return;
      M.st.type = b.dataset.t;
      V.renderTypes();
    });
  },

  // ── Soumission du formulaire de contact ──────────────────────
  bindForm() {
    document.getElementById('send-btn').addEventListener('click', () => {
      const n = document.getElementById('f-name').value.trim();
      const e = document.getElementById('f-email').value.trim();
      const m = document.getElementById('f-msg').value.trim();
      if (!n || !e || !m) { V.shakeBtn(); return; }

      const btn = document.getElementById('send-btn');
      btn.textContent = 'Envoi en cours...';
      btn.disabled = true;

      // Simulation d'envoi (remplacer par un vrai appel API si besoin)
      setTimeout(() => {
        btn.textContent = 'Envoyer le message ✈';
        btn.disabled = false;
        V.showOk();
        ['f-name', 'f-email', 'f-msg'].forEach(id => document.getElementById(id).value = '');
      }, 1500);
    });
  },

  // ── Effet cursor glow ────────────────────────────────────────
  bindCursor() {
    const g = document.getElementById('glow');
    document.addEventListener('mousemove', e => {
      g.style.left = e.clientX + 'px';
      g.style.top  = e.clientY + 'px';
    }, { passive: true });
  },

  // ── Observers : animations au scroll ────────────────────────
  setupObs() {
    // Révéler les éléments [data-v] au scroll
    this.observeAll(document.querySelectorAll('[data-v]'));

    // Compteur de statistiques
    const sEl = document.querySelector('.stat-n');
    if (sEl) new IntersectionObserver(en => {
      if (en[0].isIntersecting && !M.st.statsOk) {
        M.st.statsOk = true;
        V.animateCounters();
      }
    }, { threshold: .5 }).observe(sEl.parentElement.parentElement);

    // Barres de progression WIP
    const wEl = document.getElementById('wip-grid');
    if (wEl) new IntersectionObserver(en => {
      if (en[0].isIntersecting && !M.st.wipOk) {
        M.st.wipOk = true;
        V.animateBars();
      }
    }, { threshold: .35 }).observe(wEl);
  },

  // ── Utilitaire : observe une liste d'éléments ─────────────────
  observeAll(els) {
    const io = new IntersectionObserver(en => {
      en.forEach(e => { if (e.isIntersecting) e.target.classList.add('on'); });
    }, { threshold: .12, rootMargin: '0px 0px -36px 0px' });
    els.forEach(e => io.observe(e));
  }
};

// Démarrage quand le DOM est prêt
document.addEventListener('DOMContentLoaded', () => C.init());
