export const COMPANY = {
  name: 'Systemagic Printers',
  legalName: 'Systemagic Printers Pvt. Ltd.',
  descriptor: 'PVT. LTD. • EST. 1999',
  tagline:
    'Factory-direct corporate apparel, caps, umbrellas and laptop backpacks with Pantone true-colour matching, 24–48h digital mockups and MOQ-ready bulk pricing.',
  phoneMandai: '+91-9822121283',
  phoneMandaiRaw: '+919822121283',
  phoneWakad: '+91-9834070254',
  phoneWakadRaw: '+919834070254',
  email: 'smpsales09@gmail.com',
  whatsapp: 'https://wa.me/919822121283',
  hours: 'Monday – Saturday: 10:00 AM – 7:30 PM · Sunday: Closed',
  gst: '100% B2B GST invoicing',
  offices: [
    {
      name: 'Mandai / Shukrawar Peth',
      role: 'Head Office & Central Works',
      address:
        '2nd Floor, Ankita Chambers, 351, Chhatrapati Shivaji Maharaj Rd, above Hotel Avishkar, Mandai, Shukrawar Peth, Pune, Maharashtra 411002',
      phone: '+91-9822121283',
      phoneRaw: '+919822121283',
      pin: '411002',
    },
    {
      name: 'Wakad / Hinjewadi Branch',
      role: 'Branch Office — PCMC & IT Corridor',
      address:
        'Shop No. 01, Wakad, Shivaji Chowk, Hinjawadi Road, Above IDBI Bank, Wakadkar Wasti, Wakad, Pune, Maharashtra 411057',
      phone: '+91-9834070254',
      phoneRaw: '+919834070254',
      pin: '411057',
    },
  ],
};

export const ANNOUNCEMENTS = [
  'Factory-Direct B2B Custom Printing',
  'Pune, PCMC & Maharashtra',
  'Urgent Orders in 46–72 hrs',
];

export const STATS = [
  { value: '15+ yrs', label: 'Precision experience' },
  { value: '5,000+', label: 'B2B corporate clients' },
  { value: '250,000+', label: 'Items printed' },
  { value: '4.9 ★', label: 'Verified Pune reviews' },
];

export type CategorySlug = 'apparel' | 'caps' | 'umbrellas' | 'bags';

export interface Technique {
  slug: string;
  name: string;
  tagline: string;
  image: string;
  imageNote?: string;
  explanation: string[];
  suitable: string[];
  benefits: string[];
  applications: string[];
}

export const TECHNIQUES: Technique[] = [
  {
    slug: 'screen-printing',
    name: 'Screen Printing',
    tagline: 'High-volume spot-colour printing for apparel, umbrellas and bags',
    image: '/images/factory/screen-printing.jpg',
    explanation: [
      'Screen printing pushes ink through a fine mesh stencil onto the garment. At our Mandai works we run automatic 8-colour carousel presses with plastisol, discharge and non-PVC water-based inks.',
      'Inks are cured at high conveyor temperatures, so prints stay vibrant through repeated commercial laundering. Each brand colour is matched to your Pantone reference.',
    ],
    suitable: ['T-shirts', 'Polo t-shirts', 'Hoodies & sweatshirts', 'Corporate caps', 'Promotional umbrellas', 'Backpacks & bags'],
    benefits: [
      'Up to 8-colour spot printing',
      'Plastisol, discharge and non-PVC water-based inks',
      '5,000+ impressions per day capacity',
      'Pantone colour-matching precision',
      '50+ wash durability when cured',
    ],
    applications: ['Staff uniforms', 'Event t-shirts', 'Promotional giveaways', 'Corporate campaigns', 'Trade show merchandise'],
  },
  {
    slug: 'dtg-printing',
    name: 'DTG Printing',
    tagline: 'Direct-to-garment printing for detailed, multi-colour artwork on cotton',
    image: '/images/products/corporate-t-shirt.jpg',
    imageNote: 'Representative product visual — cotton t-shirt',
    explanation: [
      'DTG printing places ink directly onto the fabric with an inkjet head. It handles detailed, multi-colour logos, gradients and photographic artwork without separate screens.',
      'It works best on 100% cotton garments and is a practical choice for detailed artwork on small to medium production runs.',
    ],
    suitable: ['Cotton t-shirts', 'Promotional cotton t-shirts', 'Polo t-shirts', 'Hoodies & sweatshirts'],
    benefits: [
      'Full-colour artwork with fine detail',
      'No screen setup for multi-colour designs',
      'Soft hand-feel on cotton fabrics',
      'Practical for medium and short production runs',
    ],
    applications: ['Detailed brand logos', 'Team apparel', 'Launch merchandise', 'Personalised gifts', 'Sample runs'],
  },
  {
    slug: 'dtf-printing',
    name: 'DTF Printing',
    tagline: 'Direct-to-film transfers for sharp full-colour prints on any fabric',
    image: '/images/factory/dtf-heatpress.jpg',
    explanation: [
      'Direct-to-film printing prints your artwork onto a special film, which is then heat-pressed onto the garment. This gives full-colour, high-resolution gradients with sharp edge registration.',
      'Our industrial DTF lines and pneumatic heat presses work on 100% cotton, polyester and blended fabrics.',
    ],
    suitable: ['T-shirts', 'Hoodies & sweatshirts', 'Promotional jackets', 'Bags', 'Caps'],
    benefits: [
      'Full-colour gradients and photographic detail',
      'Works on cotton, polyester and blends',
      'Sharp edge registration',
      'Durable under repeated washing',
    ],
    applications: ['Team jerseys and hoodies', 'Event merchandise', 'Product launch kits', 'Corporate gifts', 'Sports and college events'],
  },
  {
    slug: 'sublimation-printing',
    name: 'Sublimation Printing',
    tagline: 'All-over, zero-hand-feel printing for polyester sportswear and jerseys',
    image: '/images/products/sublimation-t-shirts.jpg',
    imageNote: 'Representative product visual — sublimation t-shirt',
    explanation: [
      'Digital sublimation turns dyes into gas with heat so they bond inside the polyester fibre. The result is edge-to-edge, full-colour printing with no raised layer on the fabric.',
      'It is ideal for all-over designs with photographic gradients and unlimited colours.',
    ],
    suitable: ['Dry-fit sports t-shirts', 'Marathon and event jerseys', 'Sports team kits', 'Polyester promotional apparel'],
    benefits: [
      'All-over print coverage',
      'Breathable ink infusion with zero hand-feel',
      'Unlimited colours and smooth gradients',
      'Will not crack or peel like surface prints',
    ],
    applications: ['Marathons and runs', 'Sports team kits', 'IT corporate jerseys', 'College fests', 'Event merchandise'],
  },
  {
    slug: 'vinyl-printing',
    name: 'Vinyl Printing',
    tagline: 'Plotter-cut vinyl for crisp names, numbers and simple graphics',
    image: '/images/products/promotional-hoodies.jpg',
    imageNote: 'Representative product visual — apparel suitable for vinyl transfers',
    explanation: [
      'Vinyl printing cuts coloured or printed vinyl film with a plotter and applies it to the garment with a heat press. It gives very crisp edges for names, numbers and simple one- or two-colour graphics.',
      'It is economical for personalisation and small to medium batches.',
    ],
    suitable: ['T-shirts', 'Hoodies & sweatshirts', 'Polo t-shirts', 'Sports jerseys', 'Bags'],
    benefits: [
      'Crisp, clean edges on letters and numbers',
      'Durable heat-applied finish',
      'Easy personalisation of names and numbers',
      'Economical for small and medium batches',
    ],
    applications: ['Team names and numbers', 'Staff uniforms', 'Personalised gifting', 'Small-batch merchandise', 'Sports and school events'],
  },
  {
    slug: 'custom-embroidery',
    name: 'Custom Embroidery',
    tagline: 'High-precision multi-head embroidery for corporate crests and uniforms',
    image: '/images/factory/embroidery.jpg',
    explanation: [
      'Computerized multi-head embroidery machines stitch your logo directly into the fabric with high stitch-count precision and up to 15 colours per design.',
      '3D foam puff embroidery gives structured caps a raised, premium finish. It is the most durable branding option for heavy commercial uniform wear.',
    ],
    suitable: ['Corporate caps', 'Polo t-shirts', 'Promotional jackets', 'Hoodies & sweatshirts', 'Backpacks & bags'],
    benefits: [
      'Premium stitched look',
      'Up to 15 colours per design',
      '3D foam puff embroidery for caps',
      'Extremely durable for daily uniform wear',
    ],
    applications: ['Corporate crests', 'Executive polos', 'Structured caps', 'Jackets and hoodies', 'Premium gifting'],
  },
];

export const SERVICE_GROUPS: { group: string; items: string[] }[] = [
  {
    group: 'T-Shirt Printing',
    items: [
      'T-Shirt Printing',
      'Custom T-Shirt Printing',
      'Logo T-Shirt Printing',
      'Polo T-Shirt Printing',
      'Personalized T-Shirt Printing',
      'Gym T-Shirt Printing',
      'Sports T-Shirt Printing',
      'Digital T-Shirt Printing',
      'Collar T-Shirt Printing',
    ],
  },
  {
    group: 'Hoodies & Sweatshirts',
    items: ['Hoodie Printing', 'Sweat T-Shirt Printing', 'Custom Hoodies Printing', 'Customised Hoodies Printing'],
  },
  { group: 'Caps', items: ['Cap Printing'] },
  {
    group: 'Umbrellas',
    items: ['Umbrella Printing', 'Print Umbrella', 'Promotional Umbrellas Printing', 'PVC Umbrella Printing', 'Custom Umbrella Printing'],
  },
  {
    group: 'Promotional Gifts',
    items: [
      'Bottle Printing Services',
      'Mug Printing Services',
      'Badge Printing Services',
      'Diary Printing Services',
      'Pen Printing Services',
      'Mouse Pad Printing Services',
      'ID Card Printing Services',
      'Lanyard Printing Services',
    ],
  },
  { group: 'Corporate Gifting', items: ['Corporate Gifting Services'] },
  { group: 'Bags', items: ['Laptop Bags Printing Services', 'Backpack Printing Services'] },
];

export const ALL_SERVICES: string[] = SERVICE_GROUPS.flatMap((g) => g.items);

export interface ClientLogo {
  name: string;
  logo: string;
}

export const CLIENTS: ClientLogo[] = [
  { name: 'Amazon Web Services (AWS)', logo: '/images/clients/aws.webp' },
  { name: 'Kinetic Green', logo: '/images/clients/Kinetic-Green.webp' },
  { name: 'SIIB Symbiosis', logo: '/images/clients/SIIB.webp' },
  { name: 'Wisteria Real Estate', logo: '/images/clients/Wisteria.webp' },
  { name: '9 Para SF', logo: '/images/clients/9-Para-SF.webp' },
  { name: 'GECA', logo: '/images/clients/Geca.webp' },
  { name: 'Hotel Tiranga', logo: '/images/clients/Hotel-Tiranga.webp' },
  { name: 'Fastag', logo: '/images/clients/Fastag.webp' },
  { name: 'Prerna Foundation', logo: '/images/clients/Prerna.webp' },
  { name: 'Eneon Technologies', logo: '/images/clients/Eneon.webp' },
  { name: 'Audtech', logo: '/images/clients/Audtech.webp' },
  { name: 'Knowledge Hub', logo: '/images/clients/Knowledge-Hub.webp' },
  { name: 'New Tanishka Pvt Ltd', logo: '/images/clients/New-Tanishka-Pvt-Ltd.webp' },
  { name: 'EsroMagica', logo: '/images/clients/EsroMagica.webp' },
  { name: 'Rian Infotech', logo: '/images/clients/Rian.webp' },
  { name: 'The Light Catcher', logo: '/images/clients/The-Light-Catcher.webp' },
  { name: 'Shradha Enterprises', logo: '/images/clients/Shradha-Enterprises.webp' },
  { name: 'Pune Cylothon', logo: '/images/clients/Cylothon.webp' },
  { name: 'Q Events', logo: '/images/clients/Q-Events.webp' },
  { name: 'NR Corporation', logo: '/images/clients/NR.webp' },
];

export const SECTORS = [
  'IT & technology',
  'Manufacturing & automotive',
  'Education & institutions',
  'Hospitality',
  'Defence & services',
  'Real estate',
  'Events & sports',
  'Financial services',
];

export interface Testimonial {
  quote: string;
  name?: string;
  role: string;
  location: string;
  verifiedName: boolean;
}

export const TESTIMONIALS: Testimonial[] = [
  {
    quote:
      "I recently ordered custom T-shirts for a team event, and I couldn't be happier! From the first enquiry, communication was fast, friendly, and clear. They helped fine-tune the design, offered great suggestions on fabric, and delivered ahead of schedule. Vibrant colours, sharp details, and no fading even after multiple washes!",
    name: 'Labhesh Kamble',
    role: 'Vois',
    location: 'Maharashtra',
    verifiedName: true,
  },
  {
    quote:
      'Impressed with our custom T-shirts and caps! The prints are vibrant and high-quality, and the factory turnaround was super fast. Highly recommend Systemagic Printers Pvt. Ltd. throughout Pune. We will definitely order again!',
    name: 'Avinash Wajage',
    role: 'Cleannza Hospitality',
    location: 'Pune',
    verifiedName: true,
  },
  {
    quote:
      'We ordered polo t-shirts with logo printing. The quality of fabric and print was very good. They were cooperative and their operational efficiency was outstanding — they in fact delivered before time, which was commendable. Thank you Systemagic Printers!',
    name: 'Janhavi Todkar',
    role: 'E-Cell Moswcos',
    location: 'Pune',
    verifiedName: true,
  },
  {
    quote:
      'We placed a bulk order of 350 polo t-shirts for our annual tech conference in Hinjewadi Phase 1. The fabric hand-feel was exceptionally soft, and the chest embroidery was crisp. They even delivered a day earlier than scheduled.',
    role: 'Tech Solutions Firm',
    location: 'Hinjewadi, Pune',
    verifiedName: false,
  },
  {
    quote:
      "Systemagic's Wakad branch office made the sample approval super convenient for our procurement team. We visited, inspected fabric swatches, and finalized our corporate hoodie batch in under 30 minutes.",
    role: 'Automotive Engineering Client',
    location: 'Bhosari MIDC / Wakad',
    verifiedName: false,
  },
  {
    quote:
      'Our monsoon promotional campaign required 1,200 large golf umbrellas printed across 4 panels. Systemagic delivered vibrant color reproduction and sturdy ribs that handled heavy winds without issue.',
    role: 'Financial Services Group',
    location: 'Kothrud & Deccan, Pune',
    verifiedName: false,
  },
];

export const PROJECTS = [
  {
    title: '350 embroidered polo t-shirts for a tech conference',
    client: 'Tech Solutions Firm, Hinjewadi',
    summary: 'Soft hand-feel pique polos with crisp chest embroidery, delivered ahead of schedule for an annual conference.',
  },
  {
    title: 'Corporate hoodie batch approved at the Wakad branch',
    client: 'Automotive Engineering Client, Bhosari MIDC / Wakad',
    summary: 'Fabric swatches inspected and finalised in person at the Wakad branch before bulk production.',
  },
  {
    title: '1,200 four-panel golf umbrellas for a monsoon campaign',
    client: 'Financial Services Group, Kothrud & Deccan',
    summary: 'Vibrant multi-panel printing on sturdy, wind-resistant golf umbrellas for a seasonal promotional campaign.',
  },
];

export interface FaqItem {
  q: string;
  a: string;
}

export const FAQS: FaqItem[] = [
  {
    q: 'What is the minimum order quantity?',
    a: 'Our MOQ starts at 20–25 pieces for customized apparel (t-shirts, polos, hoodies) and 50 pieces for promotional merchandise (caps, umbrellas, bottles, conference bags). Product pages show the MOQ where it is verified. For other items, confirm the MOQ on your quote.',
  },
  {
    q: 'Can I customise products with my logo?',
    a: 'Yes. We print and embroider company logos on apparel, caps, umbrellas and bags. Our prepress team prepares a digital mockup showing placement and Pantone colour references. Production starts only after your written sign-off on the mockup.',
  },
  {
    q: 'Can I upload my own artwork?',
    a: 'Yes. Upload vector files (AI, CDR, EPS, PDF, SVG) or images (PNG, JPG) on the product page or on the quote form. Our design team prepares digital mockups in 24–48 hours. Artwork is stored privately and used only for your order.',
  },
  {
    q: 'What printing methods are available?',
    a: 'Screen printing, DTG printing, DTF printing, sublimation printing, vinyl printing and custom embroidery. We recommend the right method for your fabric, design and quantity.',
  },
  {
    q: 'How is pricing calculated?',
    a: 'Pricing depends on the product, fabric and GSM, order quantity, printing method, number of print colours and logo positions. Starting prices on this site are indicative and come from the Systemagic workbook. Your final quotation confirms the price and is valid for 15 days. Prices are exclusive of GST; every shipment carries a GST tax invoice.',
  },
  {
    q: 'How long does production take?',
    a: 'Standard production takes 5–7 business days after artwork proof confirmation. Urgent orders can be handled in 46–72 hours, subject to production capacity verification and rush scheduling charges.',
  },
  {
    q: 'Do you offer bulk orders?',
    a: 'Yes. We manufacture bulk corporate orders from 50 pieces to 10,000+ units at our Mandai works in Pune, with tiered wholesale pricing and 100% B2B GST invoicing.',
  },
  {
    q: 'Can I request a sample?',
    a: 'Yes. Sample inspection and fabric swatch checks can be arranged at our Mandai works or the Wakad branch office. Contact our sales desk to schedule a visit.',
  },
  {
    q: 'Do the prints stay good after washing?',
    a: 'Yes. We use strong inks and proper curing, so prints stay clean, vibrant and steady even after 50+ regular commercial washes.',
  },
  {
    q: 'Do you deliver across Pune and outside Maharashtra?',
    a: 'Yes. We offer doorstep commercial delivery across Pune and PCMC — including Hinjewadi, Wakad, Bhosari, Hadapsar, Magarpatta City, Kharadi and Kothrud — and ship across India.',
  },
  {
    q: 'Is Systemagic reliable for urgent orders?',
    a: 'Yes. Our in-house 8-colour automatic carousels and multi-head computerized embroidery units handle urgent corporate orders while maintaining strict pre-dispatch QC inspection.',
  },
  {
    q: 'Do you provide GST invoices?',
    a: 'Yes. Every finished shipment is accompanied by a GST tax invoice with the applicable HSN code, so your company can claim input tax credit.',
  },
  {
    q: 'Are the prices on this website final?',
    a: 'No. Prices on product cards are indicative starting prices per piece. The final price is confirmed in your written quotation after we review the specification, quantity, artwork and delivery location.',
  },
];

export interface BlogSection {
  heading?: string;
  paragraphs?: string[];
  bullets?: string[];
}

export interface BlogPost {
  slug: string;
  title: string;
  category: string;
  date: string;
  readTime: string;
  excerpt: string;
  image: string;
  sections: BlogSection[];
}

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: 'importance-of-corporate-t-shirt-in-brand-building',
    title: 'The Strategic Importance of Corporate T-Shirts in Brand Building',
    category: 'Corporate Apparel',
    date: 'October 31, 2026',
    readTime: '3 min read',
    excerpt:
      'How unified employee attire builds cohesive internal culture and presents a polished, professional image to clients.',
    image: '/images/work/blog-corporate-apparel.webp',
    sections: [
      {
        paragraphs: [
          'For organizations operating across Pune, PCMC and Maharashtra, a recognizable and consistent brand presence is vital. Corporate t-shirts turn employees, event teams and partners into visible brand ambassadors at offices, trade shows and community events.',
          'A well-made t-shirt also supports internal culture. When teams wear the same apparel at launches, offsites and sports days, it builds a shared identity that generic clothing cannot match.',
        ],
      },
      {
        heading: 'Material standards and manufacturing precision',
        paragraphs: [
          'Manufacturing excellence at Systemagic Printers starts at our Mandai central works in Shukrawar Peth. With automatic screen printing carousels, multi-head embroidery rigs and pneumatic heat transfer presses, we deliver crisp detail on every run.',
        ],
        bullets: [
          'Fabric & build: combed cotton, bio-washed cotton and dry-fit blends selected for daily wear.',
          'Precision branding: exact Pantone shade matching and high-density ink registration.',
          'B2B fulfilment: GST invoice with full input tax credit and doorstep corporate delivery.',
        ],
      },
      {
        heading: 'Ordering with Systemagic Printers',
        paragraphs: [
          'Whether you need a batch of 50 pieces for an IT project kickoff in Hinjewadi or 5,000 units for an annual corporate conference, our sales desk provides itemised quotes and sample inspection assistance.',
          'Share your logo artwork and quantity to get a digital mockup in 24–48 hours. Add products to your Quote Bag to start a request.',
        ],
      },
    ],
  },
  {
    slug: 'benefits-of-promotional-umbrella-in-outdoor-events',
    title: 'Benefits of Promotional Umbrellas in Outdoor Events & Brand Activations',
    category: 'Monsoon Merchandise',
    date: 'October 30, 2026',
    readTime: '3 min read',
    excerpt:
      'Maximizing outdoor brand visibility during monsoon trade fairs, real estate site visits and community events.',
    image: '/images/work/blog-monsoon-merchandise.webp',
    sections: [
      {
        paragraphs: [
          'Pune’s monsoon is long, and an umbrella stays in daily use for months. That makes a branded umbrella one of the most cost-effective promotional items for outdoor events, trade fairs, site visits and community activations.',
          'A large canopy gives your logo wide, readable space. Multi-panel printing lets brand colours and key messages appear from every angle.',
        ],
      },
      {
        heading: 'Why promotional umbrellas work',
        bullets: [
          'Long brand exposure: a single umbrella is used again and again through the season.',
          'High perceived value: a sturdy golf or auto-open umbrella feels like a real gift, not a giveaway.',
          'Outdoor visibility: large 21, 24 and 30-inch canopies show logos across a crowd.',
          'Practical for many sectors: real estate, hospitality, BFSI, events and retail campaigns.',
        ],
      },
      {
        heading: 'Choosing the right umbrella',
        paragraphs: [
          'Consider fabric, frame and fold type before finalising your order. 190T pongee and nylon UV-coated fabrics are standard, while 210T heavy duty fabric, fiberglass ribs and push-button handles suit premium golf umbrellas.',
          'Check stitching, rib strength and print clarity before bulk production. Our team can help you select the right combination for your budget and campaign.',
        ],
      },
    ],
  },
  {
    slug: 'how-promotional-sports-caps-is-a-smart-marketing-strategy',
    title: 'How Promotional Sports Caps is a Smart Marketing Strategy for Enterprises',
    category: 'Headwear & Caps',
    date: 'October 29, 2026',
    readTime: '3 min read',
    excerpt:
      'Harnessing the popularity of corporate cricket tournaments and sports days to boost organizational team spirit.',
    image: '/images/work/blog-headwear-caps.webp',
    sections: [
      {
        paragraphs: [
          'Corporate cricket tournaments, sports days and inter-department leagues bring teams together. A branded sports cap gives every participant a lasting souvenir and keeps your brand visible on and off the field.',
          'Caps are also a practical everyday item. Because one size fits most, ordering and distribution are simple.',
        ],
      },
      {
        heading: 'Where sports caps deliver value',
        bullets: [
          'Corporate sports tournaments and annual days.',
          'Outdoor campaigns, roadshows and dealer meets.',
          'Employee welcome kits and festival gifting.',
          'College fests, marathons and community events.',
        ],
      },
      {
        heading: 'Branding options for caps',
        paragraphs: [
          'Embroidery gives a premium, durable finish and suits structured caps. 3D puff embroidery adds a raised look to front logos. Screen printing is a budget-friendly option for larger quantities and bold graphics.',
          'Share your logo and quantity to receive a digital mockup before production.',
        ],
      },
    ],
  },
  {
    slug: 'how-to-choose-the-best-tshirt-printing-method-for-your-brand-or-business',
    title: 'How to Choose the Best T-Shirt Printing Method for Your Brand or Business',
    category: 'Technical Printing',
    date: 'October 28, 2026',
    readTime: '3 min read',
    excerpt:
      'A direct comparison of plastisol screen printing, direct-to-garment (DTG), vinyl heat transfers and sublimation.',
    image: '/images/factory/dtf-heatpress.jpg',
    sections: [
      {
        paragraphs: [
          'The right printing method depends on your fabric, design, quantity and budget. The same logo can look very different in screen print, DTG, vinyl or sublimation.',
        ],
      },
      {
        heading: 'Quick comparison',
        bullets: [
          'Screen printing: best for high-volume runs with bold spot colours. Up to 8 colours, very durable and economical per piece at scale.',
          'DTG printing: best for detailed, multi-colour artwork on cotton. No screens needed, soft finish and practical for smaller runs.',
          'DTF printing: full-colour gradients with sharp edges on cotton, polyester and blends. Great for hoodies, jerseys and event merchandise.',
          'Sublimation: all-over printing on polyester. The ink bonds into the fabric with zero hand-feel — ideal for sports and marathon tees.',
          'Vinyl printing: crisper letters and numbers for names, team IDs and simple graphics.',
          'Embroidery: stitched logos with a premium look, ideal for polos, caps and jackets.',
        ],
      },
      {
        heading: 'Match the method to the garment',
        paragraphs: [
          'Cotton t-shirts work with screen printing, DTG, DTF and vinyl. Dry-fit polyester sportswear performs best with sublimation. Polo shirts, caps and jackets suit embroidery.',
          'Share your artwork and target quantity. Our team will recommend the method that gives the best result for your order.',
        ],
      },
    ],
  },
  {
    slug: 'a-buying-guide-on-custom-hoodie-printing',
    title: 'A Complete Guide to Hoodie Printing: Best Techniques, Fabrics & Durability',
    category: 'Winter Wear',
    date: 'October 27, 2026',
    readTime: '3 min read',
    excerpt:
      'Technical deep dive into 320 GSM brushed fleece, silicone washes and high-density screen printing inks.',
    image: '/images/work/branded-hoodies.jpg',
    sections: [
      {
        paragraphs: [
          'A corporate hoodie is worn more than almost any other merchandise item. To make it last, the fabric weight, fleece quality and print method must work together.',
        ],
      },
      {
        heading: 'Choose the right fabric',
        bullets: [
          '320 GSM cotton fleece: warm, soft and suitable for Pune winters and office wear.',
          '360 GSM super heavy fleece: a premium option for branded gifting.',
          'Cotton-poly rich fleece (80/20): keeps shape and reduces shrinkage.',
          'Brushed soft fleece interior with a kangaroo pocket and drawstrings for comfort.',
        ],
      },
      {
        heading: 'Printing techniques for hoodies',
        paragraphs: [
          'High-density screen printing gives bold, crisp logos and is the most durable option for large chest prints. Embroidery suits small left-chest crests and premium gifting. DTF handles full-colour designs with gradients and fine detail.',
          'After printing, proper curing prevents cracking or peeling. We recommend washing inside out in cold water and avoiding direct ironing on the decoration.',
        ],
      },
      {
        heading: 'Custom hoodie specifications at Systemagic',
        paragraphs: [
          'Our custom promotional hoodies come in pullover or full-zip styles with YKK zippers, in 320 GSM and 360 GSM Super Heavy variants. MOQ is 25 pieces with indicative pricing from ₹450 per piece. Share your artwork for a mockup and quotation.',
        ],
      },
    ],
  },
  {
    slug: 'why-custom-cap-printing-is-perfect-for-promotions-gifting-and-brand-awareness',
    title: 'Why Custom Cap Printing is Perfect for Promotions, Gifting & Brand Awareness',
    category: 'Headwear & Caps',
    date: 'October 26, 2026',
    readTime: '3 min read',
    excerpt:
      'Budget-friendly, one-size-fits-all versatility makes embroidered caps an essential addition to any corporate kit.',
    image: '/images/products/corporate-promotional-caps.jpg',
    sections: [
      {
        paragraphs: [
          'Caps sit at the centre of corporate gifting for a simple reason: they are practical, comfortable and visible. One size fits most, so distribution at events is quick and hassle-free.',
        ],
      },
      {
        heading: 'What makes caps a strong promotional item',
        bullets: [
          'Budget-friendly per unit for large campaigns.',
          'Adjustable strap fits most wearers without size charts.',
          'Embroidery gives a premium, durable finish.',
          'Useful for outdoor events, sports days and everyday staff wear.',
        ],
      },
      {
        heading: 'Specifications and order details',
        paragraphs: [
          'Our corporate promotional caps are made from heavy cotton twill in a 6-panel structured crown, with options for polyester mesh, metal buckle or Velcro adjuster, and embroidered ventilation eyelets. Standard colours include royal blue, black, white, red, navy and bottle green.',
          'The MOQ is 50 pieces with indicative pricing from ₹75 per piece. Send your logo for a digital mockup and quotation.',
        ],
      },
    ],
  },
];

export const BLOG_BY_SLUG: Record<string, BlogPost> = Object.fromEntries(
  BLOG_POSTS.map((post) => [post.slug, post]),
);

export const GALLERY_ITEMS = [
  {
    title: 'Automatic Screen Printing Carousel',
    category: 'Screen Printing Unit',
    description:
      'High-output 8-colour automatic revolving carousel capable of printing up to 800 t-shirts per hour with consistent plastisol and water-based ink registration.',
    image: '/images/factory/screen-printing.jpg',
  },
  {
    title: 'Multi-Head Computerized Embroidery',
    category: 'Embroidery Suite',
    description:
      'Precision 12-needle multi-head embroidery machines for 3D puff embroidery, company crests and pocket branding on caps, jackets and polo shirts.',
    image: '/images/factory/embroidery.jpg',
  },
  {
    title: 'Large-Format DTF & Heat Transfers',
    category: 'DTF & Heat Press',
    description:
      'Industrial pneumatic heat presses and large-format DTF lines for vibrant, full-colour prints on apparel and event merchandise.',
    image: '/images/factory/dtf-heatpress.jpg',
  },
  {
    title: 'Pre-Dispatch Inspection & Ironing Station',
    category: 'Quality Inspection',
    description:
      'Individual garment trimming, steam ironing, piece-by-piece stitch checking and polybag packaging before bulk carton consolidation.',
    image: '/images/factory/qc-inspection.jpg',
  },
  {
    title: 'Corporate Polo T-Shirts',
    category: 'Custom Creations',
    description: 'Embroidered corporate polo t-shirts prepared for a team merchandise order.',
    image: '/images/work/corporate-polos.jpg',
  },
  {
    title: 'Branded Hoodies for Corporate Teams',
    category: 'Custom Creations',
    description: 'Fleece hoodies with chest logos for corporate uniforms and winter gifting.',
    image: '/images/work/branded-hoodies.jpg',
  },
  {
    title: 'Cap Branding Workshop',
    category: 'Custom Creations',
    description: 'Structured caps with embroidered crests for events and campaigns.',
    image: '/images/work/cap-workshop.jpg',
  },
  {
    title: 'Umbrella Printing & Branding',
    category: 'Custom Creations',
    description: 'Multi-panel printed promotional umbrellas for monsoon campaigns.',
    image: '/images/work/umbrella-workshop.jpg',
  },
];

export interface LegalSection {
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
}

export const TERMS_SECTIONS: LegalSection[] = [
  {
    heading: '1. Scope of Commercial Operations',
    paragraphs: [
      'Systemagic Printers Pvt. Ltd. operates exclusively as a business-to-business (B2B) manufacturer, commercial printer and promotional merchandise supplier. The estimates, digital proofs and manufacturing runs generated through this platform are governed by these standard commercial terms.',
    ],
  },
  {
    heading: '2. Quotation Validity & Minimum Order Quantities (MOQ)',
    paragraphs: [
      'All formal quotations issued are valid for fifteen (15) calendar days from the date of dispatch, subject to raw fabric and ink market availability.',
      'Unless explicitly agreed in a customized written quote, our standard Minimum Order Quantity (MOQ) is 25 units per design/colourway for corporate apparel and 50 units for specialized corporate gifts and promotional umbrellas.',
    ],
  },
  {
    heading: '3. Artwork Verification & Digital Proof Sign-off',
    paragraphs: [
      'Prior to scheduled batch production, our prepress team prepares an official digital mockup outlining exact dimensions, placement coordinates and Pantone colour references.',
      'Production will strictly begin only after written or digital sign-off from the client’s designated point of contact. Any design modifications requested after physical screen preparation or computer embroidery digitizing may incur additional setup fees.',
    ],
  },
  {
    heading: '4. Turnaround Times & Delivery Logistics',
    paragraphs: [
      'Standard production turnaround is 5 to 7 business days following artwork proof confirmation. Rush batches (48-hour or 24-hour turnaround) are subject to production capacity verification and rush scheduling surcharges. Direct delivery is provided across our 61 Pune and PCMC service localities.',
    ],
  },
  {
    heading: '5. Invoicing & GST',
    paragraphs: [
      'All finished shipments are accompanied by official GST tax invoices with appropriate HSN codes, allowing corporate purchasers to claim full input tax credit under Indian tax statutes.',
    ],
  },
];

export const PRIVACY_SECTIONS: LegalSection[] = [
  {
    heading: '1. Commitment to B2B Data Privacy',
    paragraphs: [
      'Systemagic Printers Pvt. Ltd. ("we", "our", "us") values the trust placed in us by our corporate, institutional and commercial clients. This Privacy Policy details our procedures regarding the collection, use, retention and security of corporate contact information and proprietary digital artwork submitted through our website and quoting platforms, in compliance with the Digital Personal Data Protection Act, 2023 (DPDPA) of India.',
    ],
  },
  {
    heading: '2. Confidentiality of Client Artwork & Intellectual Property',
    paragraphs: [
      'As a commercial printing partner, we routinely receive vector logos, brand guidelines, typography assets and artwork files (AI, CDR, EPS, PDF, SVG, PNG, JPG).',
    ],
    bullets: [
      'Isolated storage: all client vector files and mockups are stored on encrypted, non-public storage partitions that are inaccessible to search engines or public crawlers.',
      'Exclusive commercial use: your brand assets and proprietary logos will solely be utilized for the explicit purpose of producing authorized samples, digital proofs and bulk manufacturing ordered by your organization.',
      'No commercial resale or distribution: we will never license, sell, showcase or repurpose your proprietary trademarks or designs without written authorization.',
    ],
  },
  {
    heading: '3. Corporate Information We Collect',
    paragraphs: ['When you submit a quotation request, we collect:'],
    bullets: [
      'Authorised representative name and business email address',
      'Corporate phone and WhatsApp contact number',
      'Company name, GST registration details and registered billing address',
      'Order specifications, fabric GSM, apparel sizing and delivery destinations',
    ],
  },
  {
    heading: '4. Security Measures & Retention',
    paragraphs: [
      'We implement role-based access control (RBAC), ensuring only authorized sales engineers and production managers access your quotation records and artwork files. Client records are retained only for the duration required to complete orders, fulfil warranty obligations and comply with Indian GST and commercial accounting regulations.',
    ],
  },
  {
    heading: '5. Contact Our Data Desk',
    paragraphs: [
      'For questions regarding this policy, to request data rectification, or to request deletion of non-accounting records, please contact: Systemagic Printers Pvt. Ltd., 2nd Floor, Ankita Chambers, 351, Chhatrapati Shivaji Maharaj Rd, Mandai, Shukrawar Peth, Pune 411002. Email: smpsales09@gmail.com | Phone: +91-9822121283.',
    ],
  },
];

export const SHIPPING_SECTIONS: LegalSection[] = [
  {
    heading: 'Production turnaround',
    paragraphs: [
      'Standard production turnaround is 5 to 7 business days after you confirm the digital artwork proof.',
      'Rush batches (48-hour or 24-hour turnaround) are subject to production capacity verification and rush scheduling surcharges. Urgent corporate orders are handled in 46–72 hours where capacity allows.',
    ],
  },
  {
    heading: 'Dispatch and delivery',
    paragraphs: [
      'Direct delivery is provided across our 61 Pune and PCMC service localities, including Hinjewadi IT Park, Wakad, PCMC, Bhosari, Hadapsar, Magarpatta City, Kharadi and Kothrud.',
      'Bulk orders are also shipped across India. Delivery location, dispatch mode and any freight charges are confirmed in your written quotation.',
    ],
  },
  {
    heading: 'Order tracking and receiving',
    paragraphs: [
      'Once production is complete, our sales desk shares the dispatch status with your designated point of contact. Please check carton counts, sizes and print quality at the time of receipt and report any issue to the sales desk with photographs.',
      'Every finished shipment is accompanied by a GST tax invoice with the applicable HSN code.',
    ],
  },
];

export const REFUND_SECTIONS: LegalSection[] = [
  {
    heading: 'Custom manufacturing orders',
    paragraphs: [
      'Every bulk order is manufactured to your artwork and specification. Production starts only after written or digital sign-off on the digital mockup.',
      'Cancellation, refund and replacement terms for your order are stated in your written quotation and confirmed before production begins. Terms can differ by product, quantity and production stage.',
    ],
  },
  {
    heading: 'Design changes and setup charges',
    paragraphs: [
      'Any design modifications requested after physical screen preparation or computer embroidery digitizing may incur additional setup fees.',
    ],
  },
  {
    heading: 'Quality concerns',
    paragraphs: [
      'If a delivered item does not match the approved digital mockup or specification, contact our sales desk with photographs and the invoice reference. We will review the concern and confirm the resolution under the terms of your quotation.',
    ],
  },
  {
    heading: 'How to request a cancellation or refund review',
    paragraphs: [
      'Contact our commercial desk at +91-9822121283 or smpsales09@gmail.com with your quotation reference and order details. Nothing on this page overrides the written terms in your quotation.',
    ],
  },
];
