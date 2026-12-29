    /* If a project picture fails to load, show its backup once */
    document.addEventListener('error', (e) => {
      const img = e.target;
      if (img.tagName !== 'IMG' || !img.dataset.fallback) return;
      const backup = img.dataset.fallback;
      delete img.dataset.fallback;
      if (backup !== 'undefined') img.src = backup;
    }, true);

    /* 1. VERIFIED CLIENT PROJECTS */
    const PROJECTS = [
      { id: 'rechip', title: 'Rechip', shortTitle: 'Rechip', category: 'Corporate & IT', filterGroup: 'Corporate & Finance', stack: 'Web Design', url: '', image: 'img/rechip.webp', desc: 'Clean green IT-integration site for finance teams, with service packages, pricing and a clear consultation call-to-action.' },
      { id: 'dog-academy', title: 'Dog Academy', shortTitle: 'Dog Academy', category: 'Pets & Services', filterGroup: 'Hospitality & Local', stack: 'Web Design', url: '', image: 'img/dog-academy.webp', desc: 'Friendly dog-training site with a playful orange and green brand, trainer profiles and an assessment booking button.' },
      { id: 'construction-inc', title: 'Construction Inc.', shortTitle: 'Construction Inc.', category: 'Construction', filterGroup: 'Trades & Auto', stack: 'Web Design', url: '', image: 'img/construction-inc.webp', desc: 'Bold yellow and charcoal site for a construction firm, with service highlights, project stats and a project gallery.' },
      { id: 'radwrx', title: 'RADwrx Technology', shortTitle: 'RADwrx', category: 'Corporate & Industrial', filterGroup: 'Corporate & Finance', stack: 'Web Design', url: '', image: 'img/radwrx.webp', desc: 'Dark, technical site for a radiation shielding and power quality company, with a strong hero and a get-a-quote path.' },
      { id: 'jollibee', title: 'Jollibee Ordering (Concept)', shortTitle: 'Jollibee Concept', category: 'Food & Restaurant', filterGroup: 'E-commerce & Retail', stack: 'Web Design', url: '', image: 'img/jollibee.webp', desc: 'Concept redesign of a fast-food ordering experience, with a featured menu, category filters and a step-by-step cart.' },
      { id: 'miltons-bakers', title: 'Milton\'s Bakers', shortTitle: 'Milton\'s Bakers', category: 'Food & Retail', filterGroup: 'E-commerce & Retail', stack: 'Web Design', url: '', image: 'img/miltons-bakers.webp', desc: 'Bright bakery storefront with a bold hero, best-seller product grid and simple online ordering.' },
      { id: 'william-mitchell-paint', title: 'William Mitchell Paint', shortTitle: 'W. Mitchell Paint', category: 'Painting Services', filterGroup: 'Trades & Auto', stack: 'Web Design', url: '', image: 'img/william-mitchell-paint.webp', desc: 'Dark, elegant landing page for a painting and pressure washing service, built around a moody interior hero.' },
      { id: 'golden-fire', title: 'Golden Fire', shortTitle: 'Golden Fire', category: 'Retail', filterGroup: 'E-commerce & Retail', stack: 'Web Design', url: '', image: 'img/golden-fire.webp', desc: 'Concept site for a firearms retailer and training range, with featured products, categories and a registration path.' },
      { id: 'urban-commercial', title: 'Urban Commercial Property Group', shortTitle: 'Urban Commercial', category: 'Real Estate', filterGroup: 'Corporate & Finance', stack: 'Web Design', url: '', image: 'img/urban-commercial.webp', desc: 'Property management site with a skyline hero, available listings, sold properties and an agent team section.' },
      { id: 'be-hospitality', title: 'BE Hospitality', shortTitle: 'BE Hospitality', category: 'Hospitality & Local', filterGroup: 'Hospitality & Local', stack: 'Web Design', url: '', image: 'img/be-hospitality.webp', desc: 'Private chef and hospitality site with an elegant brown palette, service highlights and a specialties menu.' },
      { id: 'the-martin', title: 'The Martin Event Space', shortTitle: 'The Martin', category: 'Events & Weddings', filterGroup: 'Hospitality & Local', stack: 'Web Design', url: '', image: 'img/the-martin.webp', desc: 'Warm, romantic site for a wedding and event venue, with packages, a gallery and tour scheduling.' },
      { id: 'drinkup', title: 'DrinkUP', shortTitle: 'DrinkUP', category: 'Events & Bars', filterGroup: 'Hospitality & Local', stack: 'Web Design', url: '', image: 'img/drinkup.webp', desc: 'Playful mobile bar hire site with a bright palette, a featured cocktail menu, reviews and event booking.' },
      { id: 'laura-hockey', title: 'Laura Hockey', shortTitle: 'Laura Hockey', category: 'Lifestyle & Wellness', filterGroup: 'Lifestyle & Wellness', stack: 'Web Design', url: 'https://laurahockey.com/', image: 'img/laura-hockey.webp', desc: 'Personal brand site for a health and wellness speaker and coach, with a bold type-led hero and a clear contact path.', orbitRing: 0.3, orbitSpeed: 0.23, angle: 0.4, featuredOrbit: true },
      { id: 'studio-architect', title: 'Yanelle Studio Architecture (Concept)', shortTitle: 'Studio Architecture', category: 'Architecture', filterGroup: 'Corporate & Finance', stack: 'Web Design', url: 'https://yanellegit.github.io/studio-architect/', image: 'img/studio-architect.webp', desc: 'Architecture studio concept that walks visitors through a house, with a drag-to-reveal sketch-to-photo hero and a time-of-day sunlight guide.', orbitRing: 0.78, orbitSpeed: 0.11, angle: 0.1, featuredOrbit: true },
      { id: 'regency-books', title: 'Bridgerton Concept Bookshop', shortTitle: 'Bridgerton Bookshop', category: 'Books & Publishing', filterGroup: 'E-commerce & Retail', stack: 'Web Design', url: 'https://yanellegit.github.io/gentle-readers/', image: 'img/regency-books.webp', desc: 'Bridgerton-inspired concept bookshop with gilded frames, trailing wisteria, a shoppable five-book collection and parchment-style reader notes.', orbitRing: 0.82, orbitSpeed: 0.1, angle: 1.6, featuredOrbit: true },
      { id: 'yanelle-cosmetics', title: 'Yanelle Cosmetics (Concept)', shortTitle: 'Yanelle Cosmetics', category: 'Beauty & Skincare', filterGroup: 'E-commerce & Retail', stack: 'Web Design', url: 'https://yanellegit.github.io/yanelle-cosmetics/', image: 'img/yanelle-cosmetics.webp', desc: 'Skincare guide and shop concept: slide the light from morning to night, pick a skin type and follow four clear steps. Also designed as a guide-only phone app.', orbitRing: 0.7, orbitSpeed: 0.12, angle: 2.3, featuredOrbit: true },
      { id: 'lancaster', title: 'Lancaster Coffee and Pastry Shop', shortTitle: 'Lancaster', category: 'Hospitality & Local', filterGroup: 'Hospitality & Local', stack: 'Web Design', url: '', image: 'img/lancaster.webp', desc: 'Menu-led site for a coffee and pastry shop, with product cards, pricing and customer testimonials.', orbitRing: 0.38, orbitSpeed: 0.2, angle: 2.4, featuredOrbit: true },
      { id: 'theracare', title: 'TheraCare', shortTitle: 'TheraCare', category: 'Mental Health', filterGroup: 'Dental & Healthcare', stack: 'Web Design', url: 'https://yanellegit.github.io/theracare/', image: 'img/theracare.webp', desc: 'Illustrated therapy practice concept: a mountain splits open to start the journey, then hills, therapists and hand-drawn scenes move as you scroll.', orbitRing: 0.9, orbitSpeed: 0.09, angle: 0.9, featuredOrbit: true },
      { id: 'numa-psychiatry', title: 'Numa Psychiatry and Psychedelic Medicine', shortTitle: 'Numa Psychiatry', category: 'Mental Health', filterGroup: 'Dental & Healthcare', stack: 'Web Design', url: 'https://numapsych.com/', image: 'img/numa-psychiatry.webp', desc: 'Calm, trust-focused site for a psychiatry practice, with clear text and call actions on every screen.', orbitRing: 0.54, orbitSpeed: 0.15, angle: 3.9, featuredOrbit: true },
      { id: 'interflex', title: 'InterFlex', shortTitle: 'InterFlex', category: 'Interior Design', filterGroup: 'Lifestyle & Retail', stack: 'Web Design', url: 'https://yanellegit.github.io/architecture/', image: 'img/interflex.webp', desc: 'Architecture and interior studio site with a dark, elegant look, gold accents and four clear service areas.', orbitRing: 0.66, orbitSpeed: 0.13, angle: 3.1, featuredOrbit: true },
      { id: 'realtor', title: 'Realtor Website', shortTitle: 'Realtor', category: 'Real Estate', filterGroup: 'Hospitality & Local', stack: 'Web Design', url: '', image: 'img/realtor.webp', desc: 'Real estate agent site with a property search hero, featured listings and a personal about section.', orbitRing: 0.62, orbitSpeed: 0.14, angle: 5.9, featuredOrbit: true },
      { id: 'roseville-center', title: 'Roseville Center', shortTitle: 'Roseville Center', category: 'Mental Health', filterGroup: 'Dental & Healthcare', stack: 'Web Design', url: 'https://rosevillecenter.org/', image: 'img/roseville-center.webp', desc: 'Interventional psychiatry clinic site with a calm green palette, treatment pages and private-care messaging.' },
      { id: 'wilshire-institute', title: 'Wilshire Institute for Interventional Psychiatry', shortTitle: 'Wilshire Institute', category: 'Mental Health', filterGroup: 'Dental & Healthcare', stack: 'Web Design', url: 'https://wilshireinstitute.com/', image: 'img/wilshire-institute.webp', desc: 'Treatment-focused clinic site with a warm hero image, conditions navigation and text or call actions.' },
      { id: 'tooth-patrol', title: 'Tooth Patrol Pediatric Dentistry', shortTitle: 'Tooth Patrol', category: 'Dental & Healthcare', filterGroup: 'Dental & Healthcare', stack: 'Web Design', url: 'https://www.toothpatrolpd.com/', image: 'img/tooth-patrol.webp', desc: 'Playful, kid-friendly dental site with a colorful brand, two office locations and easy contact.' },
      { id: 'sunnyside-als-barn', title: 'Sunnyside Al\'s Barn', shortTitle: 'Sunnyside', category: 'E-commerce & Retail', filterGroup: 'E-commerce & Retail', stack: 'Web Design', url: 'https://yanellegit.github.io/sunnysidexalsbarn/', image: 'img/sunnyside-als-barn.webp', desc: 'Toy swap and donation marketplace concept with a playful sky-blue brand and a clear step-by-step explainer.' },
      { id: 'intellicomms', title: 'Intellicomms', shortTitle: 'Intellicomms', category: 'Corporate & IT', filterGroup: 'Corporate & Finance', stack: 'Web Design', url: '', image: 'img/intellicomms.webp', desc: 'Dark, modern IT services site with service cards, partner logos and a clear call to get IT support.' },
      { id: 'audiocare', title: 'AudioCare (Concept)', shortTitle: 'AudioCare', category: 'Dental & Healthcare', filterGroup: 'Dental & Healthcare', stack: 'Web Design', url: '', image: 'img/audiocare.webp', desc: 'Audiology clinic concept with a bold hero, service cards and an FAQ section.' },
      { id: 'dentalcare', title: 'DentalCare (Concept)', shortTitle: 'DentalCare', category: 'Dental & Healthcare', filterGroup: 'Dental & Healthcare', stack: 'Web Design', url: '', image: 'img/dentalcare.webp', desc: 'Bright dental clinic concept with treatments, team profiles and a virtual clinic tour.' },
      { id: 'stratus-it-sa', title: 'Stratus IT (SA)', shortTitle: 'Stratus IT (SA)', category: 'Corporate & IT', filterGroup: 'Corporate & Finance', stack: 'WordPress · Elementor', url: 'https://www.stratusit.co.za/', image: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=900&q=80', desc: 'Managed IT services website focused on clarity, enterprise trust, and streamlined inquiry capture.' },
      { id: 'vhalemba-mining', title: 'Vhalemba Mining', shortTitle: 'Vhalemba', category: 'Corporate & Industrial', filterGroup: 'Corporate & Finance', stack: 'WordPress · Corporate Web', url: 'https://www.vhalemba.com/', image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=900&q=80', desc: 'Industrial mining group website highlighting operations, safety standards, and stakeholder updates.' },
      { id: 'moepathutsi-consulting', title: 'Moepathutsi (Consulting)', shortTitle: 'Moepathutsi', category: 'Corporate & Finance', filterGroup: 'Corporate & Finance', stack: 'WordPress · Elementor', url: 'https://moepathutsiconsulting.co.za/', image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=900&q=80', desc: 'Advisory and consulting firm website structured for executive readability and direct contact.' },
      { id: 'ngm-advisory', title: 'NGM Advisory Group', shortTitle: 'NGM Advisory', category: 'Corporate & Finance', filterGroup: 'Corporate & Finance', stack: 'WordPress · Elementor', url: 'https://www.ngmadvisoryfirm.com/', image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=900&q=80', desc: 'Modern advisory firm presence presenting core services, leadership, and consultation booking.' },
      { id: 'apexx-wealth', title: 'Apexx Wealth', shortTitle: 'Apexx Wealth', category: 'Corporate & Finance', filterGroup: 'Corporate & Finance', stack: 'WordPress · Elementor · CRM', url: 'https://apexxwealth.co.za/', image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=900&q=80', desc: 'Financial advisory platform designed for authority, structured service tiers, and automated client onboarding inquiries.', orbitRing: 0.46, orbitSpeed: 0.17, angle: 5.2, featuredOrbit: true },
      { id: 'unpolished-sa', title: 'Unpolished (SA)', shortTitle: 'Unpolished', category: 'Lifestyle & Retail', filterGroup: 'E-commerce & Retail', stack: 'Wix · Brand Refresh', url: 'https://www.unpolished.co.za/', image: 'https://images.unsplash.com/photo-1558655146-9f40138edfeb?auto=format&fit=crop&w=900&q=80', desc: 'Editorial lifestyle brand experience balancing minimal aesthetics with bold product storytelling.' },
      { id: 'metsop', title: 'MetSoP', shortTitle: 'MetSoP', category: 'Education & Corporate', filterGroup: 'Corporate & Finance', stack: 'WordPress · Elementor', url: 'https://www.metsop.com/', image: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=900&q=80', desc: 'Training and corporate education site structured for fast program discovery and enrollment.' },
      { id: 'tdmp', title: 'The Dental Management Partners (TDMP)', shortTitle: 'TDMP', category: 'Dental & Healthcare', filterGroup: 'Dental & Healthcare', stack: 'WordPress · Corporate Web', url: 'https://tdmpartnership.com/', image: 'https://images.unsplash.com/photo-1551076805-e1869033e561?auto=format&fit=crop&w=900&q=80', desc: 'Dental management group platform built for authority and multi-practice partnership inquiries.', orbitRing: 0.74, orbitSpeed: 0.12, angle: 4.4, featuredOrbit: true },
      { id: 'rose-guesthouse', title: 'Rose Guesthouse (Klerksdorp)', shortTitle: 'Rose Guesthouse', category: 'Hospitality & Local', filterGroup: 'Hospitality & Local', stack: 'WordPress · Hospitality', url: 'https://www.roseguesthouseklerksdorp.co.za/', image: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=900&q=80', desc: 'Guesthouse site with a price-led hero, WhatsApp and call buttons, room details, a local guide and a quick availability form.' },
    ];
    // Use your own image per project (see SITE above); fall back to the original link if the file is missing.
    PROJECTS.forEach(p => { p.fallback = p.image; p.image = SITE.projectImageFolder + p.id + SITE.projectImageType; });

    const ORBIT_PROJECTS = PROJECTS.filter((p) => p.featuredOrbit);
    const HERO_CARDS = SITE.heroProjects.map((id) => PROJECTS.find((p) => p.id === id)).filter(Boolean);

    /* 2. WORK EXPERIENCE DATA — Dark Obsidian Accordion Cards */
    const EXPERIENCE = [
      {
        num: '01',
        org: 'LAUNCHDIGITAL',
        role: 'Web Designer & Developer',
        metaLeft: 'Agency Collaboration',
        metaRight: 'WordPress · SEO · UI',
        bg: '#0d1117',
        stripes: true,
        desc: 'Designed and customized website layouts, translated brand identities into digital experiences, and worked on SEO, performance improvements, and responsive website builds.',
        bullets: [
          'Custom WordPress & Elementor layouts',
          'Brand identity to web translation',
          'On-page SEO & speed optimization',
          'Mobile-first responsive builds',
        ],
      },
      {
        num: '02',
        org: 'WRITEWAY DIGITAL',
        role: 'Web Developer',
        metaLeft: 'Agency Development',
        metaRight: 'Migrations · Fixes',
        bg: '#11161f',
        stripes: false,
        desc: 'Worked on custom website layouts, site migrations, development adjustments, and troubleshooting to bring incomplete website projects closer to completion.',
        bullets: [
          'Careful website migrations',
          'Custom layout & CSS adjustments',
          'Bug fixing & troubleshooting',
          'Launch-ready QA & polish',
        ],
      },
      {
        num: '03',
        org: 'SERENITY',
        role: 'Web Designer & Developer',
        metaLeft: 'Healthcare & Wellness',
        metaRight: 'Usability · SEO',
        bg: '#151b26',
        stripes: false,
        desc: 'Designed and developed websites for mental health and healthcare businesses, with a focus on responsive design, usability, SEO, and ongoing website support.',
        bullets: [
          'Accessible healthcare & therapy UI',
          'Patient-first booking pathways',
          'Ongoing updates & SEO care',
          'Calm, trustworthy visual hierarchy',
        ],
      },
      {
        num: '04',
        org: 'FAB WEB DESIGNS',
        role: 'Web & Graphic Designer',
        metaLeft: 'Creative Studio',
        metaRight: 'Figma · Graphics',
        bg: '#0a0e14',
        stripes: false,
        desc: 'Translated Figma designs into functional websites, created website graphics, and collaborated with writers, SEO specialists, and development teams.',
        bullets: [
          'Pixel-accurate Figma to web builds',
          'Custom web & social graphic assets',
          'Cross-team SEO & dev collaboration',
          'Fast iterative feedback cycles',
        ],
      },
    ];

    /* 3. INTERACTIVE PARTICLE CUBES (Chapter 03) */
    const CUBES = [
      {
        id: 'leadflow-auto',
        title: 'LeadFlow Auto',
        status: 'Now Offering',
        desc: 'Automated lead-capture, smart forms & appointment-setting pipeline that helps visitors get in touch and book a call.',
        serviceValue: 'LeadFlow Auto',
        nx: 0.56,
        ny: 0.44,
      },
      {
        id: 'ai-web-builds',
        title: 'AI Web Builds',
        status: 'Live',
        desc: 'WordPress, Wix & custom front-end sites built with speed, mobile clarity & SEO in mind.',
        serviceValue: 'AI Web Builds',
        nx: 0.72,
        ny: 0.56,
      },
      {
        id: 'creative-workflow',
        title: 'Creative Workflow',
        status: 'Live Demos',
        desc: 'Interactive 3D / GitHub Pages demos & creative web experiments showcasing zero-lag motion.',
        serviceValue: 'Creative Workflow',
        nx: 0.86,
        ny: 0.46,
      },
    ];

    const DESKTOP_SLOTS = [
      { top: '12%', left: '19%', w: '14%', ratio: '16/10', depth: 0.35, opacity: 0.45, z: 2 },
      { top: '4%',  left: '40%', w: '16%', ratio: '16/10', depth: 0.68, opacity: 0.90, z: 5 },
      { top: '10%', left: '62%', w: '15%', ratio: '16/10', depth: 0.50, opacity: 0.65, z: 3 },
      { top: '24%', left: '79%', w: '16.5%', ratio: '16/10', depth: 0.85, opacity: 0.96, z: 6 },
      { top: '44%', left: '84%', w: '16%', ratio: '16/10', depth: 0.92, opacity: 0.98, z: 7 },
      { top: '63%', left: '78%', w: '17%', ratio: '16/10', depth: 0.80, opacity: 0.95, z: 6 },
      { top: '76%', left: '62%', w: '17%', ratio: '16/10', depth: 0.56, opacity: 0.78, z: 4 },
      { top: '80%', left: '41%', w: '18%', ratio: '16/10', depth: 0.94, opacity: 1.00, z: 8 },
      { top: '73%', left: '20%', w: '17%', ratio: '16/10', depth: 0.44, opacity: 0.58, z: 3 },
      { top: '60%', left: '5%',  w: '17.5%', ratio: '16/10', depth: 0.86, opacity: 0.96, z: 6 },
      { top: '42%', left: '0.5%',w: '17%', ratio: '16/10', depth: 0.76, opacity: 0.92, z: 5 },
      { top: '23%', left: '4%',  w: '16%', ratio: '16/10', depth: 0.66, opacity: 0.88, z: 4 },
      { top: '5%',  left: '81%', w: '12.5%', ratio: '16/10', depth: 0.25, opacity: 0.30, z: 1 },
      { top: '4%',  left: '2%',  w: '12%', ratio: '16/10', depth: 0.22, opacity: 0.28, z: 1 },
    ];

    /* =====================================================================
       POPULATE DARK MONOCHROME STICKER MARQUEE BANNERS
       ===================================================================== */
    const STICKER_PEACE = `<svg class="w-10 h-10 sm:w-12 sm:h-12 sticker-svg" viewBox="0 0 64 64" fill="none"><circle cx="32" cy="32" r="24" fill="#151b26" stroke="rgba(165,180,252,0.35)" stroke-width="2"/><path d="M26 34V18a3 3 0 016 0v12m0-12a3 3 0 016 0v14m-12 2c0-2 2-3 4-3h8a5 5 0 015 5v4c0 6-5 11-11 11h-2c-5 0-9-4-9-9v-3" stroke="#e2e8f0" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
    const STICKER_LAPTOP = `<svg class="w-10 h-10 sm:w-12 sm:h-12 sticker-svg" viewBox="0 0 64 64" fill="none"><rect x="10" y="16" width="44" height="30" rx="6" fill="#151b26" stroke="rgba(165,180,252,0.4)" stroke-width="2"/><ellipse cx="25" cy="31" rx="4" ry="5.5" fill="#e2e8f0"/><circle cx="26" cy="31.5" r="2" fill="#06080b"/><ellipse cx="39" cy="31" rx="4" ry="5.5" fill="#e2e8f0"/><circle cx="38" cy="31.5" r="2" fill="#06080b"/></svg>`;
    const STICKER_COOL = `<svg class="w-10 h-10 sm:w-12 sm:h-12 sticker-svg" viewBox="0 0 64 64" fill="none"><circle cx="32" cy="32" r="24" fill="#151b26" stroke="rgba(165,180,252,0.35)" stroke-width="2"/><rect x="16" y="25" width="13" height="9" rx="3" fill="#e2e8f0"/><rect x="35" y="25" width="13" height="9" rx="3" fill="#e2e8f0"/><line x1="29" y1="28" x2="35" y2="28" stroke="#e2e8f0" stroke-width="2.5"/><path d="M24 41q8 6 16 0" stroke="#a5b4fc" stroke-width="2.5" stroke-linecap="round" fill="none"/></svg>`;

    const TICKER_HTML = `
      <span class="zuppo-sticker-word text-white/90">ODD</span>
      ${STICKER_PEACE}
      <span class="zuppo-sticker-word text-slate-400">A LOT OF</span>
      ${STICKER_LAPTOP}
      <span class="zuppo-sticker-word text-indigo-300">THOUGHTS</span>
      ${STICKER_COOL}
      <span class="zuppo-sticker-word text-white/90">WORDPRESS</span>
      ${STICKER_LAPTOP}
      <span class="zuppo-sticker-word text-slate-400">A LITTLE</span>
      ${STICKER_PEACE}
      <span class="zuppo-sticker-word text-indigo-300">BOLD IDEAS</span>
      ${STICKER_COOL}
    `;

    document.querySelectorAll('[data-zuppo-ticker="true"]').forEach((track) => {
      track.innerHTML = TICKER_HTML + TICKER_HTML;
    });

    /* =====================================================================
       DOM POPULATION (Hero Cards, Mobile Marquees, Dark Accordion, Site Mode)
       ===================================================================== */
    /* =====================================================================
       HERO: PINNED HEADLINE -> ROLLING CYLINDER OF CARDS (cards = SITE.heroProjects)
       ===================================================================== */
    (function initHero() {
      const HERO = {
        autoRevealAfter: 2,   // seconds before the gallery reveals by itself
        revealSeconds: 1.8,   // length of that automatic reveal
        driftSpeed: 0.05,     // cards per second
        strips: 14,           // vertical slices per card (more = smoother curve)
        backOpacity: 0.25     // how faint the cards on the far side are
      };
      const intro = document.getElementById('intro');
      const stage = document.getElementById('heroStage');
      const title = document.getElementById('heroTitle');
      const gallery = document.getElementById('heroGallery');
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const clamp01 = (v) => Math.min(Math.max(v, 0), 1);
      const easeInOut = (t) => t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

      /* ---- Phone rows (each row holds its cards twice, so the loop has no visible seam) ---- */
      const phone = window.matchMedia('(max-width: 639px) and (orientation: portrait)');
      function buildPhoneRows() {
        const top = document.getElementById('heroRowsTop'), bottom = document.getElementById('heroRowsBottom');
        if (top.firstChild) return;
        SITE.heroMobileRows.forEach((ids, r) => {
          const row = document.createElement('div'), track = document.createElement('div');
          row.className = 'hero-row';
          track.className = 'marquee-track ' + (r % 2 ? 'marquee-right-slow' : 'marquee-left-slow');
          const projects = ids.map((id) => PROJECTS.find((p) => p.id === id)).filter(Boolean);
          [false, true].forEach((copy) => projects.forEach((proj) => {
            const btn = document.createElement('button'), img = new Image();
            btn.type = 'button';
            btn.className = 'hero-row-card';
            if (copy) { btn.tabIndex = -1; btn.setAttribute('aria-hidden', 'true'); }
            else btn.setAttribute('aria-label', 'Open project: ' + proj.title);
            img.alt = '';
            img.onerror = () => { img.onerror = null; img.src = proj.fallback; };
            img.src = proj.image;
            btn.appendChild(img);
            btn.addEventListener('click', () => openProjectModal(proj));
            track.appendChild(btn);
          }));
          row.appendChild(track);
          (r < 2 ? top : bottom).appendChild(row);
        });
      }

      /* ---- Cards ---- */
      let list = HERO_CARDS.slice();
      while (list.length && list.length < 7) list = list.concat(HERO_CARDS); // enough cards to close the ring
      const count = list.length;
      let pos = 0, vel = 0, focusTarget = null, dragging = false, moved = 0, lastX = 0;
      let spacing = 1, radius = 1, stripAngle = 0;
      const step = 2 * Math.PI / Math.max(count, 1); // the cards share the full 360 degrees

      const offsetOf = (i) => { const d = (((i - pos) % count) + count) % count; return d > count / 2 ? d - count : d; };

      const ring = document.createElement('div');
      ring.id = 'heroRing';
      gallery.appendChild(ring);

      const cards = list.map((proj, i) => {
        const el = document.createElement('div');
        el.className = 'hero-card';
        el.setAttribute('role', 'button');
        el.setAttribute('aria-label', proj.category + ' ' + proj.title + ', open project');
        if (i >= HERO_CARDS.length) el.setAttribute('aria-hidden', 'true'); else el.tabIndex = 0;
        const strips = [];
        for (let k = 0; k < HERO.strips; k++) {
          const st = document.createElement('div');
          st.className = 'hero-strip';
          el.appendChild(st);
          strips.push({ el: st, shown: -1 });
        }
        const chip = document.createElement('span');
        chip.className = 'hero-chip';
        chip.innerHTML = `<i>${proj.category}</i> <b>${proj.title}</b>`;
        el.appendChild(chip);
        const card = { el, strips, chip, chipAngle: 0, chipShown: -1, img: new Image() };
        card.img.onload = () => {
          strips.forEach((st) => { st.el.style.backgroundImage = `url("${card.img.src}")`; });
          sizeGallery();
        };
        card.img.onerror = () => { card.img.onerror = null; card.img.src = proj.fallback; };
        card.img.src = proj.image;

        el.addEventListener('click', () => { if (moved < 6) openProjectModal(proj); });
        el.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openProjectModal(proj); } });
        el.addEventListener('focus', () => { if (el.matches(':focus-visible')) { vel = 0; focusTarget = pos + offsetOf(i); } });
        el.addEventListener('blur', () => { focusTarget = null; });
        ring.appendChild(el);
        return card;
      });

      function sizeGallery() {
        const W = gallery.clientWidth, H = gallery.clientHeight, n = HERO.strips;
        if (!W || !H) return;
        const mobile = W < 640;
        const top = reduced ? 8 : 24, bottom = 84; // the bottom space keeps cards clear of the dock
        const room = Math.max(H - top - bottom, 120);
        const maxH = room / 1.26;                   // the far side of the ring shows above the front cards
        const sw = Math.max(Math.round((mobile ? Math.min(W * 0.74, maxH * 1.4) : Math.min(W * 0.48, maxH * 1.7)) / n), 4);
        const w = sw * n;                           // whole-pixel strips, so the slices meet exactly
        const h = Math.round(Math.min(maxH, mobile ? w * 1.45 : w / 1.25));
        spacing = w * 1.1;
        radius = spacing * count / (2 * Math.PI);
        stripAngle = 2 * Math.atan(sw / 2 / radius);
        const y = Math.round(top + (room - h * 1.26) / 2 + h * 0.26); // top edge of the front card
        gallery.style.perspective = (radius * 1.85) + 'px';
        gallery.style.perspectiveOrigin = '50% ' + (y - h * 0.45) + 'px'; // looking slightly down into the ring
        ring.style.top = y + 'px';
        const r = Math.min(sw, W * 0.024 + 10, 36) + 'px';

        cards.forEach((card, i) => {
          card.el.style.transform = `rotateY(${i * step}rad)`;
          const iw = card.img.naturalWidth || w, ih = card.img.naturalHeight || h;
          const scale = Math.max(w / iw, h / ih), bw = iw * scale, bh = ih * scale; // same framing as object-fit: cover, top
          card.strips.forEach((st, k) => {
            const a = (k - (n - 1) / 2) * stripAngle, css = st.el.style, end = k === n - 1;
            css.width = (end ? sw : sw + 1) + 'px'; // 1px of overlap hides hairlines between slices
            css.height = h + 'px';
            css.left = (-sw / 2) + 'px';
            css.transformOrigin = (sw / 2) + 'px 50%';
            css.transform = `rotateY(${a}rad) translateZ(${radius}px)`;
            css.backgroundSize = `${bw}px ${bh}px`;
            css.backgroundPosition = `${(w - bw) / 2 - k * sw}px 0`;
            css.borderRadius = k === 0 ? `${r} 0 0 ${r}` : end ? `0 ${r} ${r} 0` : '0';
          });
          const cw = card.chip.offsetWidth, ch = card.chip.offsetHeight;
          card.chipAngle = -(w / 2 - 16 - cw / 2) / radius;
          card.chip.style.left = (-cw / 2) + 'px';
          card.chip.style.top = (h - ch - 16) + 'px';
          card.chip.style.transform = `rotateY(${card.chipAngle}rad) translateZ(${radius + 8}px)`;
        });
        paintCards();
      }

      // Roll the ring, and fade each slice as it goes round to the far side.
      // (A white veil on solid slices: real transparency would show seams, and on a whole card it would flatten the curve.)
      function paintCards() {
        ring.style.transform = `translateZ(${-radius}px) rotateY(${-pos * step}rad)`;
        for (let i = 0; i < count; i++) {
          const card = cards[i], base = (i - pos) * step;
          for (let k = 0; k < HERO.strips; k++) {
            const st = card.strips[k], c = Math.cos(base + (k - (HERO.strips - 1) / 2) * stripAngle);
            const o = Math.round((HERO.backOpacity + (1 - HERO.backOpacity) * clamp01((c + 0.1) / 0.45)) * 50) / 50;
            if (o !== st.shown) { st.shown = o; st.el.style.setProperty('--veil', (1 - o).toFixed(2)); st.el.style.pointerEvents = c > 0.2 ? 'auto' : 'none'; }
          }
          const co = Math.round(clamp01((Math.cos(base + card.chipAngle) - 0.4) / 0.25) * 50) / 50;
          if (co !== card.chipShown) { card.chipShown = co; card.chip.style.opacity = co; }
        }
      }

      new ResizeObserver(sizeGallery).observe(gallery);
      sizeGallery();

      /* ---- Drag and horizontal scroll ---- */
      gallery.addEventListener('pointerdown', (e) => {
        if (e.button !== 0) return;
        dragging = true; moved = 0; lastX = e.clientX; vel = 0; focusTarget = null;
        gallery.classList.add('is-grabbing');
      });
      window.addEventListener('pointermove', (e) => {
        if (!dragging) return;
        const dx = e.clientX - lastX; lastX = e.clientX; moved += Math.abs(dx);
        pos -= dx / spacing; vel = -dx / spacing;
      });
      const release = () => { dragging = false; gallery.classList.remove('is-grabbing'); };
      window.addEventListener('pointerup', release);
      window.addEventListener('pointercancel', release);
      gallery.addEventListener('wheel', (e) => {
        if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return; // vertical scrolling stays with the page
        e.preventDefault(); focusTarget = null; vel = 0; pos += e.deltaX / spacing;
      }, { passive: false });

      /* ---- Reveal ---- */
      let shown = reduced ? 1 : 0, autoClock = 0, auto = 0, collapsed = reduced, lastScroll = 0, touching = false;
      window.addEventListener('scroll', () => { lastScroll = performance.now(); autoClock = 0; }, { passive: true });
      window.addEventListener('touchstart', () => { touching = true; }, { passive: true });
      ['touchend', 'touchcancel'].forEach((t) => window.addEventListener(t, (e) => { touching = e.touches.length > 0; }, { passive: true }));

      function paintReveal() {
        const out = clamp01(shown / 0.6), open = easeInOut(clamp01((shown - 0.12) / 0.88));
        title.style.opacity = (1 - out).toFixed(3);
        title.style.transform = `translate3d(0,${(-out * 22).toFixed(2)}vh,0)`;
        gallery.style.clipPath = open >= 1 ? 'none' : `inset(${((1 - open) * 100).toFixed(2)}% 0 0 0)`;
        gallery.inert = shown < 0.6;
      }
      // Phones show the headline and rows as they are; the reveal belongs to the ring on larger screens
      function applyLayout() {
        if (phone.matches) { buildPhoneRows(); title.style.opacity = title.style.transform = ''; }
        else if (!reduced) paintReveal();
      }
      phone.addEventListener('change', applyLayout);
      applyLayout();

      // After an automatic reveal there is nothing left to pin for, so drop the extra scroll distance without a visible jump
      function collapse(extra) {
        const y = window.scrollY;
        intro.classList.add('is-done');
        if (y > 0) window.scrollTo({ top: Math.max(0, y - extra), behavior: 'instant' });
        collapsed = true;
      }

      let last = performance.now();
      function tick(now) {
        const dt = Math.min((now - last) / 1000, 0.05); last = now;
        if (phone.matches) { requestAnimationFrame(tick); return; } // no ring to animate
        const rect = intro.getBoundingClientRect();

        if (!collapsed) {
          const extra = intro.offsetHeight - stage.offsetHeight;
          const scrolled = clamp01(-rect.top / (extra * 0.92)); // the last 8% holds the finished gallery before unpinning
          if (auto > 0) auto = Math.min(auto + dt / HERO.revealSeconds, 1);
          else if (scrolled < 1 && !touching) {
            autoClock += dt;
            if (autoClock >= HERO.autoRevealAfter) auto = Math.max(scrolled, 0.001); // also finishes a reveal the visitor left half-way
          }
          const goal = Math.max(scrolled, auto);
          shown += (goal - shown) * (1 - Math.exp(-dt * 12));
          if (Math.abs(goal - shown) < 0.001) shown = goal;
          paintReveal();
          if (auto === 1 && shown === 1 && !touching && (window.scrollY <= 0 || now - lastScroll > 180)) collapse(extra);
        }

        if (rect.bottom > 0 && shown > 0) {
          if (focusTarget !== null) pos += (focusTarget - pos) * (reduced ? 1 : 1 - Math.exp(-dt * 8));
          else if (!dragging) {
            pos += vel; vel *= Math.exp(-dt * 4);
            if (Math.abs(vel) < 0.0004) vel = 0;
            if (!reduced && shown === 1 && vel === 0) pos += dt * HERO.driftSpeed;
          }
          paintCards();
        }
        requestAnimationFrame(tick);
      }
      requestAnimationFrame(tick);
    })();

    /* DARK OBSIDIAN ACCORDION (Chapter 04 Work Experience) */
    const expAccordion = document.getElementById('experienceAccordion');
    const accNodes = [];

    EXPERIENCE.forEach((item, idx) => {
      const wrapper = document.createElement('div');
      const isDefaultOpen = idx === 0;
      wrapper.className = `zuppo-acc-item ${isDefaultOpen ? 'is-open' : ''} ${item.stripes ? 'zuppo-acc-stripes' : ''}`;
      wrapper.style.backgroundColor = item.bg;

      wrapper.innerHTML = `
        <button type="button" class="zuppo-acc-trigger w-full px-6 sm:px-8 py-5 sm:py-6 flex items-center justify-between gap-4 text-left focus:outline-none">
          <div class="flex items-center gap-5 sm:gap-14 lg:gap-24 min-w-0">
            <span class="text-[13px] sm:text-[14px] font-bold tracking-[0.08em] text-indigo-300 shrink-0">+ ${item.num}</span>
            <span class="font-display text-[16px] sm:text-[26px] lg:text-[28px] font-extrabold tracking-[-0.03em] uppercase text-white truncate">${item.org}</span>
          </div>
          <span class="acc-toggle-icon w-8 h-8 sm:w-9 sm:h-9 rounded-full flex items-center justify-center text-[18px] font-semibold shrink-0 transition-colors duration-200 ${isDefaultOpen ? 'bg-indigo-300 text-[#06080b]' : 'bg-white/10 text-white'}">
            ${isDefaultOpen ? '−' : '+'}
          </span>
        </button>

        <div class="zuppo-acc-body">
          <div class="zuppo-acc-inner">
            <div class="px-6 sm:px-8 pb-8 pt-4 border-t border-white/10">
              <div class="flex flex-wrap items-center justify-between gap-2 text-[12px] font-semibold tracking-[0.04em] text-slate-400 mb-5">
                <span>${item.metaLeft}</span>
                <span class="text-indigo-300">${item.metaRight}</span>
              </div>

              <div class="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
                <div class="md:col-span-7 space-y-3">
                  <h3 class="text-[21px] sm:text-[30px] font-extrabold tracking-[-0.03em] leading-[1.08] text-white">
                    ${item.role}
                  </h3>
                  <p class="text-[14.5px] sm:text-[15.5px] leading-relaxed text-slate-300">
                    ${item.desc}
                  </p>
                </div>

                <div class="md:col-span-5 space-y-4">
                  <ul class="space-y-1.5 text-[13.5px] font-medium text-slate-200">
                    ${item.bullets.map((b) => `<li class="flex items-center gap-2"><span class="text-indigo-300 font-bold">+</span><span>${b}</span></li>`).join('')}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      `;

      const trigger = wrapper.querySelector('.zuppo-acc-trigger');
      trigger.setAttribute('aria-expanded', String(isDefaultOpen));
      const icon = wrapper.querySelector('.acc-toggle-icon');

      trigger.addEventListener('click', () => {
        const willOpen = !wrapper.classList.contains('is-open');
        accNodes.forEach((n) => {
          n.wrapper.classList.remove('is-open');
          n.icon.textContent = '+';
          n.trigger.setAttribute('aria-expanded', 'false');
          n.icon.className = 'acc-toggle-icon w-8 h-8 sm:w-9 sm:h-9 rounded-full flex items-center justify-center text-[18px] font-semibold shrink-0 transition-colors duration-200 bg-white/10 text-white';
        });
        if (willOpen) {
          wrapper.classList.add('is-open');
          icon.textContent = '−';
          trigger.setAttribute('aria-expanded', 'true');
          icon.className = 'acc-toggle-icon w-8 h-8 sm:w-9 sm:h-9 rounded-full flex items-center justify-center text-[18px] font-semibold shrink-0 transition-colors duration-200 bg-indigo-300 text-[#06080b]';
        }
      });

      expAccordion.appendChild(wrapper);
      accNodes.push({ wrapper, icon, trigger });
    });

    /* Site Mode Archive Grid */
    const siteGrid = document.getElementById('siteModeGrid');
    function renderArchiveGrid(filter = 'All') {
      siteGrid.innerHTML = '';
      const filtered = filter === 'All' ? PROJECTS : PROJECTS.filter((p) => p.filterGroup === filter);
      filtered.forEach((p) => {
        const card = document.createElement('div');
        card.className = 'text-left rounded-2xl overflow-hidden border border-white/10 bg-white/[0.04] backdrop-blur-xl shadow-[0_18px_40px_-20px_rgba(0,0,0,0.85)] hover:bg-white/[0.07] hover:border-indigo-400/50 transition-all group flex flex-col cursor-pointer';
        card.innerHTML = `
          <button type="button" class="aspect-[16/10] w-full overflow-hidden bg-black block" aria-label="Preview ${p.title}">
            <img src="${p.image}" data-fallback="${p.fallback}" alt="${p.title}" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" loading="lazy" />
          </button>
          <div class="p-4 flex-1 flex flex-col justify-between gap-2">
            <div>
              <span class="text-[10px] font-bold uppercase tracking-[0.12em] text-indigo-300">${p.category}</span>
              <h3 class="text-[16px] font-bold text-white mt-1">${p.title}</h3>
            </div>
          </div>
        `;
        card.addEventListener('click', () => openProjectModal(p));
        siteGrid.appendChild(card);
      });
    }
    renderArchiveGrid('All');

    document.querySelectorAll('#archiveFilters .filter-pill').forEach((btn) => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('#archiveFilters .filter-pill').forEach((b) => {
          b.className = 'filter-pill px-4 py-1.5 rounded-full text-[12px] font-semibold bg-white/5 text-slate-300 border border-white/10 hover:border-indigo-400/50 transition-colors';
        });
        btn.className = 'filter-pill px-4 py-1.5 rounded-full text-[12px] font-semibold bg-white text-[#090c10] transition-colors';
        renderArchiveGrid(btn.dataset.filter);
      });
    });

    /* =====================================================================
       DYNAMIC FLOATING LABELS (Planets in Ch 05 & Cubes in Ch 03)
       ===================================================================== */
    const labelsLayer = document.getElementById('canvasLabelsLayer');
    const cubeTooltip = document.getElementById('cubeTooltip');
    const cubeTooltipTitle = document.getElementById('cubeTooltipTitle');
    const cubeTooltipStatus = document.getElementById('cubeTooltipStatus');
    const cubeTooltipDesc = document.getElementById('cubeTooltipDesc');

    const planetLabels = ORBIT_PROJECTS.map((p) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'canvas-label-pill';
      btn.style.opacity = '0';
      btn.style.pointerEvents = 'none';
      btn.innerHTML = `<span>${p.shortTitle || p.title}</span>`;
      btn.addEventListener('mouseenter', () => { hoveredPlanetId = p.id; });
      btn.addEventListener('mouseleave', () => { hoveredPlanetId = null; });
      btn.addEventListener('click', () => openProjectModal(p));
      labelsLayer.appendChild(btn);
      return { proj: p, el: btn };
    });

    const cubeLabels = CUBES.map((c) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'canvas-label-pill';
      btn.style.opacity = '0';
      btn.style.pointerEvents = 'none';
      btn.innerHTML = `<span>${c.title}</span>`;
      btn.addEventListener('mouseenter', () => { hoveredCubeId = c.id; });
      btn.addEventListener('mouseleave', () => { hoveredCubeId = null; });
      btn.addEventListener('click', () => openInquiry(c.title, c.serviceValue));
      labelsLayer.appendChild(btn);
      return { cube: c, el: btn, x: 0, y: 0 };
    });

    /* =====================================================================
       60FPS 2D PARTICLE ENGINE — ORIGINAL #a5b4fc (36%) & #e2e8f0 (64%)
       ===================================================================== */
    const canvas = document.getElementById('particleCanvas');
    const ctx = canvas.getContext('2d', { alpha: true });

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    function resizeCanvas() {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    const PARTICLE_COUNT = width < 768 ? 900 : 1900;
    const particles = [];

    for (let i = 0; i < PARTICLE_COUNT; i++) {
      const isLavender = Math.random() < 0.36;
      const cubeIdx = i % CUBES.length;
      const u = (Math.random() - 0.5) * 2;
      const v = (Math.random() - 0.5) * 2;
      const rEdge = Math.random();
      let cu = u, cv = v;
      if (rEdge < 0.35) cu = Math.sign(u) * (0.82 + Math.random() * 0.18);
      else if (rEdge < 0.70) cv = Math.sign(v) * (0.82 + Math.random() * 0.18);

      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
        size: Math.random() * 1.65 + 0.65,
        color: isLavender ? '#6366f1' : '#475569',
        alpha: Math.random() * 0.65 + 0.25,
        seed: Math.random() * Math.PI * 2,
        ringFrac: 0.24 + (i % 7) * 0.105 + (Math.random() - 0.5) * 0.03,
        ringAngle: Math.random() * Math.PI * 2,
        ringSpeed: (i % 2 === 0 ? 1 : -1) * (0.08 + Math.random() * 0.08),
        planetIdx: i % 10 < 2 ? i % ORBIT_PROJECTS.length : -1,
        cubeIdx,
        cu,
        cv,
      });
    }

    let activeChapter = 0;
    const orbitSlot = document.getElementById('orbitSlot');
    let slotTop = null;
    let particleMode = 'orbit';
    let orbitSpin = 0;
    let isDragging = false;
    let dragStartX = 0;
    let dragVelocity = 0;
    let mouseX = width / 2;
    let mouseY = height / 2;
    let parallaxX = 0, parallaxY = 0;
    let hoveredPlanetId = null;
    let hoveredCubeId = null;
    let lastTime = performance.now();

    const dragRing = document.getElementById('dragRing');

    window.addEventListener('mousemove', (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    }, { passive: true });

    canvas.addEventListener('mousedown', (e) => {
      isDragging = true;
      dragStartX = e.clientX;
      dragRing.classList.add('is-dragging');
    });
    window.addEventListener('mousemove', (e) => {
      if (!isDragging) return;
      const dx = e.clientX - dragStartX;
      dragStartX = e.clientX;
      dragVelocity = dx * 0.004;
      orbitSpin += dragVelocity;
    });
    window.addEventListener('mouseup', () => {
      isDragging = false;
      dragRing.classList.remove('is-dragging');
    });

    function animate(now) {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      const time = now * 0.001;

      ctx.clearRect(0, 0, width, height);

      const targetPX = (mouseX / width - 0.5) * 2;
      const targetPY = (mouseY / height - 0.5) * 2;
      parallaxX += (targetPX - parallaxX) * 0.06;
      parallaxY += (targetPY - parallaxY) * 0.06;

      if (!isDragging) {
        dragVelocity *= 0.94;
        orbitSpin += dragVelocity;
        if (particleMode === 'orbit' && !hoveredPlanetId) {
          orbitSpin += dt * 0.10;
        }
      }

      // Below 1024px the orbit lives in #orbitSlot and scrolls with the page
      const slot = width < 1024 ? orbitSlot.getBoundingClientRect() : null;
      const slotVisible = !slot || (slot.bottom > 0 && slot.top < height);
      const slotShift = slot && slotTop !== null ? slot.top - slotTop : 0;
      slotTop = slot ? slot.top : null;
      const orbitCx = slot ? width * 0.5 : width * 0.62;
      const orbitCy = slot ? slot.top + slot.height / 2 : height * 0.52;
      const orbitRx = slot ? Math.min(width * 0.44, (slot.height / 2 - 24) / 0.42) : Math.min(width * 0.36, 460);
      const orbitRy = slot && width < 640 ? slot.height / 2 - 24 : orbitRx * 0.42;

      const planetPos = ORBIT_PROJECTS.map((p, idx) => {
        if (width < 640) { // phones: names float in pairs, so they never cover each other
          const n = ORBIT_PROJECTS.length, rows = Math.ceil(n / 2), mid = n % 2 ? (rows - 1) / 2 | 0 : -1;
          let row = idx >> 1, side = idx % 2 ? 1 : -1;
          if (mid >= 0 && idx === mid * 2) side = 0;
          else if (mid >= 0 && idx > mid * 2) { row = mid + 1 + ((idx - mid * 2 - 1) >> 1); side = (idx - mid * 2) % 2 ? -1 : 1; }
          const t = rows > 1 ? row / (rows - 1) * 2 - 1 : 0;
          return {
            proj: p,
            x: orbitCx + side * width * (0.27 - 0.05 * Math.abs(t)) + Math.sin(time * 0.6 + idx * 1.9) * 3,
            y: orbitCy + t * orbitRy * 0.9 + Math.cos(time * 0.8 + idx * 1.3) * 4,
            z: 1,
          };
        }
        const a = p.angle + orbitSpin * (p.orbitSpeed * 5.0);
        const rx = orbitRx * p.orbitRing;
        const ry = orbitRy * p.orbitRing;
        return {
          proj: p,
          x: orbitCx + Math.cos(a) * rx,
          y: orbitCy + Math.sin(a) * ry,
          z: Math.sin(a),
        };
      });

      const cubeCenters = CUBES.map((c, idx) => {
        const isMobile = width < 768;
        const cx = isMobile ? width * (0.22 + idx * 0.28) : width * c.nx;
        const cy = isMobile ? height * 0.68 : height * c.ny + Math.sin(time * 1.1 + idx * 1.7) * 10;
        const size = isMobile ? 54 : Math.min(width * 0.088, 118);
        return { cube: c, x: cx, y: cy, size };
      });

      const ease = activeChapter === 0 ? 0.035 : 0.075;

      for (let i = 0; i < PARTICLE_COUNT; i++) {
        const p = particles[i];
        let tx = p.x;
        let ty = p.y;
        let pColor = p.color;
        let pAlpha = p.alpha;
        let pSize = p.size;

        if (particleMode === 'drift' || activeChapter === 0) {
          p.x += Math.cos(time * 0.4 + p.seed) * 0.35;
          p.y += Math.sin(time * 0.35 + p.seed) * 0.35;
          if (p.x < 0) p.x = width;
          if (p.x > width) p.x = 0;
          if (p.y < 0) p.y = height;
          if (p.y > height) p.y = 0;
          tx = p.x;
          ty = p.y;
          pAlpha = activeChapter === 0 ? p.alpha * 0.55 : p.alpha;
        } else if (activeChapter === 1 || activeChapter === 3) {
          const frac = i / PARTICLE_COUNT;
          const phase = activeChapter === 1 ? 0.9 : 1.3;
          tx = frac * width;
          ty = height * 0.5 + Math.sin(frac * 9 + time * phase + p.seed * 0.3) * (height * 0.14) + Math.cos(p.seed * 2) * 38;
          pAlpha = p.alpha * (activeChapter === 1 ? 0.22 : 0.45); // softer behind the About text
        } else if (activeChapter === 2) {
          if (i % 5 === 0 || width < 1200) { // cubes need free space beside the text
            tx = (i * 97.3) % width;
            ty = (i * 53.7 + Math.sin(time + p.seed) * 18) % height;
            pAlpha = 0.20;
          } else {
            const cb = cubeCenters[p.cubeIdx];
            const isHovered = hoveredCubeId === cb.cube.id;
            const rot = Math.sin(time * 0.7 + cb.cube.nx * 3) * 0.08;
            const rx = p.cu * Math.cos(rot) - p.cv * Math.sin(rot);
            const ry = p.cu * Math.sin(rot) + p.cv * Math.cos(rot);
            const s = isHovered ? cb.size * 1.12 : cb.size;
            tx = cb.x + rx * s * 0.72;
            ty = cb.y + ry * s * 0.72;
            if (isHovered) {
              pColor = '#4338ca';
              pAlpha = 0.98;
              pSize = p.size * 1.28;
            }
          }
        } else if (activeChapter === 4) {
          if (p.planetIdx >= 0) {
            const pl = planetPos[p.planetIdx];
            const isHovered = hoveredPlanetId === pl.proj.id;
            const sphereR = (isHovered ? 32 : 20) * (0.85 + (pl.z + 1) * 0.18);
            const phi = p.seed + time * 0.8;
            tx = pl.x + Math.cos(phi) * sphereR * Math.abs(Math.sin(p.ringAngle));
            ty = pl.y + Math.sin(phi) * sphereR * Math.abs(Math.cos(p.ringAngle));
            if (isHovered) {
              pColor = '#4f46e5';
              pAlpha = 0.95;
              pSize = p.size * 1.35;
            }
          } else {
            const a = p.ringAngle + orbitSpin * (p.ringSpeed * 6.5);
            tx = orbitCx + Math.cos(a) * orbitRx * p.ringFrac;
            ty = orbitCy + Math.sin(a) * orbitRy * p.ringFrac;
            pAlpha = 0.25 + (Math.sin(a) + 1) * 0.30;
          }
        }

        if (particleMode === 'orbit' && activeChapter !== 0) {
          if (activeChapter === 4) p.y += slotShift; // stay with the slot while the page scrolls
          p.x += (tx - p.x) * ease;
          p.y += (ty - p.y) * ease;
        }

        ctx.globalAlpha = pAlpha;
        ctx.fillStyle = pColor;
        ctx.fillRect(p.x, p.y, pSize, pSize);
      }

      ctx.globalAlpha = 1;

      planetLabels.forEach((item, idx) => {
        if (activeChapter === 4 && slotVisible) {
          const pl = planetPos[idx];
          item.el.style.left = `${pl.x.toFixed(1)}px`;
          item.el.style.top = `${(slot && width < 640 ? pl.y : pl.y - 26).toFixed(1)}px`;
          item.el.style.opacity = pl.z > -0.8 ? '1' : '0.45';
          item.el.style.pointerEvents = 'auto';
          item.el.classList.toggle('is-active', hoveredPlanetId === item.proj.id);
        } else {
          item.el.style.opacity = '0';
          item.el.style.pointerEvents = 'none';
        }
      });

      let activeCubeObj = null;
      cubeLabels.forEach((item, idx) => {
        if (activeChapter === 2 && width >= 1200) {
          const cb = cubeCenters[idx];
          item.el.style.left = `${cb.x.toFixed(1)}px`;
          item.el.style.top = `${(cb.y - cb.size * 0.85).toFixed(1)}px`;
          item.el.style.opacity = '1';
          item.el.style.pointerEvents = 'auto';
          const isH = hoveredCubeId === item.cube.id;
          item.el.classList.toggle('is-active', isH);
          if (isH) activeCubeObj = cb;
        } else {
          item.el.style.opacity = '0';
          item.el.style.pointerEvents = 'none';
        }
      });

      if (activeCubeObj && activeChapter === 2) {
        cubeTooltipTitle.textContent = activeCubeObj.cube.title;
        cubeTooltipStatus.textContent = activeCubeObj.cube.status;
        cubeTooltipDesc.textContent = activeCubeObj.cube.desc;
        const tipX = Math.min(Math.max(activeCubeObj.x - 130, 16), width - 276);
        const tipY = Math.max(activeCubeObj.y + activeCubeObj.size * 0.55, 16);
        cubeTooltip.style.left = `${tipX}px`;
        cubeTooltip.style.top = `${tipY}px`;
        cubeTooltip.classList.add('is-visible');
      } else {
        cubeTooltip.classList.remove('is-visible');
      }

      requestAnimationFrame(animate);
    }
    requestAnimationFrame(animate);

    /* =====================================================================
       CHAPTER SCROLL DETECTION & NAVIGATION CONTROLS
       ===================================================================== */
    const sections = document.querySelectorAll('[data-chapter]');
    const timelineItems = document.querySelectorAll('.timeline-item');

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const ch = parseInt(entry.target.dataset.chapter, 10);
          activeChapter = ch;
          timelineItems.forEach((t, i) => t.classList.toggle('is-active', i === ch));
        }
      });
    }, { threshold: 0.35 });

    sections.forEach((s) => observer.observe(s));

    function scrollToChapter(chIdx) {
      setViewMode('story');
      const target = document.querySelector(`[data-chapter="${chIdx}"]`);
      if (target) target.scrollIntoView({ behavior: 'smooth' });
    }

    document.querySelectorAll('[data-scroll-chapter]').forEach((btn) => {
      btn.addEventListener('click', () => scrollToChapter(parseInt(btn.dataset.scrollChapter, 10)));
    });

    document.getElementById('viewAllProjectsBtn').addEventListener('click', () => setViewMode('site'));

    const particleModeBtn = document.getElementById('particleModeBtn');
    const particleModeLabel = document.getElementById('particleModeLabel');
    particleModeBtn.addEventListener('click', () => {
      particleMode = particleMode === 'orbit' ? 'drift' : 'orbit';
      particleModeLabel.textContent = particleMode === 'orbit' ? 'Orbit' : 'Drift';
    });

    const siteOverlay = document.getElementById('siteOverlay');
    const modeSiteBtn = document.getElementById('modeSiteBtn');
    const modeStoryBtn = document.getElementById('modeStoryBtn');

    function setViewMode(mode) {
      const isSite = mode === 'site';
      if (isSite) {
        siteOverlay.classList.remove('hidden');
        siteOverlay.scrollTop = 0;
        siteOverlay.classList.remove('is-entered');
        requestAnimationFrame(() => {
          requestAnimationFrame(() => siteOverlay.classList.add('is-entered'));
        });
      } else {
        siteOverlay.classList.remove('is-entered');
        siteOverlay.classList.add('hidden');
      }
      modeSiteBtn.classList.toggle('bg-white', isSite);
      modeSiteBtn.classList.toggle('text-[#090c10]', isSite);
      modeSiteBtn.classList.toggle('text-slate-300', !isSite);
      modeStoryBtn.classList.toggle('bg-white', !isSite);
      modeStoryBtn.classList.toggle('text-[#090c10]', !isSite);
      modeStoryBtn.classList.toggle('text-slate-300', isSite);
    }
    modeSiteBtn.addEventListener('click', () => setViewMode('site'));
    modeStoryBtn.addEventListener('click', () => setViewMode('story'));

    document.getElementById('siteBackToStoryBtn').addEventListener('click', () => setViewMode('story'));
    document.getElementById('lusionLogoBtn').addEventListener('click', () => setViewMode('story'));
    document.getElementById('siteScrollArchiveBtn').addEventListener('click', () => {
      document.getElementById('siteArchiveSection').scrollIntoView({ behavior: 'smooth' });
    });
    document.getElementById('lusionApproachBtn').addEventListener('click', () => {
      document.getElementById('lusionFeaturedSection').scrollIntoView({ behavior: 'smooth' });
    });
    document.getElementById('lusionPreviewCard').addEventListener('click', () => {
      document.getElementById('lusionFeaturedSection').scrollIntoView({ behavior: 'smooth' });
    });

    const lusionFeaturedGrid = document.getElementById('lusionFeaturedGrid');
    const FEATURED_FOUR = PROJECTS.filter((p) =>
      ['laura-hockey', 'studio-architect', 'regency-books', 'apexx-wealth'].includes(p.id)
    );
    FEATURED_FOUR.forEach((p) => {
      const card = document.createElement('button');
      card.type = 'button';
      card.className = 'text-left group w-full focus:outline-none';
      card.innerHTML = `
        <div class="rounded-[24px] overflow-hidden aspect-[16/10] bg-[#e2e4f2] shadow-[0_18px_45px_-22px_rgba(11,13,20,0.22)]">
          <img src="${p.image}" data-fallback="${p.fallback}" alt="${p.title}" loading="lazy" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
        </div>
        <div class="mt-3.5 flex items-center justify-between gap-3">
          <span class="text-[11px] font-bold uppercase tracking-[0.12em] text-[#2c3342]">
            ${p.category} · ${p.title}
          </span>
        </div>
      `;
      card.addEventListener('click', () => openProjectModal(p));
      lusionFeaturedGrid.appendChild(card);
    });

    const lusionVideoSection = document.getElementById('lusionVideoSection');
    const videoObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) lusionVideoSection.classList.add('in-view');
        });
      },
      { root: siteOverlay, threshold: 0.25 }
    );
    videoObserver.observe(lusionVideoSection);

    /* =====================================================================
       MODALS (Project Detail Modal + iMessage Chat Inquiry Modal)
       ===================================================================== */
    const projectModal = document.getElementById('projectModal');
    const projectBackdrop = document.getElementById('projectBackdrop');
    const projectPanel = document.getElementById('projectPanel');
    let currentProjForInquiry = null;

    /* Pop-ups and the keyboard: Escape closes, Tab stays inside, and focus goes back to where it was */
    let returnFocusTo = null, openDialog = null;
    function trapFocus(dialog, close) {
      if (!openDialog) returnFocusTo = document.activeElement;
      openDialog = { dialog, close };
    }
    function releaseFocus(dialog) {
      if (!openDialog || openDialog.dialog !== dialog) return;
      openDialog = null;
      if (returnFocusTo && returnFocusTo.isConnected) returnFocusTo.focus({ preventScroll: true });
    }
    document.addEventListener('keydown', (e) => {
      if (!openDialog) return;
      if (e.key === 'Escape') { e.preventDefault(); openDialog.close(); return; }
      if (e.key !== 'Tab') return;
      const items = [...openDialog.dialog.querySelectorAll('a[href], button, input, [tabindex="0"]')].filter((el) => !el.disabled && el.offsetParent !== null);
      if (!items.length) return;
      const first = items[0], last = items[items.length - 1], inside = openDialog.dialog.contains(document.activeElement);
      if (e.shiftKey && (document.activeElement === first || !inside)) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && (document.activeElement === last || !inside)) { e.preventDefault(); first.focus(); }
    });

    function openProjectModal(proj) {
      currentProjForInquiry = proj;
      const mImg = document.getElementById('projModalImg');
      mImg.onerror = () => { mImg.onerror = null; mImg.src = proj.fallback; };
      mImg.src = proj.image;
      document.getElementById('projModalImg').alt = proj.title;
      document.getElementById('projModalCat').textContent = proj.category;
      document.getElementById('projModalTitle').textContent = proj.title;
      document.getElementById('projModalDesc').textContent = proj.desc || 'Custom responsive website designed for speed and conversion.';
      const visitBtn = document.getElementById('projModalUrl');
      visitBtn.href = proj.url || '#';
      visitBtn.style.display = proj.url ? '' : 'none';
      projectModal.classList.remove('hidden');
      projectModal.classList.add('flex');
      trapFocus(projectModal, closeProjectModal);
      document.getElementById('closeProjectModalBtn').focus({ preventScroll: true });
      requestAnimationFrame(() => {
        projectBackdrop.classList.remove('opacity-0');
        projectPanel.classList.remove('opacity-0', 'scale-95');
      });
    }
    function closeProjectModal() {
      releaseFocus(projectModal);
      projectBackdrop.classList.add('opacity-0');
      projectPanel.classList.add('opacity-0', 'scale-95');
      setTimeout(() => {
        projectModal.classList.add('hidden');
        projectModal.classList.remove('flex');
      }, 240);
    }
    document.getElementById('closeProjectModalBtn').addEventListener('click', closeProjectModal);
    projectBackdrop.addEventListener('click', closeProjectModal);
    document.getElementById('projModalInquireBtn').addEventListener('click', () => {
      closeProjectModal();
      openInquiry(`Similar to ${currentProjForInquiry ? currentProjForInquiry.shortTitle || currentProjForInquiry.title : 'Project'}`);
    });

    /* iMessage Interactive Chat Modal Logic */
    const inquiryModal = document.getElementById('inquiryModal');
    const inquiryBackdrop = document.getElementById('inquiryBackdrop');
    const inquiryPanel = document.getElementById('inquiryPanel');
    const inquiryForm = document.getElementById('inquiryForm');
    const imsgThread = document.getElementById('imsgThread');
    const imsgTimestamp = document.getElementById('imsgTimestamp');
    const imsgInput = document.getElementById('imsgInput');
    const imsgActionBtn = document.getElementById('imsgActionBtn');
    const imsgMicIcon = document.getElementById('imsgMicIcon');
    const imsgSendIcon = document.getElementById('imsgSendIcon');
    const imsgPlusBtn = document.getElementById('imsgPlusBtn');
    const imsgQuickTags = document.getElementById('imsgQuickTags');

    function formatLiveTime() {
      const now = new Date();
      return 'Today at ' + now.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });
    }

    function scrollChatToBottom() {
      imsgThread.scrollTop = imsgThread.scrollHeight;
    }

    function updateSendButtonState() {
      const hasText = imsgInput.value.trim().length > 0;
      if (hasText) {
        imsgActionBtn.classList.add('bg-[#0066d6]', 'text-white');
        imsgActionBtn.classList.remove('text-[#8e8e93]');
        imsgMicIcon.classList.add('hidden');
        imsgSendIcon.classList.remove('hidden');
      } else {
        imsgActionBtn.classList.remove('bg-[#0066d6]', 'text-white');
        imsgActionBtn.classList.add('text-[#8e8e93]');
        imsgMicIcon.classList.remove('hidden');
        imsgSendIcon.classList.add('hidden');
      }
    }

    imsgInput.addEventListener('input', updateSendButtonState);

    imsgPlusBtn.addEventListener('click', () => {
      const isHidden = imsgQuickTags.classList.toggle('hidden');
      imsgPlusBtn.style.transform = isHidden ? 'rotate(0deg)' : 'rotate(45deg)';
    });

    document.querySelectorAll('[data-quick-tag]').forEach((tagBtn) => {
      tagBtn.addEventListener('click', () => {
        const tag = tagBtn.dataset.quickTag;
        imsgInput.value = `Hi ${SITE.firstName}! I'm interested in ${tag}.`;
        imsgQuickTags.classList.add('hidden');
        imsgPlusBtn.style.transform = 'rotate(0deg)';
        updateSendButtonState();
        imsgInput.focus();
      });
    });

    function openInquiry(prefillContext) {
      imsgTimestamp.textContent = formatLiveTime();
      if (prefillContext && typeof prefillContext === 'string' && prefillContext !== 'Start a Project' && prefillContext !== "Let's Talk" && prefillContext !== 'Book a Strategy Call') {
        imsgInput.value = `Hi! I'd like to ask about ${prefillContext}.`;
      }
      updateSendButtonState();
      inquiryModal.classList.remove('hidden');
      inquiryModal.classList.add('flex');
      trapFocus(inquiryModal, closeInquiry);
      requestAnimationFrame(() => {
        inquiryBackdrop.classList.remove('opacity-0');
        inquiryPanel.classList.remove('opacity-0', 'scale-95');
        imsgInput.focus();
      });
    }

    function closeInquiry() {
      releaseFocus(inquiryModal);
      inquiryBackdrop.classList.add('opacity-0');
      inquiryPanel.classList.add('opacity-0', 'scale-95');
      imsgQuickTags.classList.add('hidden');
      imsgPlusBtn.style.transform = 'rotate(0deg)';
      setTimeout(() => {
        inquiryModal.classList.add('hidden');
        inquiryModal.classList.remove('flex');
      }, 240);
    }

    document.querySelectorAll('[data-open-inquiry]').forEach((btn) => {
      btn.addEventListener('click', () => openInquiry(btn.dataset.openInquiry));
    });
    document.getElementById('closeInquiryBtn').addEventListener('click', closeInquiry);
    inquiryBackdrop.addEventListener('click', closeInquiry);

    /* ---- Chat flow: message first, then email, then it is sent to your inbox ---- */
    const chatState = { step: 'message', message: '', email: '' };

    function addBubble(content, mine) {
      const row = document.createElement('div');
      row.className = mine ? 'flex justify-end pr-1' : 'flex justify-start pl-1';
      const b = document.createElement('div');
      b.className = mine
        ? 'imsg-out-tail max-w-[82%] px-3.5 py-2 rounded-[18px] bg-[#0066d6] text-white text-[14.5px] leading-[1.35] break-words'
        : 'imsg-in-tail max-w-[84%] px-3.5 py-2 rounded-[18px] bg-[#e9e9eb] text-[#111111] text-[14.5px] leading-[1.35]';
      if (typeof content === 'string') b.textContent = content; else b.appendChild(content);
      row.appendChild(b);
      imsgThread.appendChild(row);
      scrollChatToBottom();
    }

    function botSay(content) {
      return new Promise((resolve) => {
        const typingRow = document.createElement('div');
        typingRow.className = 'flex justify-start pl-1';
        typingRow.innerHTML = `
          <div class="imsg-in-tail px-4 py-2.5 rounded-[18px] bg-[#e9e9eb] inline-flex items-center gap-1">
            <span class="typing-dot w-2 h-2 rounded-full bg-[#8e8e93]"></span>
            <span class="typing-dot w-2 h-2 rounded-full bg-[#8e8e93]"></span>
            <span class="typing-dot w-2 h-2 rounded-full bg-[#8e8e93]"></span>
          </div>`;
        imsgThread.appendChild(typingRow);
        scrollChatToBottom();
        setTimeout(() => { typingRow.remove(); addBubble(content, false); resolve(); }, 800);
      });
    }

    async function sendInquiry(message, email) {
      const key = SITE.formKey;
      if (!key || key === 'YOUR_ACCESS_KEY') return false;
      try {
        const r = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({ access_key: key, subject: 'New inquiry from your portfolio', from_name: 'Portfolio chat', name: email, email: email, message: message })
        });
        const j = await r.json();
        return !!j.success;
      } catch (err) { return false; }
    }

    function setPrompt(text) { imsgInput.placeholder = text; imsgInput.setAttribute('aria-label', text); }

    async function finishInquiry() {
      imsgInput.disabled = true;
      const ok = await sendInquiry(chatState.message, chatState.email);
      imsgInput.disabled = false;
      setPrompt('Type your message');
      chatState.step = 'message';
      if (ok) {
        await botSay(`Thanks for reaching out! Your message was sent, and ${SITE.firstName} will reply to ${chatState.email}.`);
      } else {
        const wrap = document.createElement('span');
        wrap.append('Sorry, that did not go through. Please email me directly at ');
        const a = document.createElement('a');
        a.href = 'mailto:' + SITE.links.email + '?subject=' + encodeURIComponent('Website inquiry') + '&body=' + encodeURIComponent(chatState.message + '\n\nFrom: ' + chatState.email);
        a.textContent = SITE.links.email; a.className = 'underline text-[#0053ad]';
        wrap.appendChild(a); wrap.append('.');
        await botSay(wrap);
      }
      imsgInput.focus();
    }

    inquiryForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const text = imsgInput.value.trim();
      if (!text || imsgInput.disabled) return;
      addBubble(text, true);
      imsgInput.value = '';
      updateSendButtonState();

      if (chatState.step === 'message') {
        chatState.message = text;
        if (chatState.email) { await finishInquiry(); return; }
        chatState.step = 'email';
        setPrompt('Your email address');
        imsgInput.setAttribute('inputmode', 'email');
        await botSay('Thanks! What email should I reply to?');
        imsgInput.focus();
      } else if (chatState.step === 'email') {
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(text)) {
          await botSay("Hmm, that email doesn't look right. Could you type it again?");
          imsgInput.focus();
          return;
        }
        chatState.email = text;
        imsgInput.removeAttribute('inputmode');
        await finishInquiry();
      }
    });
  
