export interface Project {
  id: string;
  number: string;
  title: string;
  tagline: string;
  category: 'Digital Experiences' | 'E-Commerce' | 'Editorial Platform';
  deliverables: string[];
  year: string;
  client: string;
  isStudioConcept: boolean;
  accentColor: string;
  bgTone: string;
  image: string;
  image400?: string;
  image640?: string;
  image800?: string;
  imagePosition?: string;
  secondaryImage: string;
  secondaryImage400?: string;
  secondaryImage640?: string;
  secondaryImage800?: string;
  secondaryImagePosition?: string;
  overview: string;
  challenge: string;
  solution: string;
  result?: string;
  metrics: { label: string; value: string }[];
  technologies: string[];
  livePreviewUrl?: string;
  features: string[];
}

export const PROJECTS: Project[] = [
  {
    id: 'featured-mag',
    number: '01',
    title: 'The Featured Magazine',
    tagline: 'Dual-Edition Digital Media & Brand Storytelling Platform',
    category: 'Editorial Platform',
    deliverables: ['Next.js Editorial Platform', 'Dual-Edition Switcher', 'Story Carousel & Search', 'Paginated Archive'],
    year: '2026',
    client: 'thefeaturedmag.com',
    isStudioConcept: false,
    accentColor: '#e8002d',
    bgTone: '#0b0c10',
    image: '/products/featuredmag_primary.webp',
    image400: '/products/featuredmag_primary_400.webp',
    image800: '/products/featuredmag_primary_800.webp',
    imagePosition: 'center top',
    secondaryImage: '/products/featuredmag_primary.webp',
    secondaryImage400: '/products/featuredmag_primary_400.webp',
    secondaryImage800: '/products/featuredmag_primary_800.webp',
    secondaryImagePosition: 'center center',
    overview: 'Built the web platform for The Featured Magazine—combining The Featured NOW (brands & narratives) and The Featured Business into one fast editorial reading experience.',
    challenge: 'Publishing two distinct editorial editions with rich imagery, story search, reading times, and reader submissions without sluggish page loads.',
    solution: 'Engineered a Next.js platform featuring an interactive exhibition-room edition switcher, 7-story carousel with save/share actions, full story search, and paginated archives.',
    metrics: [
      { label: 'Project Status', value: 'Live Production' },
      { label: 'Editions', value: 'NOW & Business' },
      { label: 'Frontend Stack', value: 'Next.js' },
    ],
    technologies: ['Next.js', 'React', 'WebP Srcsets', 'WOFF2 Fonts', 'Responsive Editorial UI'],
    livePreviewUrl: 'https://www.thefeaturedmag.com',
    features: [
      'Interactive cover switcher between The Featured NOW & The Featured Business',
      'Editorial story carousel with save, share, source attribution, and reading time',
      'Full story search, category browsing, and paginated article archive',
      'Reader submission & brand voting routes (/ideas, /vote, advertise)',
    ],
  },
  {
    id: 'atrocity',
    number: '02',
    title: 'ATROCITY™',
    tagline: 'Men’s Jewellery & Accessories E-Commerce Storefront',
    category: 'E-Commerce',
    deliverables: ['Custom Next.js Storefront', 'Category & Colour Filters', 'Slide-Out Cart & COD/bKash', 'Meta Pixel Events'],
    year: '2026',
    client: 'getatrocity.com',
    isStudioConcept: false,
    accentColor: '#e8002d',
    bgTone: '#0d0c0b',
    image: '/products/atrocity_primary.webp',
    image400: '/products/atrocity_primary_400.webp',
    image800: '/products/atrocity_primary_800.webp',
    imagePosition: 'center center',
    secondaryImage: '/products/atrocity_secondary.webp',
    secondaryImage400: '/products/atrocity_secondary_400.webp',
    secondaryImage800: '/products/atrocity_secondary_800.webp',
    secondaryImagePosition: 'center top',
    overview: 'Designed and built the online store for ATROCITY™ (@atrocity.bd), showcasing chains, layered medallions, bracelets, and statement rings with friction-free mobile shopping.',
    challenge: 'Instagram-driven apparel & accessories shoppers drop off quickly when product filtering, variant selection, and mobile checkout feel clunky.',
    solution: 'Built a fast dark/light Next.js storefront with category & colour filtering, sorting, grid/compact toggles, slide-out cart hydration, Meta Pixel tracking, and COD + bKash checkout.',
    metrics: [
      { label: 'Project Status', value: 'Live Storefront' },
      { label: 'Catalog Filters', value: 'Category & Colour' },
      { label: 'Checkout Flow', value: 'COD & bKash' },
    ],
    technologies: ['Next.js', 'Tailwind CSS', 'Meta Pixel', 'Theme Switcher', 'PWA Manifest'],
    livePreviewUrl: 'https://getatrocity.com',
    features: [
      'Category cards & multi-attribute colour/sort filtering across drops',
      'Quick add-to-cart, search drops modal, and 2-column / compact grid toggle',
      'Dark & light mode toggle with persistent preference',
      'Customer review strip, FAQ, and mobile-first checkout flow',
    ],
  },
  {
    id: 'drev',
    number: '03',
    title: 'DREV',
    tagline: 'Architectural Streetwear & Runway Lookbook Prototype',
    category: 'Digital Experiences',
    deliverables: ['Phased Runway Scroll', 'Web Audio Soundscape', 'Catalogue Raisonné', 'Tailoring Detail Modal'],
    year: '2026',
    client: 'Studio Concept Exploration',
    isStudioConcept: true,
    accentColor: '#e8002d',
    bgTone: '#050505',
    image: '/products/drev_primary.webp',
    image400: '/products/drev_primary_400.webp',
    image640: '/products/drev_primary_640.webp',
    image800: '/products/drev_primary_800.webp',
    imagePosition: 'center center',
    secondaryImage: '/products/drev_secondary.webp',
    secondaryImage400: '/products/drev_secondary_400.webp',
    secondaryImage640: '/products/drev_secondary_640.webp',
    secondaryImage800: '/products/drev_secondary_800.webp',
    secondaryImagePosition: 'center top',
    overview: 'Concept project exploring an editorial runway experience with macro fabric inspection and interactive product lookbooks.',
    challenge: 'Luxury fashion lookbooks often rely on static PDFs instead of interactive web storytelling.',
    solution: 'Prototyped a phased scroll presentation in Next.js and Framer Motion with optional Web Audio effects and interactive garment inspection.',
    result: 'Concept project — exploratory studio build demonstrating luxury storefront motion.',
    metrics: [
      { label: 'Project Type', value: 'Concept Project' },
      { label: 'Presentation', value: '4-Phase Scroll' },
      { label: 'Audio Engine', value: 'Web Audio' },
      { label: 'Frontend Stack', value: 'Next.js' },
    ],
    technologies: ['Next.js App Router', 'Tailwind CSS', 'Web Audio API', 'Framer Motion', 'TypeScript'],
    livePreviewUrl: 'https://cinematic-luxury-fashion-website.vercel.app',
    features: [
      'Kinetic 4-phase unrolling runway layout',
      'Construction detail modal for fabric macro views',
      'Interactive catalogue filtering and sort controls',
      'Optional ambient Web Audio synthesis toggle',
    ],
  },
  {
    id: 'apex-fitness',
    number: '04',
    title: 'APEX Fitness',
    tagline: 'Athletic Training Club & Trial Booking Concept',
    category: 'Digital Experiences',
    deliverables: ['Athletic Art Direction', 'Class Selector UI', 'Membership Tier Matrix', 'Trial Funnel UI'],
    year: '2026',
    client: 'Studio Concept Exploration',
    isStudioConcept: true,
    accentColor: '#e8002d',
    bgTone: '#08080c',
    image: '/products/apex_primary.webp',
    image400: '/products/apex_primary_400.webp',
    image640: '/products/apex_primary_640.webp',
    image800: '/products/apex_primary_800.webp',
    secondaryImage: '/products/apex_secondary.webp',
    secondaryImage400: '/products/apex_secondary_400.webp',
    secondaryImage640: '/products/apex_secondary_640.webp',
    secondaryImage800: '/products/apex_secondary_800.webp',
    overview: 'Concept project built for local fitness clubs and booking businesses needing clear program paths and trial booking.',
    challenge: 'Gym and booking websites frequently bury schedules and pricing under cluttered widgets.',
    solution: 'Built a high-contrast React prototype pairing bold display typography with interactive training discipline tabs and tier comparisons.',
    result: 'Concept project — exploratory booking UX prototype for service businesses.',
    metrics: [
      { label: 'Project Type', value: 'Concept Project' },
      { label: 'Disciplines', value: '4 Programs' },
      { label: 'Membership Tiers', value: '3 Levels' },
      { label: 'Stack', value: 'React + Vite' },
    ],
    technologies: ['React 19', 'TypeScript', 'Tailwind CSS', 'Vite'],
    livePreviewUrl: 'https://premium-gym-website-design.vercel.app',
    features: [
      'Interactive training discipline switcher',
      'Transparent tiered membership comparison layout',
      'Streamlined trial session booking funnel UI',
    ],
  },
  {
    id: 'faro',
    number: '05',
    title: 'FARO',
    tagline: 'Artisanal Leather Goods Storefront Concept',
    category: 'E-Commerce',
    deliverables: ['Editorial Brand Showcase', 'Macro Product Views', 'Quick Drawer Cart', 'Storytelling Layout'],
    year: '2026',
    client: 'Studio Concept Exploration',
    isStudioConcept: true,
    accentColor: '#e8002d',
    bgTone: '#14110f',
    image: '/products/faro_primary.webp',
    image400: '/products/faro_primary_400.webp',
    image640: '/products/faro_primary_640.webp',
    image800: '/products/faro_primary_800.webp',
    secondaryImage: '/products/faro_secondary.webp',
    secondaryImage400: '/products/faro_secondary_400.webp',
    secondaryImage640: '/products/faro_secondary_640.webp',
    secondaryImage800: '/products/faro_secondary_800.webp',
    overview: 'Concept project showcasing handcrafted leather goods with warm editorial typography and mobile-first cart UX.',
    challenge: 'Conveying craft quality and material detail online without heavy 3D assets slowing down mobile browsers.',
    solution: 'Paired macro WebP imagery with a fast slide-out drawer cart and clean product detail views.',
    result: 'Concept project — exploratory e-commerce storefront prototype.',
    metrics: [
      { label: 'Project Type', value: 'Concept Project' },
      { label: 'Commerce Cart', value: 'Slide Drawer' },
      { label: 'Visual Focus', value: 'Macro WebP' },
      { label: 'Stack', value: 'Next.js' },
    ],
    technologies: ['React 19', 'Next.js', 'Tailwind CSS', 'TypeScript'],
    livePreviewUrl: 'https://farobd.vercel.app/home',
    features: [
      'Macro product detail zoom & dual-angle hover reveals',
      'Mobile-first slide-out cart drawer',
      'Clean workshop storytelling sections',
    ],
  },
  {
    id: 'aesthete',
    number: '06',
    title: 'AESTHETE',
    tagline: 'Minimalist Single-Surface Checkout Concept',
    category: 'E-Commerce',
    deliverables: ['Single-Page Checkout', 'Live Order Summary', 'Input Validation', 'Minimalist UI System'],
    year: '2026',
    client: 'Studio Concept Exploration',
    isStudioConcept: true,
    accentColor: '#e8002d',
    bgTone: '#0c0c10',
    image: '/products/aesthete_primary.webp',
    image400: '/products/aesthete_primary_400.webp',
    image640: '/products/aesthete_primary_640.webp',
    image800: '/products/aesthete_primary_800.webp',
    secondaryImage: '/products/aesthete_secondary.webp',
    secondaryImage400: '/products/aesthete_secondary_400.webp',
    secondaryImage640: '/products/aesthete_secondary_640.webp',
    secondaryImage800: '/products/aesthete_secondary_800.webp',
    overview: 'Concept project exploring distraction-free express checkout ergonomics for D2C brands.',
    challenge: 'Multi-page checkout forms create unnecessary friction on mobile screens.',
    solution: 'Built a single-surface checkout layout with live summary recalculation and instant field validation.',
    result: 'Concept project — exploratory checkout UX study.',
    metrics: [
      { label: 'Project Type', value: 'Concept Project' },
      { label: 'Checkout Layout', value: 'Single-Surface' },
      { label: 'Form UX', value: 'Instant Validation' },
      { label: 'Stack', value: 'React + Vite' },
    ],
    technologies: ['React 19', 'Tailwind CSS', 'Vite', 'TypeScript'],
    livePreviewUrl: 'https://aesthete-blush.vercel.app',
    features: [
      'Single-page express checkout architecture',
      'Live reactive order summary',
      'Clean minimalist typography',
    ],
  },
];

export const PROCESS_STEPS = [
  {
    step: '01',
    name: 'Discovery',
    phase: 'Goals, Offer & Architecture',
    duration: 'Day 1 – 2',
    tagline: 'Quick alignment on your customers, offer, and exact deliverables.',
    description:
      'We review your current site, target customers, and lead flow on a quick 15-minute call. You get a fixed-price scope, clear milestone dates, and zero hidden extras before work starts.',
    deliverables: ['15-Min Kickoff & Audit', 'Fixed-Price Scope', 'Page & AI Flow Map'],
    metrics: 'Clear Plan Before Day 2',
  },
  {
    step: '02',
    name: 'Design',
    phase: 'Mobile-First UI & Copy',
    duration: 'Day 2 – 4 (1–2 Wks Custom)',
    tagline: 'Conversion-focused layout tailored for Instagram & mobile traffic.',
    description:
      'We craft the visual hierarchy, CTA placement, and core messaging so visitors understand what you do and can book or message in seconds—reviewed at your first structured revision checkpoint.',
    deliverables: ['Mobile & Desktop UI', 'Conversion Copy Pass', 'Revision Round 1'],
    metrics: 'Interactive Preview',
  },
  {
    step: '03',
    name: 'Build',
    phase: 'Fast Code & AI Integration',
    duration: 'Day 4 – 6 (2–4 Wks Custom)',
    tagline: 'Clean React/Next.js build, checkout, voice agents & booking workflows.',
    description:
      'We build the production frontend, connect your forms, WhatsApp, booking calendar, e-commerce checkout, or 24/7 AI voice/chat agents, and tune mobile Core Web Vitals.',
    deliverables: ['Production Codebase', 'Booking / AI / Cart Setup', 'Mobile Speed Optimization'],
    metrics: 'Staging Link Review',
  },
  {
    step: '04',
    name: 'Launch',
    phase: 'Domain DNS, Tracking & Handover',
    duration: 'Day 7 (Final Milestone)',
    tagline: 'Live domain cutover, UTM analytics, and 100% code handover.',
    description:
      'Once you sign off on the final revision round, we connect your custom domain, verify SSL, test UTM attribution and form delivery, and hand over full repository and account ownership.',
    deliverables: ['Custom Domain & SSL', 'UTM & Analytics QA', '100% Code Handover'],
    metrics: 'Live & Client-Owned',
  },
];

export interface LegacyServiceItem {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  description: string;
  deliverables: string[];
  tech: string[];
  accent: string;
  timeline: string;
}

export const SERVICES: LegacyServiceItem[] = [
  {
    id: 'digital-experiences',
    number: '01',
    title: 'Websites & Digital Experiences',
    subtitle: 'Conversion-First Business Sites & Flagships',
    description: 'Fast, mobile-first websites engineered to convert Instagram and search visitors into booked calls.',
    deliverables: ['Responsive UI', 'Call Booking & WhatsApp CTAs', 'On-Page SEO & Sitemap', 'Code Handover'],
    tech: ['Next.js', 'React', 'Tailwind CSS', 'Cloudflare Workers'],
    accent: '#e8002d',
    timeline: '5–7 Days (Essential)',
  },
  {
    id: 'commerce',
    number: '02',
    title: 'E-Commerce Storefronts',
    subtitle: 'High-Velocity Online Stores & Checkout Flows',
    description: 'Custom storefronts with smooth mobile filtering, slide-out carts, and Stripe/local payment support.',
    deliverables: ['Custom Storefront UI', 'Product Filters & Cart', 'Meta Pixel & UTM Events', 'Checkout Integration'],
    tech: ['Next.js', 'Shopify Storefront API', 'Stripe', 'Tailwind CSS'],
    accent: '#e8e2d6',
    timeline: '3–5 Weeks',
  },
  {
    id: 'voice-intelligence',
    number: '03',
    title: 'AI Voice Agents & Automations',
    subtitle: '24/7 Receptionists, Booking Bots & Lead Qualification',
    description: 'Human-sounding phone receptionists and chat bots that capture leads, qualify inquiries, and book slots automatically.',
    deliverables: ['24/7 AI Receptionist', 'Appointment Booking Bot', 'Lead Qualification', 'CRM & WhatsApp Sync'],
    tech: ['OpenAI / Claude API', 'Twilio / WebRTC', 'Cal.com', 'Webhooks'],
    accent: '#e8002d',
    timeline: '1–3 Weeks',
  },
];
