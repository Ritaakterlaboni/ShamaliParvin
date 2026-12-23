export const SITE_META = {
  name: "Shamali Parvin",
  role: "Digital Marketing Expert & Performance Strategist",
  tagline:
    "Helping ambitious brands scale organic visibility, high-ROAS paid acquisition, Shopify conversions, and server-side analytics accuracy.",
  location: "Dhaka & Remote Worldwide",
  email: "shamaliparvin.bd@gmail.com",
  availability: "Available for Q1 2027 growth partnerships",
  socials: [
    { label: "LinkedIn", href: "https://linkedin.com/in/shamaliparvin", handle: "/in/shamaliparvin" },
    { label: "X / Twitter", href: "https://x.com/shamaliparvin", handle: "@shamaliparvin" },
    { label: "Instagram", href: "https://instagram.com/shamaliparvin", handle: "@shamaliparvin" },
    { label: "Facebook", href: "https://facebook.com/shamaliparvin", handle: "/shamaliparvin" },
  ],
};

export const HERO_CHANNELS = [
  "AI-Powered SEO",
  "Google Ads",
  "Meta Paid Social",
  "Shopify Growth",
  "GA4 & Server-Side CAPI",
];

export const HERO_SLIDES = [
  {
    id: "slide-1",
    image: "/images/hero/hero-1.png",
    alt: "Omnichannel digital marketing performance dashboard showing SEO, Google Ads, and Server-Side CAPI",
    eyebrow: "01 / Full-Funnel Growth",
    headline: "Aligning search intent, paid media, and conversion architecture.",
    caption: "Every campaign is engineered for measurable revenue, not vanity clicks.",
  },
  {
    id: "slide-2",
    image: "/images/hero/hero-2.png",
    alt: "Dark mode analytics console displaying GA4, Google Tag Manager, and first-party attribution telemetry",
    eyebrow: "02 / First-Party Analytics",
    headline: "Resilient GA4 & server-side tracking built for modern attribution.",
    caption: "Higher signal match quality across Meta CAPI and Google Enhanced Conversions.",
  },
  {
    id: "slide-3",
    image: "/images/hero/hero-3.png",
    alt: "High-converting Shopify e-commerce storefront paired with paid social campaign optimization",
    eyebrow: "03 / E-Commerce & Paid Social",
    headline: "High-converting Shopify stores fueled by creative ad testing.",
    caption: "Turning paid social discovery into profitable, repeatable checkout flows.",
  },
];

// EDITABLE PLACEHOLDER STATS — Replace these target values and labels with your verified real numbers.
export const COUNTER_STATS = [
  {
    id: "campaigns",
    target: 120,
    suffix: "+",
    label: "Campaigns Managed",
    sublabel: "Google Ads & Paid Social",
  },
  {
    id: "clients",
    target: 45,
    suffix: "+",
    label: "Clients Served",
    sublabel: "E-Commerce & B2B Brands",
  },
  {
    id: "projects",
    target: 85,
    suffix: "+",
    label: "Projects Completed",
    sublabel: "SEO, Shopify & Tracking",
  },
  {
    id: "experience",
    target: 5,
    suffix: "+",
    label: "Years Experience",
    sublabel: "Performance & Analytics",
  },
];

export const ABOUT_DATA = {
  portrait: "/images/profile/profile.png",
  portraitAlt: "Portrait of Shamali Parvin, Digital Marketing Expert & Performance Strategist",
  intro:
    "I’m Shamali Parvin — a performance-focused digital marketing strategist helping e-commerce and growth-stage brands turn search demand, paid media, and clean conversion data into predictable revenue.",
  story:
    "Great marketing fails when acquisition and measurement live in silos. I bridge creative strategy with technical execution—combining AI-powered SEO, Google and Meta ad scaling, Shopify storefront optimization, and server-side conversion tracking so every dollar of ad spend is accurately attributed and compounded.",
  principles: [
    "Clean first-party tracking and server-side CAPI come before aggressive ad scaling.",
    "SEO and paid acquisition work best when mapped to buyer intent, not guesswork.",
    "Conversion rate optimization turns existing traffic into your highest-margin channel.",
  ],
};

export const SERVICES = [
  {
    id: "ai-seo",
    number: "01",
    icon: "SearchCheck",
    title: "AI-Powered SEO & Content Strategy",
    description:
      "Data-driven technical SEO audits, AI-assisted semantic topic clusters, search-intent mapping, and authority content workflows engineered to grow qualified organic traffic.",
    deliverables: ["Technical SEO", "AI Content Clusters", "On-Page & Schema"],
  },
  {
    id: "social-media",
    number: "02",
    icon: "Megaphone",
    title: "Social Media Marketing & Paid Campaigns",
    description:
      "Full-funnel Meta, Instagram, TikTok, and LinkedIn campaigns built around structured creative testing, audience segmentation, and high-intent retargeting.",
    deliverables: ["Meta & TikTok Ads", "Creative Testing", "Retargeting Funnels"],
  },
  {
    id: "google-ads",
    number: "03",
    icon: "Target",
    title: "Advanced Google Ads & Performance Marketing",
    description:
      "Profit-focused Search, Google Shopping, Performance Max, and YouTube campaigns powered by intent-segmented bidding, feed optimization, and negative-keyword control.",
    deliverables: ["Search & Shopping", "Performance Max", "ROAS Optimization"],
  },
  {
    id: "shopify-ecommerce",
    number: "04",
    icon: "ShoppingBag",
    title: "E-commerce & Shopify Store Development",
    description:
      "Conversion-ready Shopify storefronts, fast mobile product pages, bundle and upsell architecture, and streamlined checkouts built to lift AOV and conversion rate.",
    deliverables: ["Shopify Store Setup", "CRO Product Pages", "Checkout & AOV"],
  },
  {
    id: "web-analytics",
    number: "05",
    icon: "BarChart3",
    title: "Web Analytics & Conversion Tracking",
    description:
      "End-to-end Google Analytics 4 (GA4), Google Tag Manager, e-commerce datalayer schemas, and executive Looker Studio reporting for clear attribution.",
    deliverables: ["GA4 & GTM Setup", "Datalayer Events", "Looker Dashboards"],
  },
  {
    id: "server-side-capi",
    number: "06",
    icon: "Server",
    title: "Server-Side Tracking & Conversion API Integration",
    description:
      "Resilient server-side GTM, Meta Conversion API (CAPI), and Google Enhanced Conversions pipelines that recover lost browser signals and sharpen ad optimization.",
    deliverables: ["Server-Side GTM", "Meta CAPI", "Enhanced Conversions"],
  },
];

export const PORTFOLIO_CATEGORIES = [
  { key: "all", label: "All Work", filter: "all" },
  { key: "seo", label: "SEO & Content", filter: ".cat-seo" },
  { key: "ads", label: "Paid Ads", filter: ".cat-ads" },
  { key: "shopify", label: "Shopify & CRO", filter: ".cat-shopify" },
  { key: "analytics", label: "Analytics & CAPI", filter: ".cat-analytics" },
];

export const PROJECTS = [
  {
    slug: "ai-seo-organic-growth-blueprint",
    title: "AI-Powered SEO & Topic Authority System",
    category: "seo",
    categoryLabel: "SEO & Content",
    filterClasses: "cat-seo",
    year: "2026",
    client: "Illustrative Case Study · D2C Skincare",
    role: "Lead SEO & Content Strategist",
    timeline: "12 Weeks",
    image: "/images/portfolio/portfolio-1.png",
    summary:
      "Structured semantic content clusters, technical crawl cleanup, and AI-assisted editorial briefs built to capture non-branded commercial search demand.",
    challenge:
      "High dependency on paid ads meant rising acquisition costs whenever ad auctions tightened, while organic blog content lacked commercial search intent.",
    solution:
      "Mapped high-intent keyword clusters, rebuilt internal linking architecture, deployed product schema markup, and standardized AI-assisted content optimization workflows.",
    metrics: [
      { label: "Focus Area", value: "Technical SEO" },
      { label: "Content System", value: "Topic Clusters" },
      { label: "Search Intent", value: "Commercial" },
    ],
    stack: ["AI Content Workflows", "Technical SEO", "Schema Markup", "Google Search Console"],
    liveUrl: "#contact",
    repoUrl: "#services",
  },
  {
    slug: "paid-social-roas-scaling-framework",
    title: "Full-Funnel Paid Social & Creative Testing",
    category: "ads",
    categoryLabel: "Paid Ads",
    filterClasses: "cat-ads",
    year: "2026",
    client: "Illustrative Case Study · Apparel Brand",
    role: "Paid Social Strategist",
    timeline: "Ongoing Retainer",
    image: "/images/portfolio/portfolio-2.png",
    summary:
      "Modular Meta and TikTok paid social acquisition engine pairing weekly creative hook testing with dynamic catalog retargeting.",
    challenge:
      "Ad fatigue and broad untargeted boosting caused erratic CPMs and inconsistent return on ad spend across seasonal launches.",
    solution:
      "Implemented a 3-tier prospecting-to-retention campaign architecture with structured UGC hook testing, catalog DPA feeds, and exclusion rules.",
    metrics: [
      { label: "Primary Channels", value: "Meta & TikTok" },
      { label: "Creative Cadence", value: "Weekly Sprints" },
      { label: "Funnel Structure", value: "3-Stage" },
    ],
    stack: ["Meta Ads Manager", "TikTok Ads", "Dynamic Product Ads", "Creative Testing"],
    liveUrl: "#contact",
    repoUrl: "#services",
  },
  {
    slug: "google-ads-search-pmax-architecture",
    title: "Advanced Google Ads & Performance Max",
    category: "ads",
    categoryLabel: "Paid Ads",
    filterClasses: "cat-ads",
    year: "2026",
    client: "Illustrative Case Study · Home & Living",
    role: "Performance Marketing Lead",
    timeline: "10 Weeks",
    image: "/images/portfolio/portfolio-3.png",
    summary:
      "High-intent Google Search and segmented Performance Max shopping campaigns engineered around margin-based bidding and clean feed data.",
    challenge:
      "All-in-one PMax campaigns cannibalized branded search terms and overspent on low-margin SKUs.",
    solution:
      "Separated brand vs. non-brand search intent, enriched Merchant Center product titles, segmented asset groups by margin tier, and layered negative-keyword guardrails.",
    metrics: [
      { label: "Campaign Mix", value: "Search + PMax" },
      { label: "Feed Strategy", value: "Margin-Tiered" },
      { label: "Bidding Signal", value: "Value-Based" },
    ],
    stack: ["Google Ads", "Merchant Center", "Performance Max", "Enhanced Conversions"],
    liveUrl: "#contact",
    repoUrl: "#services",
  },
  {
    slug: "shopify-storefront-cro-revamp",
    title: "Shopify Store Development & CRO Architecture",
    category: "shopify",
    categoryLabel: "Shopify & CRO",
    filterClasses: "cat-shopify",
    year: "2025",
    client: "Illustrative Case Study · Wellness E-Commerce",
    role: "Shopify & CRO Specialist",
    timeline: "8 Weeks",
    image: "/images/portfolio/portfolio-4.png",
    summary:
      "Conversion-focused Shopify storefront featuring mobile-first product pages, tiered bundle upsells, and frictionless slide-out cart progression.",
    challenge:
      "Paid traffic arrived on slow, cluttered product pages with weak trust signals and no structured average-order-value incentives.",
    solution:
      "Streamlined Shopify theme sections, placed clear benefit proof above the fold, added one-click bundle/tier selectors, and optimized checkout speed.",
    metrics: [
      { label: "Platform", value: "Shopify" },
      { label: "Core Goal", value: "CVR & AOV Lift" },
      { label: "Mobile UX", value: "Thumb-First" },
    ],
    stack: ["Shopify", "Liquid Customization", "CRO Testing", "Cart Upsell Flows"],
    liveUrl: "#contact",
    repoUrl: "#services",
  },
  {
    slug: "ga4-gtm-attribution-reporting-hub",
    title: "GA4 & Multi-Channel Conversion Tracking",
    category: "analytics",
    categoryLabel: "Analytics & CAPI",
    filterClasses: "cat-analytics",
    year: "2025",
    client: "Illustrative Case Study · Multi-Channel Retail",
    role: "Web Analytics Architect",
    timeline: "4 Weeks",
    image: "/images/portfolio/portfolio-5.png",
    summary:
      "Clean GA4 e-commerce datalayer specification, Google Tag Manager governance, and automated Looker Studio performance reporting.",
    challenge:
      "Duplicate purchase firing and broken UTM parameters caused major discrepancies between Shopify backend revenue and ad platform dashboards.",
    solution:
      "Audited and rebuilt the complete GTM event container with deduplicated transaction IDs, standardized UTM taxonomy, and unified channel reporting.",
    metrics: [
      { label: "Measurement", value: "GA4 + GTM" },
      { label: "Reporting", value: "Looker Studio" },
      { label: "Data Hygiene", value: "Deduplicated" },
    ],
    stack: ["Google Analytics 4", "Google Tag Manager", "Datalayer Spec", "Looker Studio"],
    liveUrl: "#contact",
    repoUrl: "#services",
  },
  {
    slug: "server-side-gtm-meta-capi-pipeline",
    title: "Server-Side Tracking & Meta CAPI Integration",
    category: "analytics",
    categoryLabel: "Analytics & CAPI",
    filterClasses: "cat-analytics cat-shopify",
    year: "2026",
    client: "Illustrative Case Study · Growth E-Commerce",
    role: "Tracking & Attribution Specialist",
    timeline: "3 Weeks",
    image: "/images/portfolio/portfolio-6.png",
    summary:
      "First-party server-side GTM container integrating Meta Conversion API and Google Enhanced Conversions for maximum event match quality.",
    challenge:
      "iOS privacy changes and browser ad-blockers stripped conversion signals, weakening Meta and Google automated bidding algorithms.",
    solution:
      "Deployed a custom-domain server-side GTM endpoint with hashed first-party customer parameters, browser-to-server event deduplication, and real-time diagnostics.",
    metrics: [
      { label: "Architecture", value: "Server-Side GTM" },
      { label: "Ad Signals", value: "Meta CAPI" },
      { label: "Google Signal", value: "Enhanced Conv." },
    ],
    stack: ["Server-Side GTM", "Meta Conversion API", "Enhanced Conversions", "Stape / Cloud"],
    liveUrl: "#contact",
    repoUrl: "#services",
  },
];

export const AWARDS = [
  {
    id: "award-1",
    image: "/images/awards/award-1.png",
    badge: "Certification 01",
    title: "Professional Diploma in Digital Marketing",
    issuer: "Official certification credential",
    year: "Verified",
  },
  {
    id: "award-2",
    image: "/images/awards/award-2.png",
    badge: "Certification 02",
    title: "Professional SEO Certification",
    issuer: "Official certification credential",
    year: "Verified",
  },
  {
    id: "award-3",
    image: "/images/awards/award-3.png",
    badge: "Certification 03",
    title: "Google Analytics Certification in Web Analytics & Data Measurement",
    issuer: "Official certification credential",
    year: "Verified",
  },
   {
    id: "award-4",
    image: "/images/awards/award-4.png",
    badge: "Certification 04",
    title: "Google Ads Display Advertising Certification – Google",
    issuer: "Official certification credential",
    year: "Verified",
  },
  {
    id: "award-5",
    image: "/images/awards/award-5.png",
    badge: "Certification 05",
    title: "Digital Marketing Certification",
    issuer: "Official certification credential",
    year: "Verified",
  },
   {
    id: "award-6",
    image: "/images/awards/award-6.png",
    badge: "Certification 06",
    title: "AI Powered Performance Ads Certification",
    issuer: "Official certification credential",
    year: "Verified",
  },
];

export const EXPERIENCE = [
  {
    period: "2024 — Present",
    role: "Digital Marketing Strategist & Performance Consultant",
    company: "Independent Growth Practice",
    location: "Remote / Global",
    summary:
      "Partnering with D2C e-commerce and service brands to architect AI-powered SEO roadmaps, Google & Meta ad systems, Shopify stores, and server-side tracking.",
  },
  {
    period: "2022 — 2024",
    role: "Performance Marketing & Analytics Specialist",
    company: "Growth Media Collective",
    location: "Remote",
    summary:
      "Managed multi-channel paid acquisition across Google Search, Shopping, and Meta Ads while standardizing GA4, GTM, and Conversion API attribution setups.",
  },
  {
    period: "2020 — 2022",
    role: "SEO & E-Commerce Marketing Coordinator",
    company: "Digital Commerce Studio",
    location: "Dhaka / Hybrid",
    summary:
      "Executed technical SEO audits, content optimization, and Shopify product-page conversion improvements for growing online storefronts.",
  },
];

export const TOOLKIT = [
  {
    group: "Paid Acquisition",
    items: ["Google Ads", "Performance Max", "Meta Ads Manager", "TikTok Ads"],
  },
  {
    group: "SEO & Content",
    items: ["AI SEO Workflows", "Semrush", "Ahrefs", "Google Search Console"],
  },
  {
    group: "Analytics & Server-Side",
    items: ["Google Analytics 4", "Server-Side GTM", "Meta Conversion API", "Looker Studio"],
  },
  {
    group: "E-Commerce & CRO",
    items: ["Shopify", "Product Page CRO", "Merchant Center", "Microsoft Clarity"],
  },
];

export const TESTIMONIALS = [
  {
    id: "maya-ellis",
    name: "Maya Ellis",
    title: "Marketing Manager, Northline Studio",
    rating: 5,
    review: "The team understood our goals and delivered a clean, easy-to-use website.",
    photo: "/images/testimonials/maya-ellis.jpg",
  },
  {
    id: "daniel-reed",
    name: "Daniel Reed",
    title: "Founder, Cedar Works",
    rating: 5,
    review: "The process was smooth, and the final design was exactly what we needed.",
    photo: "/images/testimonials/daniel-reed.jpg",
  },
  {
    id: "sofia-bennett",
    name: "Sofia Bennett",
    title: "Project Lead, Harbor Creative",
    rating: 4,
    review: "The team communicated clearly and made the revisions quickly.",
    photo: "/images/testimonials/sofia-bennett.jpg",
  },
];
