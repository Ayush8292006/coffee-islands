export const BRAND = {
  name: 'Coffee Island India',
  shortName: 'Coffee Island',
  logoUrl:
    'https://coffeeisland.in/cdn/shop/files/logo-coffeeisland.png?v=1731495155',
  storeHeroUrl:
    'https://coffeeisland.in/cdn/shop/files/ci-store-cropped_3906cf11-6dde-42dc-b723-2bc47272106e.jpg?v=1738053441',
  handsBeansUrl:
    'https://coffeeisland.in/cdn/shop/t/6/assets/grindery2_bg.jpg?v=34220814001634547131751950536',
  tagline: 'Every Coffee Tells a Story',
  announcement: 'SIP. SAVE. REPEAT. | 15% OFF ON RETAIL  •  Free shipping above ₹599',
  freeShippingThreshold: 599,
  established: 'EST. 1999 — GREECE / INDIA',
};

export const NAVIGATION = {
  left: [
    { label: 'Menu', to: '/shop' },
    { label: 'Cafes', to: '/cafes' },
    { label: 'App', to: '/#app-loyalty' },
  ],
  right: [
    { label: 'Loyalty', to: '/#app-loyalty' },
    { label: 'About Us', to: '/about' },
    { label: 'Talk to Us', to: '/cafes#contact' },
  ],
};

export const HERO_CONTENT = {
  eyebrow: 'EST. 1999 — EUROPEAN SPECIALTY ROASTERY',
  headlineLine1: 'A Tale of',
  headlineItalic: 'Two',
  headlineLine2: 'Traditions.',
  subcopy: 'European coffee craft since 1999. Now brewing in India.',
  primaryCta: { label: 'Shop Coffee', to: '/shop' },
  secondaryCta: { label: 'Find a Cafe', to: '/cafes' },
  bottomRight: 'Greece · India · 10 more countries',
};

export const MARQUEE_ITEMS = [
  'Freshly Roasted',
  'Single Estate',
  'Global Blends',
  'Since 1999',
  'Sip. Save. Repeat',
];

export const STORY_CONTENT = {
  sectionNumber: '01',
  sectionLabel: '01 — OUR STORY',
  stickyYear: '1999',
  stickyCaption: 'PATRAS, GREECE → INDIA',
  heading: 'A Tale of Two Traditions',
  paragraphs: [
    "Since 1999, Coffee Island has crafted excellence in European coffee. Now in India, we're blending our 25-year legacy with India's rich coffee heritage.",
    "We're creating spaces where tradition meets innovation. Great coffee isn't just about the perfect brew — it's about bringing people together, one exceptional cup at a time.",
    "Join us in crafting tomorrow's coffee culture.",
  ],
  stats: [
    { value: 1999, suffix: '', label: 'Founded in Patras, Greece', isYear: true },
    { value: 25, suffix: '+', label: 'Years of European Roasting Legacy' },
    { value: 12, suffix: '', label: 'Countries Around the World' },
    { value: 8, suffix: '', label: 'Cafés Brewing Across India' },
  ],
};

export const GLOBAL_COUNTRIES = [
  { name: 'Greece', note: 'Origin · 1999' },
  { name: 'Cyprus', note: 'Mediterranean' },
  { name: 'UK', note: 'London' },
  { name: 'Canada', note: 'North America' },
  { name: 'Dubai', note: 'Middle East' },
  { name: 'Switzerland', note: 'Europe' },
  { name: 'Romania', note: 'Europe' },
  { name: 'Egypt', note: 'North Africa' },
  { name: 'Spain', note: 'Europe' },
  { name: 'Iraq', note: 'Middle East' },
  { name: 'France', note: 'Europe' },
  { name: 'India', note: 'Now here.', highlight: true },
];

export const COMPANY_INFO = {
  legalName: 'Vita Nova Spark Private Limited',
  address:
    'Upper Ground Floor, Plot No 273, Quattro Iconic, Udyog Vihar Phase 2, Sector 20, Gurugram, Haryana 122016',
  cin: 'U55101HR2024PTC130702',
  email: 'care@coffeeisland.in',
  copyright: '© 2026 Coffee Island',
};

export const SOCIAL_LINKS = [
  { name: 'Instagram', handle: '@coffee.island.in', href: 'https://www.instagram.com/coffee.island.in/' },
  { name: 'Facebook', handle: 'Coffee Island India', href: 'https://www.facebook.com/' },
  { name: 'X', handle: '@Coffeeisland_IN', href: 'https://x.com/Coffeeisland_IN' },
  { name: 'LinkedIn', handle: 'Coffee Island India', href: 'https://www.linkedin.com/' },
];

export const FOOTER_COLUMNS = {
  shop: [
    { label: 'Beans & Powders', to: '/shop?category=Beans+%26+Powders' },
    { label: 'Gift Hampers', to: '/shop?category=Gift+Hamper' },
    { label: 'Merchandise', to: '/shop?category=Merchandise' },
    { label: 'Snacks & Chocolate', to: '/shop?category=Chocolate' },
    { label: 'All Products', to: '/shop' },
  ],
  company: [
    { label: 'History', to: '/about#history' },
    { label: 'Philosophy', to: '/about#philosophy' },
    { label: 'Sustainability', to: '/about#sustainability' },
    { label: 'Blog', to: '/about#story' },
    { label: 'News', to: '/about#history' },
  ],
  policies: [
    { label: 'FAQs', to: '/about#faq' },
    { label: 'Terms of Use', to: '/about#policies' },
    { label: 'Privacy Policy', to: '/about#policies' },
    { label: 'Return & Refund', to: '/about#policies' },
    { label: 'Shipping Policy', to: '/about#policies' },
  ],
  stores: [
    { label: 'Delhi NCR (3)', to: '/cafes?city=Delhi+NCR' },
    { label: 'Mumbai (3)', to: '/cafes?city=Mumbai' },
    { label: 'Pune (2)', to: '/cafes?city=Pune' },
    { label: 'Global Presence (12)', to: '/#global-presence' },
  ],
};
