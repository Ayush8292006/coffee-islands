export const SHOP_CATEGORIES = [
  'All',
  'Gift Hamper',
  'Beans & Powders',
  'Ready to Drink',
  'Merchandise',
  'Snacks',
  'Beverages',
  'Food',
  'Chocolate',
];

export const COFFEE_COLLECTION_TABS = [
  { id: 'global-blends', label: 'Global Blends' },
  { id: 'single-estate', label: 'Single Estate' },
  { id: 'house-blend', label: 'House Blend' },
];

export const PRODUCTS = [
  // COFFEE COLLECTION — GLOBAL BLENDS
  {
    id: 'global-blend-ethiopia',
    slug: 'global-blend-ethiopia',
    name: 'Global Blend Ethiopia',
    collection: 'global-blends',
    category: 'Beans & Powders',
    origin: 'Ethiopia · High-Altitude Arabica',
    weight: '75g',
    price: 279,
    description:
      "Ethiopia's finest Arabica, handpicked from the birthplace of coffee. Floral aromatics layered with bright stone fruit and a delicate honeyed finish.",
    tastingNotes: ['Jasmine Blossom', 'Bergamot', 'White Peach', 'Wild Honey'],
    roastProfile: 'Medium-Light',
    altitude: '1,800 – 2,200 MASL',
    process: 'Washed & Sun-Dried',
    grindOptions: ['Whole Bean', 'Pour Over / V60', 'Espresso Fine', 'French Press Coarse', 'Channi / South Indian'],
    image:
      'https://coffeeisland.in/cdn/shop/files/GlobalBlendwithEthiopia_72e4777f-33eb-4e13-b1f4-abab220f842c.png?v=1732773491',
    featured: true,
    isCoffee: true,
    isPackCutout: true,
  },
  {
    id: 'global-blend-kenya',
    slug: 'global-blend-kenya',
    name: 'Global Blend Kenya',
    collection: 'global-blends',
    category: 'Beans & Powders',
    origin: 'Kenya · Central Highlands',
    weight: '75g',
    price: 279,
    description:
      "Kenya's renowned high-altitude Arabica beans. Vibrant blackcurrant acidity balanced by deep cacao richness and a crisp citrus linger.",
    tastingNotes: ['Blackcurrant', 'Blood Orange', 'Dark Cocoa', 'Brown Sugar'],
    roastProfile: 'Medium',
    altitude: '1,700 – 2,100 MASL',
    process: 'Kenyan Double Washed',
    grindOptions: ['Whole Bean', 'Pour Over / V60', 'Espresso Fine', 'French Press Coarse'],
    image:
      'https://coffeeisland.in/cdn/shop/files/GlobalBlendwithEthiopia_72e4777f-33eb-4e13-b1f4-abab220f842c.png?v=1732773491',
    accentNote: 'Kenyan AA Lot',
    featured: true,
    isCoffee: true,
    isPackCutout: true,
  },

  // COFFEE COLLECTION — SINGLE ESTATE
  {
    id: 'single-estate-ethiopia',
    slug: 'single-estate-ethiopia',
    name: 'Single Estate Ethiopia',
    collection: 'single-estate',
    category: 'Beans & Powders',
    origin: 'Ethiopia · Single Micro-Lot',
    weight: '75g',
    price: 649,
    description:
      'Unique single estate Arabica from the ancient birthplace of coffee. Small-lot micro-roasted in small batches for crystalline clarity and tea-like elegance.',
    tastingNotes: ['Orange Blossom', 'Apricot', 'Silky Cacao', 'Darjeeling Finish'],
    roastProfile: 'Light-Medium',
    altitude: '2,050 MASL',
    process: 'Natural Heirloom',
    grindOptions: ['Whole Bean', 'Pour Over / V60', 'Aeropress', 'Espresso Fine'],
    image:
      'https://coffeeisland.in/cdn/shop/files/GlobalBlendwithEthiopia_72e4777f-33eb-4e13-b1f4-abab220f842c.png?v=1732773491',
    accentNote: 'Micro-Lot Release',
    featured: true,
    isCoffee: true,
    isPackCutout: true,
  },
  {
    id: 'single-estate-kenya',
    slug: 'single-estate-kenya',
    name: 'Single Estate Kenya',
    collection: 'single-estate',
    category: 'Beans & Powders',
    origin: 'Kenya · 0.4% Global Harvest',
    weight: '75g',
    price: 649,
    description:
      'Arabica varieties from a country that grows just 0.4% of global coffee. Cultivated in red volcanic soil for unmistakable berry juiciness and winey structure.',
    tastingNotes: ['Red Currant', 'Hibiscus', 'Caramelized Fig', 'Bright Berry'],
    roastProfile: 'Medium-Light',
    altitude: '1,950 MASL',
    process: 'Washed SL28 & SL34',
    grindOptions: ['Whole Bean', 'Pour Over / V60', 'Aeropress', 'Espresso Fine'],
    image:
      'https://coffeeisland.in/cdn/shop/t/6/assets/grindery2_bg.jpg?v=34220814001634547131751950536',
    accentNote: 'Rare Single Estate',
    featured: true,
    isCoffee: true,
    isPackCutout: false,
  },

  // COFFEE COLLECTION — HOUSE BLEND
  {
    id: 'volcano-blend',
    slug: 'volcano-blend',
    name: 'Volcano Blend',
    collection: 'house-blend',
    category: 'Beans & Powders',
    origin: 'Signature House Roast',
    weight: '75g',
    price: 199,
    description:
      'An endless journey of exploration, a mission to find exceptional specialty-quality beans. Bold, velvety crema with roasted hazelnut and bittersweet dark chocolate.',
    tastingNotes: ['Dark Chocolate', 'Roasted Hazelnut', 'Molasses', 'Velvet Crema'],
    roastProfile: 'Medium-Dark',
    altitude: 'Multi-Origin Blend',
    process: 'Signature European Roast',
    grindOptions: ['Whole Bean', 'Espresso Fine', 'Moka Pot', 'French Press Coarse'],
    image:
      'https://coffeeisland.in/cdn/shop/t/6/assets/grindery2_bg.jpg?v=34220814001634547131751950536',
    accentNote: 'House Signature',
    featured: true,
    isCoffee: true,
    isPackCutout: false,
  },

  // FESTIVE GIFT HAMPERS (NEW ARRIVALS)
  {
    id: 'the-grand-utsav',
    slug: 'the-grand-utsav',
    name: 'The Grand Utsav – Luxury Gift Hamper',
    category: 'Gift Hamper',
    origin: 'Festive New Arrival',
    weight: 'Luxury Curated Box',
    price: 4999,
    description:
      'Our pinnacle celebration chest pairing Single Estate packs, artisanal roasted almond chocolate, spiced cashews, and matte Islander drinkware.',
    tastingNotes: ['Single Estate Coffee', 'Artisan Chocolate', 'Spiced Nuts', 'Matte Drinkware'],
    image:
      'https://coffeeisland.in/cdn/shop/files/Hamper-1-_Treasure-Box_bgremove_bbda4183-084a-4794-8c31-e321a4505534.png?v=1792667653',
    isHamper: true,
    isPackCutout: true,
    badge: 'Flagship Edition',
  },
  {
    id: 'the-festive-box',
    slug: 'the-festive-box',
    name: 'The Festive Box – Premium Celebration Hamper',
    category: 'Gift Hamper',
    origin: 'Festive New Arrival',
    weight: 'Premium Curated Box',
    price: 3999,
    description:
      'Designed for warm gatherings: signature Global Blends, hand-tempered chocolates, and gourmet café accompaniments presented in an heirloom keepsake box.',
    tastingNotes: ['Global Blends', 'Roasted Almond Bar', 'Masala Cashews', 'Keepsake Box'],
    image:
      'https://coffeeisland.in/cdn/shop/files/Hamper-1-_Treasure-Box_bgremove_bbda4183-084a-4794-8c31-e321a4505534.png?v=1792667653',
    isHamper: true,
    isPackCutout: true,
    badge: 'Celebration Edit',
  },
  {
    id: 'the-luxe-edition',
    slug: 'the-luxe-edition',
    name: 'The Luxe Edition – Curated Festive Hamper',
    category: 'Gift Hamper',
    origin: 'Festive New Arrival',
    weight: 'Curated Gift Set',
    price: 2999,
    description:
      'An understated European gifting ritual combining freshly roasted beans, artisanal treats, and Coffee Island essentials.',
    tastingNotes: ['Specialty Roast', 'Craft Chocolate', 'Gourmet Snack', 'Gift Wrapped'],
    image:
      'https://coffeeisland.in/cdn/shop/files/Hamper-1-_Treasure-Box_bgremove_bbda4183-084a-4794-8c31-e321a4505534.png?v=1792667653',
    isHamper: true,
    isPackCutout: true,
    badge: 'Curated Selection',
  },
  {
    id: 'treasure-box-hamper',
    slug: 'treasure-box-hamper',
    name: 'Treasure Box – Festive Gift Hamper',
    category: 'Gift Hamper',
    origin: 'Festive New Arrival',
    weight: 'Signature Gift Box',
    price: 2100,
    description:
      'A thoughtful introduction to Coffee Island craft—curated with our beloved roasts and café-made confections.',
    tastingNotes: ['House Roast', 'Artisan Treats', 'Festive Packaging'],
    image:
      'https://coffeeisland.in/cdn/shop/files/Hamper-1-_Treasure-Box_bgremove_bbda4183-084a-4794-8c31-e321a4505534.png?v=1792667653',
    isHamper: true,
    isPackCutout: true,
    badge: 'Most Gifted',
  },

  // MERCHANDISE
  {
    id: 'tote-bag',
    slug: 'tote-bag',
    name: 'Coffee Island Tote Bag',
    category: 'Merchandise',
    origin: 'Everyday Carry',
    weight: 'Lightweight Flexible Cotton',
    price: 499,
    description:
      'Lightweight, flexible canvas tote bag crafted for bean runs, morning commutes, and weekend café mornings.',
    tastingNotes: ['Lightweight Canvas', 'Flexible Weave', 'Editorial Print'],
    image: '/coffee-island-tote.jpg',
    isMerch: true,
    isPackCutout: false,
  },
  {
    id: 'islander-white-sipper',
    slug: 'islander-white-sipper',
    name: 'Islander White Sipper (Matt)',
    category: 'Merchandise',
    origin: 'Insulated Drinkware',
    weight: '350ml · Matte White',
    price: 1299,
    description:
      'Double-wall insulated stainless sipper finished in tactile matte white. Keeps espresso hot or cold brew crisp for hours.',
    tastingNotes: ['Matte White Finish', 'Double-Wall Steel', 'Spill-Resistant Lid'],
    image:
      'https://coffeeisland.in/cdn/shop/files/islander-white-sipper-matt-4669169.png?v=1752047298',
    isMerch: true,
    isPackCutout: true,
  },
  {
    id: 'ebony-islander-bottle',
    slug: 'ebony-islander-bottle',
    name: 'Ebony Islander Bottle (Matt Black)',
    category: 'Merchandise',
    origin: 'Insulated Drinkware',
    weight: '500ml · Matte Black',
    price: 1499,
    description:
      'Architectural matte black insulated bottle engineered for cold brews, filter coffee on the move, and clean everyday hydration.',
    tastingNotes: ['Matte Black Coat', 'Thermal Lock', 'Minimal Silhouette'],
    image:
      'https://coffeeisland.in/cdn/shop/files/islander-white-sipper-matt-4669169.png?v=1752047298',
    isMerch: true,
    isPackCutout: true,
    darkVariant: true,
  },

  // SNACKS, CHOCOLATE, BEVERAGES, FOOD, READY TO DRINK
  {
    id: 'masala-cashew',
    slug: 'masala-cashew',
    name: 'Masala Cashew',
    category: 'Snacks',
    origin: 'Café Pantry',
    weight: '100g',
    price: 299,
    description:
      'Whole roasted Indian cashews tumbled in warm house-ground spices—crafted to pair alongside iced espresso or afternoon filter brews.',
    tastingNotes: ['Roasted Cashew', 'Warm Indian Spice', 'Crisp Finish'],
    image:
      'https://coffeeisland.in/cdn/shop/files/masala-cashew-9829505.png?v=1751950508',
    isPackCutout: true,
  },
  {
    id: 'roasted-almond-revival',
    slug: 'roasted-almond-revival',
    name: 'The Roasted Almond Revival',
    category: 'Chocolate',
    origin: 'Artisan Confection',
    weight: '90g Bar',
    price: 349,
    description:
      'Single-origin dark chocolate studded with slow-roasted Californian almonds. Built to echo the cocoa notes of Volcano Blend.',
    tastingNotes: ['Dark Chocolate', 'Slow-Roasted Almond', 'Sea Salt Hint'],
    image:
      'https://coffeeisland.in/cdn/shop/files/TheRoastedAlmondRevival.jpg?v=1753444598',
    isPackCutout: false,
  },
  {
    id: 'vietnamese-cold-coffee',
    slug: 'vietnamese-cold-coffee',
    name: 'Vietnamese Cold Coffee',
    category: 'Beverages',
    origin: 'Signature Café Pour',
    weight: '300ml Chilled',
    price: 295,
    description:
      'Slow-dripped dark roast poured over velvety condensed milk and crystal ice—crafted fresh at our Indian espresso bars.',
    tastingNotes: ['Bold Espresso', 'Silky Sweet Milk', 'Chilled Finish'],
    image:
      'https://coffeeisland.in/cdn/shop/files/Cold-Coffee-Vietnamese.gif?v=1733399324',
    isPackCutout: false,
  },
  {
    id: 'signature-cappuccino',
    slug: 'signature-cappuccino',
    name: 'Signature European Cappuccino',
    category: 'Ready to Drink',
    origin: 'Espresso Bar Classic',
    weight: '240ml',
    price: 265,
    description:
      'Double ristretto pulled from freshly ground beans beneath micro-textured milk foam. Balanced, aromatic, and timeless.',
    tastingNotes: ['Velvet Microfoam', 'Caramelized Espresso', 'Rich Body'],
    image:
      'https://coffeeisland.in/cdn/shop/files/Cappuccino.gif?v=1736314663',
    isPackCutout: false,
  },
  {
    id: 'boston-cream-pie-croissant',
    slug: 'boston-cream-pie-croissant',
    name: 'Boston Cream Pie Croissant',
    category: 'Food',
    origin: 'Artisan Bakery',
    weight: 'Freshly Baked',
    price: 320,
    description:
      'Laminated all-butter French pastry filled with Madagascar vanilla custard and glazed with glossy dark chocolate ganache.',
    tastingNotes: ['Flaky Butter Pastry', 'Vanilla Custard', 'Dark Ganache'],
    image:
      'https://coffeeisland.in/cdn/shop/files/Boston-Cream-Pie-Croissant.gif?v=1736230009',
    isPackCutout: false,
  },
];

export function formatINR(amount) {
  return `₹${Number(amount).toLocaleString('en-IN')}`;
}
