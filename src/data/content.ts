export type RoutePath =
  | '/'
  | '/qr-menu'
  | '/demo'
  | '/pricing'
  | '/services'
  | '/case-studies'
  | '/blog'
  | '/about'
  | '/contact'
  | '/privacy'
  | '/terms'
  | '/refund-policy';

export const BRAND = {
  name: 'Noventix',
  domain: 'noventix.in',
  appUrl: 'app.noventix.in',
  menuUrl: 'menu.noventix.in',
  email: 'hello@noventix.in',
  whatsappNumber: '919826044120',
  whatsappDisplay: '+91 98260 44120',
  city: 'Jaipur, Rajasthan',
  serviceArea: 'Jaipur, Udaipur, Jodhpur & Pan-India remote onboarding',
  founderName: 'Aarav Kulkarni',
  founderRole: 'Founder, Noventix',
};

export const IMAGES = {
  heroQr: '/src/assets/images/hero_restaurant_qr_1796578181892.jpg',
  studioWorkspace: '/src/assets/images/agency_studio_workspace_1796578181422.jpg',
  founderPortrait: '/src/assets/images/founder_portrait_studio_1796578182528.jpg',
  caseBistro: '/src/assets/images/case_study_bistro_1796578182590.jpg',
  caseRoastery: '/src/assets/images/case_study_roastery_1796578182426.jpg',
  blogReviews: '/src/assets/images/blog_restaurant_reviews_1796578182966.jpg',
};

export const ROUTE_META: Record<
  RoutePath,
  {title: string; description: string; whatsappMessage: string}
> = {
  '/': {
    title: 'Noventix — Restaurant QR Menu, Ordering & Digital Marketing',
    description:
      'Grow restaurant Google reviews, table orders, and local footfall with Noventix. Try our live QR menu demo or talk to our team on WhatsApp.',
    whatsappMessage:
      'Hi Noventix, I visited your homepage and want to learn how your QR menu or marketing services can help my business.',
  },
  '/qr-menu': {
    title: 'QR Menu, Table Ordering & Google Reviews — Noventix',
    description:
      'Replace printed menus with a fast QR menu, WhatsApp table order alerts, and a compliant Google review flow for Indian restaurants and cafes.',
    whatsappMessage:
      'Hi Noventix, I am interested in the 30-day pilot for the QR Menu and Google Review system for my restaurant.',
  },
  '/demo': {
    title: 'Live QR Menu & Counter Demo — Noventix',
    description:
      'Scan the QR code or test our sample cafe menu, Google rating flow, and view-only counter dashboard live in your browser.',
    whatsappMessage:
      'Hi Noventix, I just tried the Chai & Spice Bistro live demo and want a setup like this for my outlet.',
  },
  '/pricing': {
    title: 'QR Menu Pricing in INR (Starter, Pro, Growth) — Noventix',
    description:
      'Transparent monthly pricing in INR for the Noventix QR menu, table ordering, and review system. Start with a 30-day pilot.',
    whatsappMessage:
      'Hi Noventix, I reviewed your INR pricing plans and would like a quote for my restaurant.',
  },
  '/services': {
    title: 'Digital Marketing Services for Local Businesses — Noventix',
    description:
      'Google Business Profile management, Instagram reels, Meta and Google ads, and fast websites built for Indian restaurants, clinics, and retail.',
    whatsappMessage:
      'Hi Noventix, I want to discuss digital marketing services (GBP, ads, or social media) for my business.',
  },
  '/case-studies': {
    title: 'Pilot Results & Case Studies — Noventix',
    description:
      'See how pilot restaurants and local businesses improved Google review velocity, table turnaround, and walk-in inquiries with Noventix.',
    whatsappMessage:
      'Hi Noventix, I read your pilot case studies and want to explore similar results for my outlet.',
  },
  '/blog': {
    title: 'Restaurant Growth & Review Guides — Noventix Blog',
    description:
      'Practical guides for Indian restaurant and cafe owners on earning Google reviews, replying to low ratings, and cutting menu print costs.',
    whatsappMessage:
      'Hi Noventix, I read one of your blog guides and had a quick question for your team.',
  },
  '/about': {
    title: 'About Noventix — Digital Marketing Agency in Jaipur, Rajasthan',
    description:
      'Meet the founder and team behind Noventix digital marketing agency in Jaipur and our restaurant QR menu platform.',
    whatsappMessage:
      'Hi Noventix team, I read your story on the About page and would like to connect.',
  },
  '/contact': {
    title: 'Contact & Book a Discovery Call — Noventix',
    description:
      'Send an inquiry, book a 15-minute discovery call in IST, or message Noventix directly on WhatsApp.',
    whatsappMessage:
      'Hi Noventix, I would like to schedule a quick call to discuss my business requirements.',
  },
  '/privacy': {
    title: 'Privacy Policy — Noventix',
    description: 'How Noventix collects, stores, and protects contact and phone data under Indian DPDP standards.',
    whatsappMessage: 'Hi Noventix, I have a question regarding your privacy policy.',
  },
  '/terms': {
    title: 'Terms of Service — Noventix',
    description: 'Service terms for Noventix digital marketing retainers and QR menu subscriptions.',
    whatsappMessage: 'Hi Noventix, I have a question about your terms of service.',
  },
  '/refund-policy': {
    title: 'Refund & 30-Day Pilot Policy — Noventix',
    description: 'Clear refund rules for the 30-day QR menu pilot, setup fees, and monthly retainers.',
    whatsappMessage: 'Hi Noventix, I would like clarification on the 30-day pilot refund policy.',
  },
};

export function buildWhatsAppLink(message: string): string {
  return `https://wa.me/${BRAND.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export interface PricingPlan {
  id: 'starter' | 'pro' | 'growth';
  name: string;
  tagline: string;
  setupFeeInr: number;
  monthlyInr: number;
  recommended?: boolean;
  summary: string;
  features: string[];
}

export const PRICING_PLANS: PricingPlan[] = [
  {
    id: 'starter',
    name: 'Starter',
    tagline: 'For cafes & single-counter outlets',
    setupFeeInr: 2499,
    monthlyInr: 999,
    summary: 'Fast QR menu + compliant Google review link to replace printed menus.',
    features: [
      'Branded mobile menu at menu.noventix.in/your-outlet',
      'Unlimited dish & price updates anytime',
      'Compliant Google Review + private feedback flow',
      'Printable high-res QR standee artwork (PDF)',
      'WhatsApp & email support during business hours',
    ],
  },
  {
    id: 'pro',
    name: 'Pro',
    tagline: 'For dine-in restaurants & busy bistros',
    setupFeeInr: 3999,
    monthlyInr: 1799,
    recommended: true,
    summary: 'Everything in Starter plus table-wise ordering, counter screen, and instant alerts.',
    features: [
      'Everything in Starter',
      'Table-wise QR ordering (up to 35 tables)',
      'Live counter dashboard on app.noventix.in',
      'Instant WhatsApp order & low-rating alerts',
      'Menu onboarding & staff training session',
    ],
  },
  {
    id: 'growth',
    name: 'Growth',
    tagline: 'For multi-floor dining & high-volume kitchens',
    setupFeeInr: 5999,
    monthlyInr: 2999,
    summary: 'Full table ordering, Google Business Profile care, and priority monthly check-ins.',
    features: [
      'Everything in Pro (unlimited tables)',
      'Monthly Google Business Profile optimization',
      'Weekly review-response drafts & ranking audit',
      'Custom domain mapping (menu.yourrestaurant.in)',
      'Dedicated account manager on WhatsApp',
    ],
  },
];

export const PRICING_COMPARISON_ROWS: Array<{
  feature: string;
  starter: string;
  pro: string;
  growth: string;
}> = [
  {feature: 'Digital QR Menu (Zero app install)', starter: 'Included', pro: 'Included', growth: 'Included'},
  {feature: 'Veg / Non-veg & Spice indicators', starter: 'Included', pro: 'Included', growth: 'Included'},
  {feature: 'Table-wise ordering cart', starter: '—', pro: 'Up to 35 tables', growth: 'Unlimited tables'},
  {feature: 'Counter order dashboard', starter: '—', pro: 'Included', growth: 'Included'},
  {feature: 'WhatsApp alerts for low ratings', starter: 'Email only', pro: 'Instant WhatsApp', growth: 'Instant WhatsApp'},
  {feature: 'Google review + private feedback flow', starter: 'Included', pro: 'Included', growth: 'Included'},
  {feature: 'Menu photography & dish setup', starter: 'Self-upload guide', pro: 'Done-for-you setup', growth: 'Done-for-you + updates'},
  {feature: 'Google Business Profile monthly care', starter: '—', pro: '—', growth: 'Included'},
];

export const PRICING_ADDONS = [
  {name: 'Printed Acrylic Table Standees (Pack of 15)', price: '₹2,400 one-time'},
  {name: 'On-Site Dish Photography (Up to 25 dishes, Jaipur)', price: '₹4,500 one-time'},
  {name: 'Additional Outlet / Branch Setup', price: '₹799 / month per branch'},
  {name: 'Hindi + English Bilingual Menu Setup', price: '₹1,500 one-time'},
];

export interface ServiceItem {
  number: string;
  title: string;
  audience: string;
  description: string;
  included: string[];
  outcome: string;
}

export const AGENCY_SERVICES: ServiceItem[] = [
  {
    number: '01',
    title: 'Google Business Profile & Local Search',
    audience: 'For restaurants, clinics, salons, and local retail stores',
    description:
      'When someone searches "best cafe near me" or "dental clinic in Vaishali Nagar Jaipur", your Google Maps listing decides whether they walk in or scroll past.',
    included: [
      'Complete profile cleanup, categories, and service menus',
      'Weekly photo updates, Google Posts, and Q&A seeding',
      'Review-reply workflow and spam listing monitoring',
      'Monthly call, direction-click, and discovery report',
    ],
    outcome: 'More map-pack calls and direction taps without paying per click.',
  },
  {
    number: '02',
    title: 'Social Media & Short-Form Reels',
    audience: 'For hospitality brands, cafes, and consumer businesses',
    description:
      'Consistent, grounded visual content filmed and edited to look like real food and real spaces—not template graphics.',
    included: [
      'Monthly content calendar aligned to weekend offers & festivals',
      '8–12 edited vertical reels + carousel menus or guides',
      'Comment and DM response playbook for table inquiries',
      'Creator/food-blogger coordination in your city',
    ],
    outcome: 'Steady local awareness that turns profile visits into weekend bookings.',
  },
  {
    number: '03',
    title: 'Meta & Google Performance Ads',
    audience: 'For coaching institutes, clinics, cloud kitchens, and D2C',
    description:
      'Hyper-local ad campaigns targeted within 3–8 km of your store or city, routed directly to WhatsApp or a fast booking form.',
    included: [
      'Radius-targeted Instagram/Facebook & Google Search campaigns',
      'Click-to-WhatsApp ad funnels with lead tracking sheet',
      'Weekly cost-per-lead audit and creative refresh',
      'Zero markups—you pay Meta/Google directly from your card',
    ],
    outcome: 'Predictable daily inquiries with clear cost-per-conversation tracking.',
  },
  {
    number: '04',
    title: 'Fast Websites & Landing Pages',
    audience: 'For SMBs upgrading from slow template sites or Linktrees',
    description:
      'Mobile-first websites engineered to load under 2.5 seconds on 4G Android phones, wired directly to WhatsApp and call booking.',
    included: [
      'Clean mobile-first design with clear pricing & services',
      'Lead forms connected to email and spreadsheet/database',
      'Technical SEO setup (titles, schema, sitemap, Search Console)',
      'Analytics tracking for button clicks and form leads',
    ],
    outcome: 'A clear front door that answers what you do and what it costs in 10 seconds.',
  },
];

export interface CaseStudyItem {
  slug: string;
  tag: string;
  client: string;
  city: string;
  engagement: string;
  headlineMetric: string;
  image: string;
  imageAlt: string;
  problem: string;
  solution: string;
  outcomes: string[];
  quote: string;
  quoteAuthor: string;
}

export const CASE_STUDIES: CaseStudyItem[] = [
  {
    slug: 'tamarind-table-bistro',
    tag: 'Pilot Partner · QR Menu & Reviews',
    client: 'The Tamarind Table',
    city: 'Jaipur',
    engagement: '60-Day Pilot Program',
    headlineMetric: '+46 Google Reviews in 60 Days',
    image: IMAGES.caseBistro,
    imageAlt: 'Guests dining at The Tamarind Table bistro with tabletop QR tents',
    problem:
      'A 14-table neighborhood bistro had only 38 Google reviews after 18 months because staff felt awkward asking tables to rate them, and laminated menus wore out every quarter.',
    solution:
      'Replaced printed menus with Noventix tabletop QR standees. After guests finished eating, the check-out screen invited everyone to share feedback, routing low ratings privately to the manager and inviting all diners to post on Google.',
    outcomes: [
      '46 new verified Google reviews added in 60 days (from 4.1 to 4.5 average)',
      'Saved ₹7,200 in quarterly menu reprint costs when seasonal prices changed',
      '5 private kitchen feedback alerts caught and resolved before becoming public complaints',
    ],
    quote:
      'We stopped printing paper sheets every time a dish changed, and guests actually leave reviews without our captains begging at the table.',
    quoteAuthor: 'Rohan Verma, Co-owner at The Tamarind Table (Pilot Partner)',
  },
  {
    slug: 'kaveri-roastery-cafe',
    tag: 'Pilot Partner · Table Ordering',
    client: 'Kaveri Craft Roastery',
    city: 'Pune',
    engagement: '45-Day Pilot Program',
    headlineMetric: '4.5 min Faster Rush-Hour Ordering',
    image: IMAGES.caseRoastery,
    imageAlt: 'Barista preparing coffee at Kaveri Craft Roastery beside countertop order tablet',
    problem:
      'On Saturday evenings, two floor staff struggled to take repeat beverage orders across outdoor seating, causing missed add-on orders and long waits for the bill.',
    solution:
      'Deployed Noventix Pro with table-numbered QR codes and a counter tablet view. Guests scanned to add cold brews or desserts directly without flagging down a server.',
    outcomes: [
      'Average repeat-order time dropped by ~4.5 minutes during Friday–Sunday peak hours',
      '22% of weekend tables placed a second beverage or dessert order via QR',
      'Staff trained in a single 25-minute afternoon walkthrough',
    ],
    quote:
      'People sitting outside used to skip ordering a second coffee because no one saw their hand raised. Now the order hits our counter screen immediately.',
    quoteAuthor: 'Meera Deshmukh, Manager at Kaveri Craft Roastery (Pilot Partner)',
  },
  {
    slug: 'arogya-dental-care',
    tag: 'Agency Client · Local SEO & Ads',
    client: 'Arogya Dental & Implant Studio',
    city: 'Jaipur',
    engagement: '90-Day Marketing Retainer',
    headlineMetric: '54 Direct Inquiries / Month',
    image: IMAGES.studioWorkspace,
    imageAlt: 'Noventix team reviewing local search and ad campaign performance',
    problem:
      'The clinic relied solely on word-of-mouth and had an outdated Google Business listing with wrong clinic hours and zero recent photos.',
    solution:
      'Rebuilt their Google Business Profile, added treatment-specific landing pages, and launched a 6 km radius Click-to-WhatsApp Meta campaign for dental checkups.',
    outcomes: [
      '54 qualified WhatsApp & phone inquiries per month by month 3',
      'Google Maps direction requests grew from 42 to 138 per month',
      'Every lead tracked in a shared sheet with clear cost-per-booking',
    ],
    quote:
      'Noventix gave us plain weekly numbers—how many people called, how many messaged on WhatsApp, and what it cost. No confusing marketing jargon.',
    quoteAuthor: 'Dr. Siddharth Joshi, Founder at Arogya Dental Studio',
  },
];

export interface BlogPost {
  slug: string;
  category: 'Google Reviews' | 'QR Menus' | 'Local Marketing';
  title: string;
  excerpt: string;
  readTime: string;
  publishedDate: string;
  image: string;
  imageAlt: string;
  sections: Array<{heading: string; paragraphs: string[]}>;
}

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: 'get-more-google-reviews-without-breaking-policy',
    category: 'Google Reviews',
    title: 'How Indian Restaurants Can Get More 5-Star Google Reviews Without Breaking Policy',
    excerpt:
      'Why review gating gets profiles suspended, and the simple table-side feedback flow that earns steady Google reviews honestly.',
    readTime: '4 min read',
    publishedDate: 'November 2026',
    image: IMAGES.blogReviews,
    imageAlt: 'Cafe manager reading customer review feedback on smartphone',
    sections: [
      {
        heading: 'Why "Only Send Happy Guests to Google" Backfires',
        paragraphs: [
          'Many restaurants ask software tools to hide the Google Review button from anyone who taps 1, 2, or 3 stars. Google explicitly prohibits this practice (known as review gating) and can strip dozens of reviews or suspend your Business Profile.',
        ],
      },
      {
        heading: 'The Compliant Model That Actually Works',
        paragraphs: [
          'Every guest should always have a clear, unobstructed link to leave a public Google review. The difference lies in giving unhappy guests an immediate private channel to reach the owner before they leave the table.',
          'When a diner taps 1 to 3 stars on a Noventix feedback card, they still see the Google review link, and a private WhatsApp-ready note box opens right above it: "Tell the manager what went wrong so we can fix it now." Most guests simply want to be heard.',
        ],
      },
      {
        heading: 'Timing Matters More Than Discounts',
        paragraphs: [
          'Never offer free desserts for 5-star reviews—that violates Google policy too. Instead, place the review prompt right on the table QR standee or bill folder while the meal is fresh in their mind. Two taps from table QR to Google takes under 15 seconds.',
        ],
      },
    ],
  },
  {
    slug: 'how-to-reply-to-1-star-google-review',
    category: 'Google Reviews',
    title: 'How to Reply to a 1-Star Google Review Calmly (With 3 Copy-Paste Templates)',
    excerpt:
      'Future diners read your replies to bad reviews more closely than your 5-star praise. Use these short, grounded templates.',
    readTime: '3 min read',
    publishedDate: 'November 2026',
    image: IMAGES.caseBistro,
    imageAlt: 'Restaurant dining room during busy evening service',
    sections: [
      {
        heading: 'Remember Who You Are Writing For',
        paragraphs: [
          'When an unfair 1-star review lands, it is tempting to argue. Keep in mind you are not trying to win an argument with that one diner—you are showing the next 500 people searching your restaurant how you handle problems.',
        ],
      },
      {
        heading: 'Template 1: Slow Service During Rush Hour',
        paragraphs: [
          '"Thank you for flagging this, [Name]. Friday evening between 8 and 9:30 PM was busier than usual and your starter took longer than it should have. We have adjusted our pass staffing for weekends and would appreciate another chance to serve you well."',
        ],
      },
      {
        heading: 'Template 2: Food Temperature or Taste Issue',
        paragraphs: [
          '"Hi [Name], we are sorry the biryani did not reach your table hot. That falls short of our kitchen standard. Please message us on WhatsApp at [number] with your visit date so our manager can look into this directly."',
        ],
      },
    ],
  },
  {
    slug: 'qr-menu-vs-printed-menu-cost-india',
    category: 'QR Menus',
    title: 'QR Menu vs Printed Menu: Real Annual Costs for a 15-Table Cafe in India',
    excerpt:
      'A realistic rupee-by-rupee breakdown of printing menus every quarter versus running a fast mobile QR menu.',
    readTime: '5 min read',
    publishedDate: 'October 2026',
    image: IMAGES.heroQr,
    imageAlt: 'Acrylic QR table standee beside masala chai and toast on wooden cafe table',
    sections: [
      {
        heading: 'The Hidden Cost of Paper Menus',
        paragraphs: [
          'For a 15-table cafe, printing 25 laminated booklets costs roughly ₹4,500 to ₹6,500 per print run. Whenever dairy prices rise, a seasonal drink launches, or two items go out of stock, owners either stick ugly white correction tape over prices or reprint the entire batch.',
        ],
      },
      {
        heading: 'What Guests Actually Dislike About Bad QR Menus',
        paragraphs: [
          'Diners do not hate QR menus—they hate pinch-zooming a slow 14 MB PDF on weak indoor 4G. A proper mobile menu loads in under a second, shows clear veg/non-veg icons, lets guests filter by Beverages or Snacks, and works smoothly on ₹8,000 Android phones.',
        ],
      },
      {
        heading: 'Keep 3 Printed Copies for Older Guests',
        paragraphs: [
          'We always advise pilot partners to keep 3 clean printed menus behind the counter for senior citizens or anyone whose phone battery died. Combining QR for 90% of tables with 3 backup booklets gives you the best of both worlds.',
        ],
      },
    ],
  },
];

export const HOME_FAQS = [
  {
    q: 'Do my customers need to download an app to scan the QR menu?',
    a: 'No. Any phone camera or Google Lens opens your menu directly in the mobile browser in under 2 seconds—no app download, no login, and no pinch-zooming PDFs.',
  },
  {
    q: 'What if some older guests prefer a paper menu or verbal ordering?',
    a: 'Your staff can always take verbal orders as usual and keep 2–3 printed menus at the counter. The QR menu handles 85–90% of tables who prefer browsing photos and ordering faster on their phones.',
  },
  {
    q: 'How does the Google review flow stay compliant with Google rules?',
    a: 'We never block or hide the Google review link from anyone. Every diner is invited to leave a public Google review, while 1–3 star taps also open a private feedback box that sends an instant alert to your WhatsApp so you can resolve issues on the spot.',
  },
  {
    q: 'How long does setup take and do you train our staff?',
    a: 'Send us your existing menu PDF or photos on WhatsApp. We digitize your menu, design your table QR artwork, and run a 25-minute training call with your counter staff within 48 hours.',
  },
  {
    q: 'Can we start with the QR Menu first and add digital marketing later?',
    a: 'Yes. Many restaurants start with the 30-day QR Menu pilot to fix table ordering and reviews, then add Google Business Profile care or local Instagram reels once they see steady traction.',
  },
  {
    q: 'How do payments and GST work?',
    a: 'All plans are billed in INR via GST invoice or UPI payment link. Prices listed exclude 18% GST. There are no hidden per-order commissions.',
  },
];

export interface DemoDish {
  id: string;
  name: string;
  category: 'Chai & Coffee' | 'Small Plates' | 'Mains' | 'Desserts';
  price: number;
  isVeg: boolean;
  bestseller?: boolean;
  description: string;
}

export const DEMO_RESTAURANT = {
  name: 'Chai & Spice Bistro',
  location: 'C-Scheme, Jaipur',
  tagline: 'All-day Indian cafe & sourdough kitchen',
  slug: 'chai-and-spice-bistro',
  googleReviewSampleUrl: 'https://g.page/r/demo-chai-spice-review',
  dishes: [
    {
      id: 'm1',
      name: 'Adrak Elaichi Masala Chai',
      category: 'Chai & Coffee',
      price: 90,
      isVeg: true,
      bestseller: true,
      description: 'Slow-brewed Assam CTC with crushed ginger and green cardamom.',
    },
    {
      id: 'm2',
      name: 'Filter Kaapi Cold Brew',
      category: 'Chai & Coffee',
      price: 160,
      isVeg: true,
      bestseller: true,
      description: '18-hour Chikmagalur estate roast over ice with jaggery cream.',
    },
    {
      id: 'm3',
      name: 'Kokum Jeera Cooler',
      category: 'Chai & Coffee',
      price: 130,
      isVeg: true,
      description: 'Tangy Konkan kokum reduction topped with roasted cumin fizz.',
    },
    {
      id: 'm4',
      name: 'Bun Maska & House Berry Jam',
      category: 'Small Plates',
      price: 110,
      isVeg: true,
      description: 'Warm toasted sweet milk bun slathered with cultured butter.',
    },
    {
      id: 'm5',
      name: 'Paneer Tikka Sourdough Toastie',
      category: 'Small Plates',
      price: 240,
      isVeg: true,
      bestseller: true,
      description: 'Charred malai paneer, mint chutney, and aged cheddar on sourdough.',
    },
    {
      id: 'm6',
      name: 'Crispy Bhajiya Slider Trio',
      category: 'Small Plates',
      price: 210,
      isVeg: true,
      description: 'Mini brioche sliders with onion pakoda, dry garlic chutney, and slaw.',
    },
    {
      id: 'm7',
      name: 'Ghee Roast Chicken Bowl',
      category: 'Mains',
      price: 340,
      isVeg: false,
      bestseller: true,
      description: 'Kundapur-spiced roasted chicken served with flaky Malabar parotta.',
    },
    {
      id: 'm8',
      name: 'Smoked Dal Makhani & Garlic Naan',
      category: 'Mains',
      price: 295,
      isVeg: true,
      description: '12-hour simmered black urad dal finished with white butter.',
    },
    {
      id: 'm9',
      name: 'Warm Gulab Jamun Cheesecake',
      category: 'Desserts',
      price: 220,
      isVeg: true,
      description: 'Cardamom baked cheesecake topped with syrup-soaked khoya jamun.',
    },
  ] as DemoDish[],
};
