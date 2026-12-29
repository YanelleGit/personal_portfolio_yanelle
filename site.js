    /* =====================================================================
       ✏️  EDIT HERE — everything you usually change is in this one block.
       Save, upload to GitHub, done. (Keep the quotes and commas.)
       ===================================================================== */
    const SITE = {
      // Your name (changes the header, intro, chat window and messages)
      firstName: 'Mianelle',
      fullName:  'Mianelle Tan',

      // Your links. Leave one as '' to hide it (add your Upwork link when ready).
      links: {
        behance:  'https://www.behance.net/miatan88',
        linkedin: 'https://www.linkedin.com/in/mianelle-tan-6b0a4a145/',
        upwork:   '',
        email:    'Tmianelle@gmail.com'
      },

      // Chat form -> your email. Get a free key at https://web3forms.com (enter Tmianelle@gmail.com),
      // then paste the key it emails you between the quotes.
      formKey: '09c99d66-a7d1-4c3f-bd33-a021d8271cd5',

      // Optional: your own 3D avatar picture for the chat, e.g. 'img/avatar.webp' (square, ~200 px). Leave '' to use the built-in one.
      avatarImage: '',

      // Projects shown in the hero ring, in this order (use the project ids from the PROJECTS list).
      heroProjects: ['laura-hockey', 'studio-architect', 'regency-books', 'yanelle-cosmetics', 'apexx-wealth', 'lancaster', 'tdmp', 'theracare', 'numa-psychiatry', 'interflex', 'realtor'],

      // Projects in the sliding rows of the phone hero: two rows above the headline, two below. Use at least 4 per row.
      heroMobileRows: [
        ['laura-hockey', 'yanelle-cosmetics', 'studio-architect', 'regency-books', 'tdmp'],
        ['construction-inc', 'golden-fire', 'theracare', 'lancaster'],
        ['numa-psychiatry', 'interflex', 'dog-academy', 'apexx-wealth', 'jollibee'],
        ['realtor', 'drinkup', 'radwrx', 'the-martin']
      ],

      // Hero media. Use a link, or a file you uploaded to your repo, e.g. 'img/hero.webp'
      heroImage:  'img/laura-hockey.webp',
      heroVideo:  'video/responsive-showcase.mp4',  // keep under ~10 MB
      videoPoster:'video/responsive-showcase-poster.webp',

      // Project images: upload img/<project id>.webp to your repo (id = the id in the PROJECTS list below,
      // e.g. img/waterside-dental.webp). If a file is missing, the old image link is used instead.
      projectImageFolder: 'img/',
      projectImageType:   '.webp'
    };
    (function applySite() {
      const q = (id) => document.getElementById(id);
      const hi = q('siteHeroImg'); if (hi && SITE.heroImage) hi.src = SITE.heroImage;
      const v = q('siteHeroVideo');
      if (v) {
        if (SITE.videoPoster) v.poster = SITE.videoPoster;
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { v.autoplay = false; v.controls = true; if (SITE.heroVideo) v.src = SITE.heroVideo; }
        else if (SITE.heroVideo) { v.src = SITE.heroVideo; v.load(); const p = v.play(); if (p) p.catch(() => {}); }
      }
      const L = SITE.links || {};
      const defs = [['Behance','Bē',L.behance],['LinkedIn','in',L.linkedin],['Upwork','Up',L.upwork],['Email','✉',L.email ? 'mailto:' + L.email : '']];
      const foot = q('siteLinks'), dock = q('dockLinks');
      defs.forEach(([name, short, href]) => {
        if (!href) return;
        const ext = href.indexOf('mailto:') !== 0;
        if (foot) {
          const a = document.createElement('a');
          a.href = href; a.textContent = name;
          a.className = 'venom-btn px-6 py-3 rounded-full text-[11px] font-bold tracking-[0.12em] uppercase';
          if (ext) { a.target = '_blank'; a.rel = 'noopener noreferrer'; }
          foot.appendChild(a);
        }
        if (dock) {
          const a = document.createElement('a');
          a.href = href; a.textContent = short; a.title = name; a.setAttribute('aria-label', short + ' ' + name);
          a.className = 'px-2 py-1 rounded-full text-[11px] font-semibold text-slate-400 hover:text-white hover:bg-white/10 transition-colors';
          if (ext) { a.target = '_blank'; a.rel = 'noopener noreferrer'; }
          dock.appendChild(a);
        }
      });
      const avSvg = q('imsgAvatarSvg');
      if (avSvg && SITE.avatarImage) {
        const im = document.createElement('img');
        im.src = SITE.avatarImage; im.alt = SITE.firstName; im.className = 'w-full h-full object-cover';
        im.onerror = () => { im.replaceWith(avSvg); };
        avSvg.replaceWith(im);
      }
      document.querySelectorAll('[data-name]').forEach((el) => {
        const k = el.dataset.name;
        el.textContent = k === 'full' ? SITE.fullName : k === 'firstUpper' ? SITE.firstName.toUpperCase() : SITE.firstName;
      });
    })();
  
