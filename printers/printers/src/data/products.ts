export type CategoryId = 'apparel' | 'caps' | 'umbrellas' | 'bags';

export interface Category {
  id: CategoryId;
  label: string;
  short: string;
  description: string;
}

export interface ProductSpec {
  label: string;
  value: string;
}

export interface ColorOption {
  name: string;
  hex: string;
}

export interface Product {
  slug: string;
  name: string;
  /** Alternate title used on the company's product pages. */
  alias?: string;
  category: CategoryId;
  categoryLabel: string;
  cardLabel: string;
  shortDescription: string;
  description: string;
  /** Indicative starting price in INR per piece. null = price on request. */
  price: number | null;
  /** Verified minimum order quantity. null = confirm on quote. */
  moq: number | null;
  moqNote?: string;
  verifiedPricing: boolean;
  productCode?: string;
  specLine: string | null;
  fabricOptions: string[];
  gsm: string[];
  colours: ColorOption[];
  colourNote?: string;
  sizes: string[];
  sizeNote?: string;
  methods: string[];
  methodsNote?: string;
  specs: ProductSpec[];
  image: string;
  gallery: string[];
  keywords: string[];
}

export const CATEGORIES: Category[] = [
  {
    id: 'bags',
    label: 'Backpacks & Corporate Bags',
    short: 'Backpacks',
    description:
      'Padded laptop backpacks and corporate bags with logo branding for employee onboarding, conferences and client gifting.',
  },
  {
    id: 'caps',
    label: 'Corporate Caps & Headwear',
    short: 'Caps',
    description:
      'Structured 6-panel caps with embroidery or screen printing for sports days, trade marketing and brand campaigns.',
  },
  {
    id: 'umbrellas',
    label: 'Promotional Umbrellas',
    short: 'Umbrellas',
    description:
      'Wind-resistant 2-fold, 3-fold and golf umbrellas with multi-panel logo printing for monsoon campaigns.',
  },
  {
    id: 'apparel',
    label: 'Corporate Apparel & T-Shirts',
    short: 'Apparel',
    description:
      'Corporate t-shirts, polo t-shirts, hoodies, sweatshirts, jackets and sublimation jerseys for teams and events.',
  },
];

/** Order of the category tabs on the home page, matching the design reference. */
export const HOME_TABS: { id: 'all' | CategoryId; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'bags', label: 'Backpacks' },
  { id: 'caps', label: 'Corporate Caps & Headwear' },
  { id: 'umbrellas', label: 'Promotional Umbrellas' },
  { id: 'apparel', label: 'Corporate Apparel & T-Shirts' },
];

export const CATEGORY_BY_ID: Record<CategoryId, Category> = CATEGORIES.reduce(
  (acc, c) => ({ ...acc, [c.id]: c }),
  {} as Record<CategoryId, Category>,
);

const APPAREL_SIZES = ['S', 'M', 'L', 'XL', 'XXL'];
const APPAREL_SIZE_NOTE =
  'Standard corporate size range (S–XXL). Confirm the size chart and quantity split on your quote.';
const GENERIC_APPAREL_METHODS = ['Screen Printing', 'DTF Printing', 'Embroidery'];
const GENERIC_CAP_METHODS = ['Embroidery', 'Screen Printing'];
const GENERIC_UMBRELLA_METHODS = ['Screen Printing', 'Digital Heat Transfer'];
const GENERIC_BAG_METHODS = ['Screen Printing', 'Embroidery', 'Rubberised Badge'];
const METHODS_TBC = 'Recommended methods. The final printing method is confirmed with your quote.';

export const PRODUCTS: Product[] = [
  {
    slug: 'backpacks',
    name: 'Backpacks',
    alias: 'Backpack Printing Services Pune',
    category: 'bags',
    categoryLabel: 'Backpacks & Corporate Bags',
    cardLabel: 'Backpacks',
    shortDescription:
      'Custom padded laptop backpacks with corporate logo branding for employee onboarding.',
    description:
      'Durable water-resistant polyester and nylon backpacks designed for corporate employees, conference delegates and promotional distribution. The padded compartment fits laptops up to 15.6 inch, with clean front-panel zones for screen printing, embroidery or a subtle rubberised badge.',
    price: 380,
    moq: 30,
    moqNote: 'subject to verification',
    verifiedPricing: true,
    productCode: 'BAG-PACK-001',
    specLine: 'Specs: 900D matte polyester, water-resistant Oxford fabric',
    fabricOptions: ['900D Matte Polyester', 'Water-Resistant Oxford Fabric'],
    gsm: ['900D Heavy Fabric'],
    colours: [
      { name: 'Charcoal Grey', hex: '#4a4f55' },
      { name: 'Midnight Black', hex: '#1c1e22' },
      { name: 'Navy Blue', hex: '#24385a' },
    ],
    colourNote: 'Standard colour range. Pantone matching available for bulk orders.',
    sizes: [],
    sizeNote: 'One standard size. Padded laptop compartment up to 15.6 inch.',
    methods: ['Precision Screen Printing', 'Subtle Rubberised Badge', 'Embroidery'],
    specs: [
      { label: 'Product code', value: 'BAG-PACK-001' },
      { label: 'Fabric options', value: '900D Matte Polyester, Water-Resistant Oxford Fabric' },
      { label: 'Fabric weight', value: '900D Heavy Fabric' },
      { label: 'Branding & printing', value: 'Precision Screen Printing, Subtle Rubberised Badge, Embroidery' },
      { label: 'Standard colours', value: 'Charcoal Grey, Midnight Black, Navy Blue' },
      { label: 'Capacity', value: '25–30 Litres' },
      { label: 'Laptop compartment', value: 'Padded up to 15.6 inch' },
      { label: 'Warranty', value: '6 months stitching warranty' },
    ],
    image: '/images/products/backpacks.jpg',
    gallery: ['/images/products/backpacks.jpg', '/images/products/real-backpacks.webp'],
    keywords: ['backpack', 'laptop backpack', 'bags', 'onboarding', 'employee kit'],
  },
  {
    slug: 'corporate-promotional-caps',
    name: 'Corporate Promotional Caps',
    category: 'caps',
    categoryLabel: 'Corporate Caps & Headwear',
    cardLabel: 'Corporate Caps & Headwear',
    shortDescription:
      '100% heavy cotton twill, 6-panel promotional caps with adjustable strap.',
    description:
      'Ideal for outdoor corporate activations, sports days, trade marketing and promotional campaigns across Maharashtra. A structured 6-panel crown with embroidered ventilation eyelets and a metal buckle or Velcro adjuster.',
    price: 75,
    moq: 50,
    verifiedPricing: true,
    productCode: 'CAP-CORP-001',
    specLine: 'Specs: Heavy brushed cotton twill, 280 GSM cotton',
    fabricOptions: ['Heavy Brushed Cotton Twill', 'Breathable Polyester Mesh'],
    gsm: ['280 GSM Cotton'],
    colours: [
      { name: 'Royal Blue', hex: '#274b8f' },
      { name: 'Black', hex: '#1b1d20' },
      { name: 'White', hex: '#f4f2ec' },
      { name: 'Red', hex: '#b3262d' },
      { name: 'Navy', hex: '#22324a' },
      { name: 'Bottle Green', hex: '#1f4d3a' },
    ],
    colourNote: 'Standard colour range. Pantone matching available for bulk orders.',
    sizes: [],
    sizeNote: 'Adjustable strap — one size fits most.',
    methods: ['3D High Density Embroidery', 'Flat Embroidery', 'Screen Printing'],
    specs: [
      { label: 'Product code', value: 'CAP-CORP-001' },
      { label: 'Fabric options', value: 'Heavy Brushed Cotton Twill, Breathable Polyester Mesh' },
      { label: 'Fabric weight', value: '280 GSM Cotton' },
      { label: 'Branding & printing', value: '3D High Density Embroidery, Flat Embroidery, Screen Printing' },
      { label: 'Standard colours', value: 'Royal Blue, Black, White, Red, Navy, Bottle Green' },
      { label: 'Closure', value: 'Metal Buckle / Velcro Adjuster' },
      { label: 'Eyelets', value: 'Embroidered Ventilation Eyelets' },
      { label: 'Structure', value: '6-Panel Structured Crown' },
    ],
    image: '/images/products/corporate-promotional-caps.jpg',
    gallery: ['/images/products/corporate-promotional-caps.jpg', '/images/products/real-corporate-promotional-caps.webp'],
    keywords: ['cap', 'caps', 'headwear', 'twill', '6 panel'],
  },
  {
    slug: 'corporate-promotional-umbrellas',
    name: 'Corporate Promotional Umbrellas',
    category: 'umbrellas',
    categoryLabel: 'Promotional Umbrellas',
    cardLabel: 'Promotional Umbrellas',
    shortDescription:
      'Heavy-duty promotional golf umbrellas and 2-fold / 3-fold auto-open branded umbrellas.',
    description:
      'Engineered for maximum brand visibility in the monsoon season. Features wind-resistant fiberglass ribs, water-repellent pongee fabric and precision multi-panel screen printing.',
    price: 195,
    moq: 50,
    verifiedPricing: true,
    productCode: 'UMB-CORP-001',
    specLine: 'Specs: 190T pongee fabric, nylon UV coated, 210T heavy duty',
    fabricOptions: ['190T Pongee Fabric', 'Nylon UV Coated', 'Double Layer Polyester'],
    gsm: ['190T Standard', '210T Heavy Duty'],
    colours: [
      { name: 'Black', hex: '#1b1d20' },
      { name: 'Navy Blue', hex: '#22324a' },
      { name: 'Silver / Blue Dual Tone', hex: '#8fa3b8' },
      { name: 'Red / White Combo', hex: '#b8323a' },
    ],
    colourNote: 'Standard colour range. Multi-panel layouts confirmed on your digital proof.',
    sizes: [],
    sizeNote: 'Canopy sizes: 21 inch, 24 inch, 30 inch (Golf size).',
    methods: ['Multi-Panel Screen Printing', 'Digital Heat Transfer'],
    specs: [
      { label: 'Product code', value: 'UMB-CORP-001' },
      { label: 'Fabric options', value: '190T Pongee Fabric, Nylon UV Coated, Double Layer Polyester' },
      { label: 'Fabric weight', value: '190T Standard, 210T Heavy Duty' },
      { label: 'Branding & printing', value: 'Multi-Panel Screen Printing, Digital Heat Transfer' },
      { label: 'Standard colours', value: 'Black, Navy Blue, Silver/Blue Dual Tone, Red/White Combo' },
      { label: 'Frame', value: 'Black Electroplated Steel or Fiberglass' },
      { label: 'Handle', value: 'Ergonomic Rubberized Grip with Push Button' },
      { label: 'Canopy size', value: '21 inch, 24 inch, 30 inch (Golf size)' },
    ],
    image: '/images/products/corporate-promotional-umbrellas.jpg',
    gallery: [
      '/images/products/corporate-promotional-umbrellas.jpg',
      '/images/products/real-corporate-promotional-umbrellas.webp',
    ],
    keywords: ['umbrella', 'umbrellas', 'golf umbrella', 'monsoon', 'auto open'],
  },
  {
    slug: 'customized-polo-t-shirts',
    name: 'Customized Polo T-Shirts',
    category: 'apparel',
    categoryLabel: 'Corporate Apparel & T-Shirts',
    cardLabel: 'Corporate Apparel & T-Shirts',
    shortDescription:
      'Premium 220–260 GSM pique cotton-poly polo t-shirts with corporate logo embroidery.',
    description:
      'Our corporate polo t-shirts are tailored from bio-washed, pre-shrunk pique cotton and polyester blends. Engineered for corporate team wear, factory uniforms, sales executive kits and trade shows.',
    price: 220,
    moq: 25,
    verifiedPricing: true,
    productCode: 'APP-POLO-001',
    specLine: 'Specs: Pique cotton / cotton-poly blend, 220–260 GSM',
    fabricOptions: ['100% Pique Cotton', 'Cotton Poly Blend (65/35)', 'Dry-Fit Honeycomb'],
    gsm: ['220 GSM', '240 GSM', '260 GSM'],
    colours: [
      { name: 'Navy Blue', hex: '#22324a' },
      { name: 'Royal Blue', hex: '#274b8f' },
      { name: 'Black', hex: '#1b1d20' },
      { name: 'White', hex: '#f4f2ec' },
      { name: 'Heather Grey', hex: '#9aa0a6' },
      { name: 'Maroon', hex: '#6e2230' },
    ],
    colourNote: 'Standard colour range. Pantone matching available for bulk orders.',
    sizes: APPAREL_SIZES,
    sizeNote: APPAREL_SIZE_NOTE,
    methods: ['Computerized Embroidery', 'Screen Printing', 'High-Density Print'],
    specs: [
      { label: 'Product code', value: 'APP-POLO-001' },
      { label: 'Fabric options', value: '100% Pique Cotton, Cotton Poly Blend (65/35), Dry-Fit Honeycomb' },
      { label: 'Fabric weight', value: '220 GSM, 240 GSM, 260 GSM' },
      { label: 'Branding & printing', value: 'Computerized Embroidery, Screen Printing, High-Density Print' },
      { label: 'Standard colours', value: 'Navy Blue, Royal Blue, Black, White, Heather Grey, Maroon' },
      { label: 'Collar', value: 'Ribbed Collar with 3-button placket' },
      { label: 'Sleeve', value: 'Half Sleeve with ribbed cuffs' },
      { label: 'Fit', value: 'Regular Corporate Fit' },
      { label: 'Care', value: 'Machine wash cold, do not iron on decoration' },
    ],
    image: '/images/products/customized-polo-t-shirts.jpg',
    gallery: ['/images/products/customized-polo-t-shirts.jpg', '/images/products/real-customized-polo-t-shirts.webp'],
    keywords: ['polo', 't-shirt', 'tshirt', 'pique', 'embroidery', 'corporate'],
  },
  {
    slug: 'promotional-hoodies',
    name: 'Promotional Hoodies',
    alias: 'Custom Promotional Hoodies',
    category: 'apparel',
    categoryLabel: 'Corporate Apparel & T-Shirts',
    cardLabel: 'Corporate Apparel & T-Shirts',
    shortDescription:
      'Warm 320–360 GSM fleece cotton hoodies with kangaroo pockets and drawstrings.',
    description:
      'Winter promotional merchandise and corporate hoodies crafted from premium combed fleece cotton. Choose a pullover or full-zip style with a brushed soft fleece interior and kangaroo front pouch.',
    price: 450,
    moq: 25,
    verifiedPricing: true,
    productCode: 'APP-HOOD-001',
    specLine: 'Specs: Cotton fleece / 80-20 blend, 320–360 GSM',
    fabricOptions: ['100% Cotton Fleece', 'Cotton-Poly Rich Fleece (80/20)'],
    gsm: ['320 GSM', '360 GSM Super Heavy'],
    colours: [
      { name: 'Melange Grey', hex: '#9aa0a6' },
      { name: 'Jet Black', hex: '#1b1d20' },
      { name: 'Navy', hex: '#22324a' },
      { name: 'Olive Green', hex: '#5c6b3c' },
      { name: 'Maroon', hex: '#6e2230' },
    ],
    colourNote: 'Standard colour range. Pantone matching available for bulk orders.',
    sizes: APPAREL_SIZES,
    sizeNote: APPAREL_SIZE_NOTE,
    methods: ['High Density Screen Print', 'Embroidery', 'DTF Print'],
    specs: [
      { label: 'Product code', value: 'APP-HOOD-001' },
      { label: 'Fabric options', value: '100% Cotton Fleece, Cotton-Poly Rich Fleece (80/20)' },
      { label: 'Fabric weight', value: '320 GSM, 360 GSM Super Heavy' },
      { label: 'Branding & printing', value: 'High Density Screen Print, Embroidery, DTF Print' },
      { label: 'Standard colours', value: 'Melange Grey, Jet Black, Navy, Olive Green, Maroon' },
      { label: 'Style', value: 'Pullover or Full-Zip with YKK Zipper' },
      { label: 'Lining', value: 'Brushed Soft Fleece Interior' },
      { label: 'Pocket', value: 'Kangaroo Front Pouch' },
    ],
    image: '/images/products/promotional-hoodies.jpg',
    gallery: ['/images/products/promotional-hoodies.jpg', '/images/products/real-promotional-hoodies.webp'],
    keywords: ['hoodie', 'hoodies', 'fleece', 'winter', 'pullover', 'sweatshirt'],
  },
  {
    slug: 'sublimation-t-shirts',
    name: 'Sublimation T-Shirt',
    alias: 'Sublimation Printed T-Shirts',
    category: 'apparel',
    categoryLabel: 'Corporate Apparel & T-Shirts',
    cardLabel: 'Corporate Apparel & T-Shirts',
    shortDescription:
      'Full-coverage all-over digital sublimation dry-fit t-shirts for sports & marathon events.',
    description:
      'Vibrant, zero-fade all-over digital sublimation on quick-dry micro-polyester fabrics. Ideal for marathons, sports teams, college fests and corporate jerseys.',
    price: 160,
    moq: 30,
    verifiedPricing: true,
    productCode: 'APP-SUBL-001',
    specLine: 'Specs: Micro-polyester dry-fit dot knit, 140–160 GSM',
    fabricOptions: ['100% Micro-Polyester', 'Dot Knit Dry-Fit', 'Interlock Polyester'],
    gsm: ['140 GSM', '160 GSM', '180 GSM'],
    colours: [],
    colourNote: 'Full-colour digital print (CMYK). Share your design or brand colours for the mockup.',
    sizes: APPAREL_SIZES,
    sizeNote: APPAREL_SIZE_NOTE,
    methods: ['Full Coverage All-Over Sublimation'],
    specs: [
      { label: 'Product code', value: 'APP-SUBL-001' },
      { label: 'Fabric options', value: '100% Micro-Polyester, Dot Knit Dry-Fit, Interlock Polyester' },
      { label: 'Fabric weight', value: '140 GSM, 160 GSM, 180 GSM' },
      { label: 'Branding & printing', value: 'Full Coverage All-Over Sublimation' },
      { label: 'Standard colours', value: 'Custom full colour digital CMYK' },
      { label: 'Breathability', value: 'Moisture-wicking dry-fit structure' },
      { label: 'Colour fastness', value: 'Grade 4+ UV & wash resistant' },
    ],
    image: '/images/products/sublimation-t-shirts.jpg',
    gallery: ['/images/products/sublimation-t-shirts.jpg', '/images/products/real-sublimation-t-shirts.webp'],
    keywords: ['sublimation', 'sports', 'marathon', 'dry fit', 'jersey', 't-shirt'],
  },
  {
    slug: 'corporate-t-shirt',
    name: 'Corporate T-Shirt',
    category: 'apparel',
    categoryLabel: 'Corporate Apparel & T-Shirts',
    cardLabel: 'Corporate Apparel & T-Shirts',
    shortDescription:
      'Corporate t-shirts in combed cotton and dry-fit fabrics with embroidery and DTF transfers.',
    description:
      'Factory-direct corporate t-shirts for staff uniforms, onboarding kits and company events. Made in 180–240 GSM combed cotton and dry-fit sports fabrics with embroidery and DTF transfers.',
    price: null,
    moq: null,
    verifiedPricing: false,
    specLine: null,
    fabricOptions: [],
    gsm: [],
    colours: [],
    colourNote: 'Colour options confirmed with your quotation.',
    sizes: APPAREL_SIZES,
    sizeNote: APPAREL_SIZE_NOTE,
    methods: GENERIC_APPAREL_METHODS,
    methodsNote: METHODS_TBC,
    specs: [],
    image: '/images/products/corporate-t-shirt.jpg',
    gallery: ['/images/products/corporate-t-shirt.jpg', '/images/work/banner-t-shirts.webp'],
    keywords: ['corporate t-shirt', 'tshirt', 'cotton', 'uniform', 'staff'],
  },
  {
    slug: 'promotional-t-shirts',
    name: 'Promotional T-Shirts',
    category: 'apparel',
    categoryLabel: 'Corporate Apparel & T-Shirts',
    cardLabel: 'Corporate Apparel & T-Shirts',
    shortDescription:
      'High-grade promotional t-shirts for campaigns, events and giveaways.',
    description:
      'Promotional t-shirts in combed cotton, bio-washed cotton, polyester and dry-fit fabrics. Sharp print, lasting colour and a clean professional finish for marketing campaigns, exhibitions and corporate giveaways.',
    price: null,
    moq: null,
    verifiedPricing: false,
    specLine: null,
    fabricOptions: [],
    gsm: [],
    colours: [],
    colourNote: 'Colour options confirmed with your quotation.',
    sizes: APPAREL_SIZES,
    sizeNote: APPAREL_SIZE_NOTE,
    methods: GENERIC_APPAREL_METHODS,
    methodsNote: METHODS_TBC,
    specs: [],
    image: '/images/products/promotional-t-shirts.jpg',
    gallery: ['/images/products/promotional-t-shirts.jpg', '/images/work/banner-t-shirts.webp'],
    keywords: ['promotional t-shirt', 'tshirt', 'giveaway', 'campaign', 'event'],
  },
  {
    slug: 'promotional-cotton-t-shirts',
    name: 'Promotional Cotton T-Shirts',
    category: 'apparel',
    categoryLabel: 'Corporate Apparel & T-Shirts',
    cardLabel: 'Corporate Apparel & T-Shirts',
    shortDescription:
      'Soft, breathable cotton t-shirts with lasting colour and sharp print clarity.',
    description:
      'Promotional cotton t-shirts made from soft, breathable cotton. Comfortable for all-day wear, with colour that holds and sharp, clearly printed logos for promotions, corporate awareness drives and giveaways.',
    price: null,
    moq: null,
    verifiedPricing: false,
    specLine: null,
    fabricOptions: [],
    gsm: [],
    colours: [],
    colourNote: 'Colour options confirmed with your quotation.',
    sizes: APPAREL_SIZES,
    sizeNote: APPAREL_SIZE_NOTE,
    methods: GENERIC_APPAREL_METHODS,
    methodsNote: METHODS_TBC,
    specs: [],
    image: '/images/products/promotional-cotton-t-shirts.jpg',
    gallery: ['/images/products/promotional-cotton-t-shirts.jpg', '/images/work/banner-t-shirts.webp'],
    keywords: ['cotton t-shirt', 'tshirt', 'promotional', 'breathable'],
  },
  {
    slug: 'promotional-polo-t-shirts',
    name: 'Promotional Polo T-Shirts',
    category: 'apparel',
    categoryLabel: 'Corporate Apparel & T-Shirts',
    cardLabel: 'Corporate Apparel & T-Shirts',
    shortDescription:
      'Pique polo t-shirts for corporate team wear, sales kits and trade shows.',
    description:
      'Promotional polo t-shirts in pique cotton and cotton-poly blends. A smart collared option for corporate team wear, sales executive kits, dealer uniforms and trade shows.',
    price: null,
    moq: null,
    verifiedPricing: false,
    specLine: null,
    fabricOptions: [],
    gsm: [],
    colours: [],
    colourNote: 'Colour options confirmed with your quotation.',
    sizes: APPAREL_SIZES,
    sizeNote: APPAREL_SIZE_NOTE,
    methods: ['Computerized Embroidery', 'Screen Printing', 'High-Density Print'],
    methodsNote: METHODS_TBC,
    specs: [],
    image: '/images/products/promotional-polo-t-shirts.jpg',
    gallery: ['/images/products/promotional-polo-t-shirts.jpg', '/images/work/corporate-polos.jpg'],
    keywords: ['polo', 'polo t-shirt', 'promotional', 'team wear'],
  },
  {
    slug: 'promotional-jackets',
    name: 'Promotional Jackets',
    category: 'apparel',
    categoryLabel: 'Corporate Apparel & T-Shirts',
    cardLabel: 'Corporate Apparel & T-Shirts',
    shortDescription:
      'Breathable, durable promotional jackets for staff uniforms, corporate gifting and outdoor promotions.',
    description:
      'Promotional jackets in polyester, fleece, softshell, microfiber and windbreaker options. Accurate Pantone matching, proper sizing and precise logo placement for staff uniforms, event teams and marketing campaigns.',
    price: null,
    moq: null,
    verifiedPricing: false,
    specLine: null,
    fabricOptions: [],
    gsm: [],
    colours: [],
    colourNote: 'Colour options confirmed with your quotation.',
    sizes: APPAREL_SIZES,
    sizeNote: APPAREL_SIZE_NOTE,
    methods: ['Embroidery', 'Screen Printing', 'Heat Transfer'],
    methodsNote: METHODS_TBC,
    specs: [],
    image: '/images/products/promotional-jackets.jpg',
    gallery: ['/images/products/promotional-jackets.jpg', '/images/work/branded-hoodies.jpg'],
    keywords: ['jacket', 'jackets', 'outerwear', 'winter', 'softshell'],
  },
  {
    slug: 'promotional-sweatshirts',
    name: 'Promotional Sweatshirts',
    category: 'apparel',
    categoryLabel: 'Corporate Apparel & T-Shirts',
    cardLabel: 'Corporate Apparel & T-Shirts',
    shortDescription:
      'Soft, warm promotional sweatshirts for corporate teams, events and giveaways.',
    description:
      'Promotional sweatshirts in bio-washed fleece, cotton-poly blends, terry and soft brushed fleece. Ribbed cuffs, durable stitching and a relaxed fit for corporate teams, events and promotional giveaways.',
    price: null,
    moq: null,
    verifiedPricing: false,
    specLine: null,
    fabricOptions: [],
    gsm: [],
    colours: [],
    colourNote: 'Colour options confirmed with your quotation.',
    sizes: APPAREL_SIZES,
    sizeNote: APPAREL_SIZE_NOTE,
    methods: GENERIC_APPAREL_METHODS,
    methodsNote: METHODS_TBC,
    specs: [],
    image: '/images/products/promotional-sweatshirts.jpg',
    gallery: ['/images/products/promotional-sweatshirts.jpg', '/images/work/branded-hoodies.jpg'],
    keywords: ['sweatshirt', 'sweatshirts', 'fleece', 'winter', 'crewneck'],
  },
  {
    slug: 'promotional-cap',
    name: 'Promotional Cap',
    category: 'caps',
    categoryLabel: 'Corporate Caps & Headwear',
    cardLabel: 'Corporate Caps & Headwear',
    shortDescription:
      'Structured promotional caps with logo embroidery or screen printing for events and giveaways.',
    description:
      'Promotional caps with clean logo placement for brand promotions, events and giveaways. A budget-friendly, one-size-fits-all item that keeps your brand visible.',
    price: null,
    moq: null,
    verifiedPricing: false,
    specLine: null,
    fabricOptions: [],
    gsm: [],
    colours: [],
    colourNote: 'Colour options confirmed with your quotation.',
    sizes: [],
    sizeNote: 'Adjustable — one size fits most.',
    methods: GENERIC_CAP_METHODS,
    methodsNote: METHODS_TBC,
    specs: [],
    image: '/images/products/promotional-cap.jpg',
    gallery: ['/images/products/promotional-cap.jpg', '/images/products/corporate-promotional-caps.jpg'],
    keywords: ['cap', 'caps', 'promotional cap', 'headwear'],
  },
  {
    slug: 'promotional-sports-caps',
    name: 'Promotional Sports Caps',
    category: 'caps',
    categoryLabel: 'Corporate Caps & Headwear',
    cardLabel: 'Corporate Caps & Headwear',
    shortDescription:
      'Breathable sports caps for tournaments, sports days and outdoor campaigns.',
    description:
      'Promotional sports caps for corporate cricket tournaments, sports days and outdoor campaigns. Lightweight, breathable headwear with space for your logo or team crest.',
    price: null,
    moq: null,
    verifiedPricing: false,
    specLine: null,
    fabricOptions: [],
    gsm: [],
    colours: [],
    colourNote: 'Colour options confirmed with your quotation.',
    sizes: [],
    sizeNote: 'Adjustable — one size fits most.',
    methods: GENERIC_CAP_METHODS,
    methodsNote: METHODS_TBC,
    specs: [],
    image: '/images/products/promotional-sports-caps.jpg',
    gallery: ['/images/products/promotional-sports-caps.jpg', '/images/products/corporate-promotional-caps.jpg'],
    keywords: ['sports cap', 'cap', 'caps', 'tournament', 'team spirit'],
  },
  {
    slug: 'printed-promotional-umbrella',
    name: 'Printed Promotional Umbrella',
    category: 'umbrellas',
    categoryLabel: 'Promotional Umbrellas',
    cardLabel: 'Promotional Umbrellas',
    shortDescription:
      'Custom logo-printed promotional umbrellas for monsoon campaigns, outdoor events and giveaways.',
    description:
      'Printed promotional umbrellas with multi-panel logo printing for monsoon campaigns, outdoor events, real estate site visits and retail giveaways. A practical brand item that stays visible through the rainy season.',
    price: null,
    moq: null,
    verifiedPricing: false,
    specLine: null,
    fabricOptions: [],
    gsm: [],
    colours: [],
    colourNote: 'Colour options confirmed with your quotation.',
    sizes: [],
    sizeNote: 'Canopy size and fold type confirmed on your quote.',
    methods: GENERIC_UMBRELLA_METHODS,
    methodsNote: METHODS_TBC,
    specs: [],
    image: '/images/products/printed-promotional-umbrella.jpg',
    gallery: ['/images/products/printed-promotional-umbrella.jpg', '/images/products/corporate-promotional-umbrellas.jpg'],
    keywords: ['umbrella', 'printed umbrella', 'promotional umbrella', 'monsoon'],
  },
  {
    slug: 'promotional-umbrella',
    name: 'Promotional Umbrella',
    category: 'umbrellas',
    categoryLabel: 'Promotional Umbrellas',
    cardLabel: 'Promotional Umbrellas',
    shortDescription:
      'Wind-resistant 2-fold and 3-fold promotional umbrellas with multi-panel logo printing.',
    description:
      'Promotional umbrellas in wind-resistant 2-fold and 3-fold styles with multi-panel logo printing. A dependable everyday umbrella for staff, clients and event distribution.',
    price: null,
    moq: null,
    verifiedPricing: false,
    specLine: null,
    fabricOptions: [],
    gsm: [],
    colours: [],
    colourNote: 'Colour options confirmed with your quotation.',
    sizes: [],
    sizeNote: 'Canopy size and fold type confirmed on your quote.',
    methods: GENERIC_UMBRELLA_METHODS,
    methodsNote: METHODS_TBC,
    specs: [],
    image: '/images/products/promotional-umbrella.jpg',
    gallery: ['/images/products/promotional-umbrella.jpg', '/images/products/corporate-promotional-umbrellas.jpg'],
    keywords: ['umbrella', '2-fold', '3-fold', 'promotional umbrella', 'monsoon'],
  },
  {
    slug: 'laptop-bags',
    name: 'Laptop Bags',
    category: 'bags',
    categoryLabel: 'Backpacks & Corporate Bags',
    cardLabel: 'Laptop Bags',
    shortDescription:
      'Padded corporate laptop bags with dedicated logo branding zones for employees, conferences and client gifting.',
    description:
      'Corporate laptop bags with padded compartments and clean branding zones. A practical welcome kit item for employees, conference delegates and client gifting.',
    price: null,
    moq: null,
    verifiedPricing: false,
    specLine: null,
    fabricOptions: [],
    gsm: [],
    colours: [],
    colourNote: 'Colour options confirmed with your quotation.',
    sizes: [],
    sizeNote: 'Laptop compartment size and capacity confirmed on your quote.',
    methods: GENERIC_BAG_METHODS,
    methodsNote: METHODS_TBC,
    specs: [],
    image: '/images/products/laptop-bags.jpg',
    gallery: ['/images/products/laptop-bags.jpg', '/images/products/backpacks.jpg'],
    keywords: ['laptop bag', 'laptop bags', 'bag', 'conference', 'gifting'],
  },
];

export const PRODUCT_BY_SLUG: Record<string, Product> = PRODUCTS.reduce(
  (acc, p) => ({ ...acc, [p.slug]: p }),
  {} as Record<string, Product>,
);

export function getProduct(slug: string): Product | undefined {
  return PRODUCT_BY_SLUG[slug];
}

export function productsByCategory(category: CategoryId): Product[] {
  return PRODUCTS.filter((p) => p.category === category);
}

/** Products with published indicative pricing — shown first in the catalogue. */
export const FEATURED_PRODUCTS = PRODUCTS.filter((p) => p.verifiedPricing);
