/* Default content + icon set. Every value here can be changed from the Admin panel. */
(function () {
  const W = 'https://aero-craft-solutions.lovable.app';
  const A = W + '/assets/';
  const L = W + '/__l5e/assets-v1/';

  window.AEC = window.AEC || {};

  AEC.icons = {
    bolt: '<polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>',
    rupee: '<path d="M6 4h12M6 9h12M6 14h5a5 5 0 0 0 0-10"/><path d="M10 14l7 7"/>',
    store: '<path d="M3 9l1-5h16l1 5"/><path d="M4 9v11h16V9"/><path d="M9 20v-6h6v6"/>',
    tools: '<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94z"/>',
    truck: '<rect x="1" y="3" width="15" height="13"/><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/>',
    shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',
    sun: '<circle cx="12" cy="12" r="5"/><path d="M12 1v2M12 21v2M4.2 4.2l1.4 1.4M18.4 18.4l1.4 1.4M1 12h2M21 12h2M4.2 19.8l1.4-1.4M18.4 5.6l1.4-1.4"/>',
    fan: '<circle cx="12" cy="12" r="2"/><path d="M12 10c0-4 1-7 4-7 3 0 3 4 0 6l-3 2M14 12c4 0 7 1 7 4 0 3-4 3-6 0l-2-3M12 14c0 4-1 7-4 7-3 0-3-4 0-6l3-2M10 12c-4 0-7-1-7-4 0-3 4-3 6 0l2 3"/>',
    check: '<path d="M20 6L9 17l-5-5"/>',
    star: '<polygon points="12 2 15 9 22 9.5 17 14.5 18.5 22 12 18 5.5 22 7 14.5 2 9.5 9 9 12 2"/>',
    home: '<path d="M3 11l9-8 9 8"/><path d="M5 10v10h14V10"/>',
    building: '<rect x="4" y="2" width="16" height="20"/><path d="M9 22v-4h6v4M8 6h.01M12 6h.01M16 6h.01M8 10h.01M12 10h.01M16 10h.01M8 14h.01M12 14h.01M16 14h.01"/>',
    leaf: '<path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.5 19 2c1 2 2 4.2 2 8 0 5.5-4.8 10-10 10z"/><path d="M2 21c0-3 1.9-5.4 5.1-6C9.5 14.5 12 13 13 12"/>',
    sparkle: '<path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9z"/>',
    phone: '<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.8 19.8 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.9.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',
    whatsapp: '<path d="M20.5 3.5a10 10 0 0 0-16.4 11L3 21l6.7-1.1a10 10 0 0 0 10.8-16.4z"/><path d="M8.6 8.8c.3-.8 1-1.2 1.4-1.1.4 0 .6.1.8.6.2.5.6 1.6.7 1.8.1.2.1.4 0 .6l-.5.7c-.2.2-.3.4-.1.7.3.6 1 1.5 2.1 2.2 1.3.9 2.1 1.1 2.5 1.2.3.1.5 0 .7-.2l.8-1c.2-.3.4-.3.7-.2l2 1c.3.1.5.2.5.4 0 .3-.2 1.1-.7 1.7-.5.6-1.4.9-2.2.9-.7 0-2.4-.3-4.3-1.4-2-1.2-3.5-3.1-4.3-4.6-.6-1.1-.5-2.1.1-3z"/>',
    pin: '<path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>',
    clock: '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
    arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    quote: '<path d="M7 7h4v4c0 3-1 5-4 6M15 7h4v4c0 3-1 5-4 6"/>'
  };
  AEC.iconNames = ['bolt','rupee','store','tools','truck','shield','sun','fan','check','star','home','building','leaf','sparkle'];

  AEC.defaults = {
    settings: {
      brandName: 'Abhishek Engineering Corporation',
      logo: 'assets/img/logo.png',
      favicon: '',
      phone: '+91 91630 71142',
      whatsapp: '919163071142',
      email: 'abhishekengineeringcorpn@gmail.com',
      address: '4, Bepari Tola Lane\nBehind Hind INOX Cinema\nChandni Chowk, Kolkata – 700072\nWest Bengal, India',
      hours: 'Mon – Sat · 10:30 AM – 7:30 PM',
      mapQuery: '4 Bepari Tola Lane, Chandni Chowk, Kolkata 700072',
      seoTitle: 'Abhishek Engineering Corporation — Fans & Solar Lighting, Kolkata',
      seoDescription: 'Kolkata\'s trusted manufacturer, distributor and supplier of ceiling fans, table & wall fans and solar lighting since 1994. Retail and wholesale from Chandni Chowk.',
      primary: '#1E3A8A',
      accent: '#2F5FD1'
    },
    promo: {
      active: true,
      text: 'Retail & wholesale since 1994 — visit our Chandni Chowk showroom or WhatsApp us for a quote.',
      linkText: 'Get a quote →',
      link: ''
    },
    announcement: {
      active: false,
      eyebrow: 'Limited Time',
      title: 'Seasonal Offer',
      message: 'Flat 10% off on all solar street lights this month. Mention this offer when you visit our Chandni Chowk showroom.',
      image: '',
      ctaText: 'Claim Offer on WhatsApp',
      ctaLink: '',
      expires: ''
    },
    hero: {
      eyebrow: 'Est. 1994 — Fans & Solar Lighting',
      line1: 'Cool by day.',
      line2: 'Bright by',
      accent: 'night.',
      sub: 'Abhishek Engineering Corporation is a Kolkata-based manufacturer, distributor and supplier of ceiling fans, table & wall fans and complete solar lighting solutions — for homes, businesses and projects across West Bengal.',
      cta1Text: 'Browse Products',
      cta1Link: '#products',
      cta2Text: 'WhatsApp Us',
      cta2Link: '',
      scrollCue: 'Scroll to see a day pass',
      stats: [
        { value: '30+', label: 'Years' },
        { value: '10K+', label: 'Customers' },
        { value: '15+', label: 'Brands' },
        { value: '100%', label: 'Genuine' }
      ]
    },
    story: {
      caption1: 'Silent motion, all day long.',
      caption2: 'The light that lasts, after dark.'
    },
    band: {
      eyebrow: 'Since 1994',
      title: 'One shop.',
      accent: 'Every hour of the day.',
      text: 'Fans that move air from morning till midnight, and solar lights that store the day\'s sun to shine through the night — Kolkata\'s trusted source for both, from Chandni Chowk.'
    },
    marquee: [
      { text: 'SINCE 1994' }, { text: 'CHANDNI CHOWK, KOLKATA' }, { text: 'FANS + SOLAR LIGHTING' },
      { text: 'RETAIL & WHOLESALE' }, { text: 'PAN-INDIA DELIVERY' }
    ],
    about: {
      eyebrow: 'About Us',
      title: 'Kolkata\'s trusted name for fans & solar lighting',
      accent: '— since 1994.',
      para1: 'For over 30 years, Abhishek Engineering Corporation has served Kolkata as a trusted manufacturer, distributor, wholesaler and supplier of fans and solar lighting solutions. Operating from the heart of the Chandni Chowk electrical market, we\'re known for quality products, competitive pricing and dependable service.',
      para2: 'Whether it\'s one ceiling fan for your home or 500 solar street lights for a township project, you get the right product at the right price, with proper warranty support.',
      image: A + 'about-snapshot-Bx2sfjwu.jpg',
      tag: 'Chandni Chowk · Kolkata',
      facts: [
        { t: 'Chandni Chowk', d: 'Operating from the heart of the electrical market' },
        { t: 'Manufacturer & Dealer', d: 'Retail counter and bulk supply, one roof' },
        { t: 'Since 1994', d: 'Three decades of trust across West Bengal' }
      ]
    },
    collections: {
      eyebrow: 'Collection Hub',
      title: 'Three ranges,',
      accent: 'one showroom.',
      lede: 'Solar illumination, commercial infrastructure lighting, and precision climate control — the three pillars stocked at Chandni Chowk.',
      items: [
        { kicker: 'Range 01', title: 'Solar Illumination', desc: 'Garden, decorative & landscape solar lighting.', image: A + 'cat-solar-garden-B88kJBrZ.jpg' },
        { kicker: 'Range 02', title: 'Commercial Lighting', desc: 'Street, flood & industrial-grade solar infrastructure.', image: A + 'cat-solar-flood-CMcge-HA.jpg' },
        { kicker: 'Range 03', title: 'Climate Control & Fans', desc: 'Ceiling, wall & designer fans built on copper windings.', image: A + 'product-decorative-eMwnBXVX.jpg' }
      ]
    },
    banner: {
      active: true,
      image: A + 'cat-solar-street-1BeYtC6B.jpg',
      eyebrow: 'Project Supply',
      title: 'Lighting an entire township? We\'ve done it.',
      text: 'From a single gate light to 500+ solar street lights in one project — one supplier, one price list, one warranty.',
      btnText: 'Request a project quote',
      btnLink: ''
    },
    products: {
      eyebrow: 'Product Categories',
      title: 'Fans & solar lighting,',
      accent: 'all under one roof.',
      lede: 'Standard, decorative and project-grade products from India\'s trusted brands — stocked at our Chandni Chowk showroom.',
      items: [
        { badge: 'Best Seller', image: A + 'product-ceiling-CXeR9xGa.jpg', category: 'Ceiling Fans', name: 'Premium Ceiling Fan', specs: '1200mm, 70W, 5-Star', desc: 'High-efficiency ceiling fan with copper winding for quiet, reliable year-round airflow.' },
        { badge: '', image: A + 'product-decorative-eMwnBXVX.jpg', category: 'Ceiling Fans', name: 'Decorative Designer Fan', specs: 'Integrated LED, Silent', desc: 'A statement ceiling fan with integrated LED lighting and a premium finish.' },
        { badge: '', image: A + 'cat-table-wall-DFLQB9G-.jpg', category: 'Table & Wall Fans', name: 'High-Speed Table Fan', specs: '400mm, 3-Speed', desc: 'Powerful, compact table fan with a copper motor and three speed settings.' },
        { badge: 'Featured', image: L + '6078f9d5-11a8-4dd6-8c0d-448c245a0dce/hhsol02.png', category: 'Solar Outdoor', name: 'HHSOL-02 Solar Gate Light', specs: '15W, 40 LEDs, Li-ion', desc: 'Solar gate light with replaceable Li-ion battery and 40 high-brightness LEDs.' },
        { badge: '', image: L + '9b101ffa-2be4-44f9-814b-9a706aba0c77/real-solar-motion-wall.png', category: 'Solar Outdoor', name: 'LS-100 Motion Sensor Wall Light', specs: '270° PIR, 3 modes, IP65', desc: 'Weatherproof solar wall light with 270° motion sensing and three lighting modes.' },
        { badge: '', image: A + 'cat-solar-street-1BeYtC6B.jpg', category: 'Solar Street Lighting', name: 'Solar LED Street Light', specs: '30W–120W, Auto dusk-dawn', desc: 'All-night solar street lighting for roads, societies and townships.' },
        { badge: '', image: A + 'cat-solar-flood-CMcge-HA.jpg', category: 'Solar Flood Lights', name: 'Solar Flood Light', specs: '50W–300W, Wide beam', desc: 'Commercial-grade solar flood lights for warehouses, factories and large open areas.' },
        { badge: '', image: L + '163a144c-7f21-4aaa-976c-4a88d0e735a2/real-solar-twoway-wall.png', category: 'Solar Outdoor', name: 'HHSOL-37 Two-Way Wall Light', specs: 'Up & down beam, IP65', desc: 'Two-way solar wall light that throws light up and down for gates and boundary walls.' }
      ]
    },
    spotlight: {
      eyebrow: 'Quality Spotlight',
      title: 'Engineered above the',
      accent: 'low-grade standard.',
      lede: 'A side-by-side look at the HHSOL-02 build against typical low-grade solar gate lights on the market.',
      image: L + '6078f9d5-11a8-4dd6-8c0d-448c245a0dce/hhsol02.png',
      colOurs: 'HHSOL-02',
      colTheirs: 'Low-grade alternative',
      rows: [
        { feature: 'Power output', ours: '15 W', theirs: '7 W' },
        { feature: 'Battery structure', ours: 'Replaceable Li-ion', theirs: 'Non-removable' },
        { feature: 'Colour modes', ours: '3 modes (warm / cool / RGB)', theirs: 'Single mode' },
        { feature: 'LED count', ours: '40 high-brightness LEDs', theirs: '20 LEDs' },
        { feature: 'Serviceability', ours: 'Field-replaceable parts', theirs: 'Sealed, disposable' }
      ]
    },
    why: {
      eyebrow: 'Why Choose AEC',
      title: '30 years on,',
      accent: 'customers keep coming back.',
      items: [
        { icon: 'bolt', title: 'Established 1994', text: '30+ years of trust in the Chandni Chowk electrical market — known names, dependable supply.' },
        { icon: 'rupee', title: 'Competitive Pricing', text: 'Best-in-market rates for both retail customers and wholesale / project buyers.' },
        { icon: 'store', title: 'Retail & Wholesale', text: 'From a single fan to truck-load orders — same genuine stock, same fair pricing.' },
        { icon: 'tools', title: 'Installation Support', text: 'Trained electrical partners for fan, solar street light and rooftop solar installation.' },
        { icon: 'truck', title: 'Fast Local Delivery', text: 'Quick dispatch across Kolkata, Howrah and West Bengal.' },
        { icon: 'shield', title: 'Warranty & Service', text: 'Full assistance with brand warranty claims — the AEC difference since 1994.' }
      ]
    },
    apps: {
      eyebrow: 'Applications',
      title: 'Products for',
      accent: 'every environment.',
      lede: 'From single-home installs to township-scale projects — the range fits residential, commercial and civic use cases.',
      items: [
        { icon: 'home', title: 'Homes', text: 'Ceiling fans, decorative solar wall & gate lights.' },
        { icon: 'store', title: 'Commercial', text: 'Office & shop lighting, wall & ceiling fans.' },
        { icon: 'building', title: 'Warehouses', text: 'Industrial-grade solar flood & street lights.' },
        { icon: 'tools', title: 'Factories', text: 'Heavy-duty fans and commercial LED lighting.' },
        { icon: 'leaf', title: 'Gardens', text: 'Pathway, landscape and decorative solar lights.' },
        { icon: 'bolt', title: 'Roads & Societies', text: 'Solar LED street lights for townships and roads.' },
        { icon: 'sparkle', title: 'Retail Spaces', text: 'Designer fans, showroom lighting & solar signs.' },
        { icon: 'sun', title: 'Rooftop Solar', text: 'Complete supply & installation for homes and business.' }
      ]
    },
    wholesale: {
      eyebrow: 'Wholesale & Project Supply',
      title: 'Bulk orders for builders,',
      accent: 'contractors & businesses.',
      lede: 'Dedicated pricing, project-grade product selection and timely delivery for residential projects, commercial sites and institutional buyers across Kolkata and West Bengal.',
      btn1Text: 'WhatsApp for Quote',
      btn2Text: 'Call now',
      stats: [
        { value: '500+', label: 'Solar lights / project' },
        { value: '30+', label: 'Years serving projects' },
        { value: 'Pan', label: 'India delivery' },
        { value: '24h', label: 'Quote turnaround' }
      ]
    },
    testimonials: {
      eyebrow: 'Customer Testimonials',
      title: 'Loved by homes &',
      accent: 'businesses in Kolkata.',
      items: [
        { quote: 'Sourced ceiling fans and solar street lights for our township project. Genuine stock, fair pricing and on-time site-wise delivery.', name: 'Rohit S.', role: 'Builder · Kolkata' },
        { quote: 'Bought decorative fans and garden solar lights for my new home. Great showroom in Chandni Chowk, very helpful staff.', name: 'Priya M.', role: 'Homeowner · Salt Lake' },
        { quote: 'Our regular supplier for fans and electrical items for years now. Reliable, honest and well-stocked.', name: 'Mahesh K.', role: 'Electrical Contractor' }
      ]
    },
    gallery: {
      eyebrow: 'Gallery',
      title: 'Showroom · Products ·',
      accent: 'Installations.',
      lede: 'Real installations across Kolkata and West Bengal — photographed at customer sites.',
      items: [
        { image: L + '75658136-7e5e-404e-99ec-a083de2e6254/real-solar-wall-1.jpg', tag: 'Solar' },
        { image: L + 'c2a7331a-bb7a-4b88-80a9-52ddea2f9c96/real-solar-deco-wall-1.png', tag: 'Solar' },
        { image: A + 'cat-solar-street-1BeYtC6B.jpg', tag: 'Street' },
        { image: A + 'about-snapshot-Bx2sfjwu.jpg', tag: 'Home' },
        { image: L + '163a144c-7f21-4aaa-976c-4a88d0e735a2/real-solar-twoway-wall.png', tag: 'Solar' },
        { image: A + 'cat-solar-garden-B88kJBrZ.jpg', tag: 'Garden' },
        { image: A + 'cat-solar-flood-CMcge-HA.jpg', tag: 'Flood' }
      ]
    },
    faq: {
      eyebrow: 'FAQ',
      title: 'Frequently asked',
      accent: 'questions.',
      lede: 'Can\'t find what you\'re looking for? Call us or send a WhatsApp — we usually reply within minutes.',
      items: [
        { q: 'Where is your showroom located?', a: 'We\'re at Chandni Chowk, the heart of Kolkata\'s electrical market — 4, Bepari Tola Lane, behind Hind INOX Cinema. Walk in Monday to Saturday, or WhatsApp us for directions.' },
        { q: 'Do you serve retail customers as well as wholesale buyers?', a: 'Yes — the same showroom stock and pricing applies whether you need one fan for your home or a bulk order for a project site.' },
        { q: 'Which fan and solar brands do you stock?', a: 'We stock a range of India\'s trusted fan and solar lighting brands, alongside our own manufactured lines. Ask us on WhatsApp for current brand availability.' },
        { q: 'Do you offer installation for solar lights and rooftop solar?', a: 'Yes, we work with trained electrical partners for fan, solar street light and rooftop solar installation across Kolkata and West Bengal.' },
        { q: 'Can I get a quote for a bulk / project order?', a: 'Send your requirement on WhatsApp and we typically turn around a project quote within 24 hours.' },
        { q: 'How long is the warranty?', a: 'Warranty terms follow the manufacturer\'s policy for each product, and we assist directly with any warranty claims.' }
      ]
    },
    contact: {
      eyebrow: 'Contact',
      title: 'Visit our',
      accent: 'Chandni Chowk showroom.',
      formTitle: 'Send us an enquiry',
      formNote: 'We usually reply the same day.'
    },
    footer: {
      blurb: 'Trusted manufacturers, wholesalers and suppliers of fans and solar lighting solutions in Kolkata since 1994.',
      categories: [
        { text: 'Ceiling Fans' }, { text: 'Table & Wall Fans' }, { text: 'Solar Street & Outdoor' },
        { text: 'Solar Garden & Decorative' }, { text: 'Solar Flood Lights' }, { text: 'Emergency & Portable' }
      ],
      copyright: '© 2026 Abhishek Engineering Corporation, Kolkata. All rights reserved.',
      tagline: 'Fans · Solar Lighting · Since 1994',
      instagram: '',
      facebook: '',
      youtube: ''
    }
  };
})();
