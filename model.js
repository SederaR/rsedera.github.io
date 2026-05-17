// ╔════════════════════════════════════════════════════════════╗
// ║  MODEL.JS — Toutes les données du portfolio                ║
// ║  Modifiez uniquement ce fichier pour mettre à jour        ║
// ║  le contenu (textes, projets, stats, etc.)                ║
// ╚════════════════════════════════════════════════════════════╝

const M = {

  // ── État de l'application (ne pas modifier) ──────────────────
  st: { filter: 'all', type: 'design', statsOk: false, wipOk: false },

  // ── Tags affichés dans la section Home ───────────────────────
  tags: ['Wordpress', 'UI/UX Designer', 'Marketing Digital', 'Integrateur'],

  // ── Statistiques (section About) ─────────────────────────────
  // n = valeur, suf = suffixe, color = couleur du chiffre
  stats: [
    { n: 4,  suf: '',  color: '#fff',    label: 'ANS D\'EXPÉRIENCE'    },
    { n: 20, suf: '+', color: '#ff5500', label: 'PROJETS TERMINÉS'     },
    { n: 10, suf: '+', color: '#fff',    label: 'VICTOIRES REMPORTÉES' },
    { n: 98, suf: '%', color: '#cbff00', label: 'CLIENTS SATISFAITS'   },
  ],

  // ── Cartes philosophie (section About) ───────────────────────
  // ic = nom de l'icône (voir V.svgIcon pour la liste)
  phil: [
    { ic: 'bolt',  color: '#ff5500', title: 'Rapidité et précision',    desc: 'Nous proposons des designs de haute qualité avec des délais de réalisation rapides.' },
    { ic: 'users', color: '#555',    title: 'Centré sur l\'utilisateur', desc: 'Chaque pixel est placé en pensant à l\'utilisateur. Je crois en une conception axée sur les données qui résout de vrais problèmes.' },
    { ic: 'stack', color: '#555',    title: 'Systèmes évolutifs',        desc: 'Concevoir des systèmes qui évoluent avec votre entreprise, en assurant la cohérence sur toutes les plateformes.' },
  ],

  // ── Étapes du processus (section Blog) ───────────────────────
  // done: true = cercle vert coché, false = cercle orange numéroté
  process: [
    { n: '01', title: 'Découverte & Stratégie', desc: 'Nous commençons par comprendre vos objectifs, votre audience et vos contraintes. Cette phase d\'immersion permet de définir une feuille de route claire.', done: false },
    { n: '02', title: 'Architecture & UX',       desc: 'Création des wireframes et des flux utilisateurs. Nous structurons l\'information pour garantir une navigation fluide avant même de penser aux couleurs.', done: false },
    { n: '03', title: 'Design Visuel',            desc: 'C\'est ici que l\'interface prend vie. Application de votre identité visuelle, choix typographiques et création d\'un système de design cohérent.', done: false },
    { n: '04', title: 'Livraison & Suivi',        desc: 'Remise des maquettes prêtes pour le développement, documentation complète et accompagnement durant la phase d\'intégration.', done: true },
  ],

  // ── Filtres du portfolio ──────────────────────────────────────
  filters: [
    { l: 'Tous les projets', v: 'all'       },
    { l: 'Branding',         v: 'branding'  },
    { l: 'Web Design',       v: 'webdesign' },
    { l: 'Mobile App',       v: 'mobile'    },
  ],

  // ── Projets ───────────────────────────────────────────────────
  // cat = catégorie pour le filtre, tc/tt = couleur du tag (bg/texte)
  projects: [
    { id: 1, cat: 'mobile',    tag: 'PRODUIT',    tc: '#cbff00', tt: '#000', year: '2025', emoji: '📱', title: 'Best App',              desc: 'Complete overhaul of the UX for a leading crypto trading platform with real-time data visualization.',              featured: true  },
    { id: 2, cat: 'ecommerce', tag: 'E-COMMERCE', tc: '#222',    tt: '#999', year: '2023', emoji: '💪', title: 'MEGA FIT',              desc: 'Shopify Plus theme development with custom 3D product interactions and checkout optimization.',                    featured: false },
    { id: 3, cat: 'branding',  tag: 'BRANDING',   tc: '#222',    tt: '#999', year: '2022', emoji: '🅰️', title: "Points forts d'AVOTRA", desc: 'Visual identity system including packaging, signage, and digital assets for a rising Malagasy brand.',              featured: false },
    { id: 4, cat: 'mobile',    tag: 'MOBILE APP', tc: '#222',    tt: '#999', year: '2022', emoji: '✈️', title: 'Wanderlust Travel',      desc: 'Native iOS app design for a boutique travel agency specializing in eco-tourism adventures.',                       featured: false },
    { id: 5, cat: 'webdesign', tag: 'WEB DESIGN', tc: '#222',    tt: '#999', year: '2021', emoji: '🏛️', title: 'Architeckt Bureau',     desc: 'Portfolio website for an award-winning architectural firm in Berlin, focused on minimalism.',                      featured: false },
  ],

  // ── Stack technologique (section Portfolio) ───────────────────
  techs: [
    { i: '🎨', n: 'Figma'    },
    { i: '🌊', n: 'Webflow'  },
    { i: '⚛️', n: 'React'    },
    { i: '💨', n: 'Tailwind' },
    { i: '🔲', n: 'Framer'   },
    { i: '🌐', n: 'Three.js' },
  ],

  // ── Travaux en cours (section Portfolio) ─────────────────────
  // p = progression en pourcentage (0-100)
  wip: [
    { t: 'Design System',       d: 'Une librairie de composants accessible et dark-mode first pour applications SaaS.',                                         p: 75 },
    { t: 'App de Gestion Immo', d: 'Phase de wireframing pour une startup PropTech. Focus sur la visualisation cartographique.',                                 p: 40 },
    { t: 'Portfolio 2025',      d: 'Expérimentations WebGL et interactions micro-dosées pour la prochaine version de ce site.',                                  p: 15 },
  ],

  // ── Types de contact (formulaire) ────────────────────────────
  types: [
    { l: 'Design UI/UX',  v: 'design' },
    { l: 'Développement', v: 'dev'    },
    { l: 'Audit',         v: 'audit'  },
    { l: 'Autre',         v: 'other'  },
  ],

  // ── Infos de contact (section Contact) ───────────────────────
  // icon = nom de l'icône SVG (mail | calendar | share)
  cinfo: [
    { icon: 'mail',     label: 'Email',        val: 'andrianarijaonafitahiana@gmail.com' },
    { icon: 'calendar', label: 'Consultation', val: 'Disponibilité pour nouveaux projets : <span style="color:#cbff00">Janvier 2026</span>' },
    { icon: 'share',    label: 'Réseaux',      val: '<a href="#" style="color:#666;text-decoration:none" onmouseover="this.style.color=\'#fff\'" onmouseout="this.style.color=\'#666\'">LinkedIn</a>&ensp;<a href="#" style="color:#666;text-decoration:none" onmouseover="this.style.color=\'#fff\'" onmouseout="this.style.color=\'#666\'">Facebook</a>&ensp;<a href="#" style="color:#666;text-decoration:none" onmouseover="this.style.color=\'#fff\'" onmouseout="this.style.color=\'#666\'">Instagram</a>' },
  ],

  // ── Méthode utilitaire ────────────────────────────────────────
  filtered() {
    return this.st.filter === 'all'
      ? this.projects
      : this.projects.filter(p => p.cat === this.st.filter);
  }
};
