export type RoutePath =
  | '/'
  | '/qr-menu'
  | '/demo'
  | '/pricing'
  | '/services'
  | '/case-studies'
  | '/blog'
  | `/blog/${string}`
  | '/about'
  | '/contact'
  | '/privacy'
  | '/terms'
  | '/refund-policy';

export const BRAND = {
  name: 'Noventix',
  domain: 'noventix.netlify.app',
  appUrl: 'app.noventix.in',
  menuUrl: 'menu.noventix.in',
  email: 'official.noventix@gmail.com',
  whatsappNumber: '9625607864',
  whatsappDisplay: '+91 96256 07864',
  city: 'Jaipur',
  serviceArea: 'Jaipur',
  founderName: 'Neeraj',
  founderRole: 'Founder and software developer',
};

export const IMAGES = {
  logo: '/src/assets/images/logo.png',
  heroQr: '/src/assets/images/hero_restaurant_qr_1796578181892.jpg',
  studioWorkspace: '/src/assets/images/agency_studio_workspace_1796578181422.jpg',
  founderPortrait: '/src/assets/images/founder_portrait_studio_1796578182528.jpg',
  caseBistro: '/src/assets/images/case_study_bistro_1796578182590.jpg',
  caseRoastery: '/src/assets/images/case_study_roastery_1796578182426.jpg',
  blogReviews: '/src/assets/images/blog_restaurant_reviews_1796578182966.jpg',
  socialMedia: '/src/assets/images/social-media.png',
  googleRatings: '/src/assets/images/google-ratings.png',
  webDevelopment: '/src/assets/images/web-development.png',
  appDevelopment: '/src/assets/images/app-development.png',
  automation: '/src/assets/images/automation.png',
  qrMenu: '/src/assets/images/qr-menu.png',
  caseStudyTemplate: '/src/assets/images/case-study-template.png',
};

export const ROUTE_META: Record<
  string,
  {title: string; description: string; whatsappMessage: string}
> = {
  '/': {
    title: 'Noventix — Web, app and automation services in Jaipur',
    description:
      'Noventix builds websites, apps, automation and digital marketing for local businesses in India. Based in Jaipur, we help you pick the right service first.',
    whatsappMessage:
      'Hi Noventix, I want to know about your web, app, automation and marketing services.',
  },
  '/qr-menu': {
    title: 'QR Menu System for Restaurants — Noventix',
    description:
      'QR menu, table ordering, Google review requests and WhatsApp order alerts for restaurants in India.',
    whatsappMessage:
      'Hi Noventix, I am interested in the 30-day pilot for the QR Menu and Google Review system for my restaurant.',
  },
  '/demo': {
    title: 'Live Demo — Noventix',
    description:
      'Try the Noventix QR menu demo: scan the QR, browse a sample menu, leave a rating and see the counter dashboard.',
    whatsappMessage:
      'Hi Noventix, I just tried the Chai & Spice Bistro live demo and want a setup like this for my outlet.',
  },
  '/pricing': {
    title: 'Pricing — Noventix QR Menu',
    description:
      'Starter, Pro and Growth plans for the Noventix QR menu system, with monthly prices, setup fees and a full feature comparison.',
    whatsappMessage:
      'Hi Noventix, I reviewed your INR pricing plans and would like a quote for my restaurant.',
  },
  '/services': {
    title: 'Services — Noventix Web, Apps and Automation',
    description:
      'Web development, application development, automation and digital marketing for local businesses in India.',
    whatsappMessage:
      'Hi Noventix, I want to discuss digital marketing services (GBP, ads, or social media) for my business.',
  },
  '/case-studies': {
    title: 'Case Studies — Noventix',
    description:
      'Case study templates for Noventix. Real results appear here only with written permission from the restaurant.',
    whatsappMessage:
      'Hi Noventix, I read your pilot case studies and want to explore similar results for my outlet.',
  },
  '/blog': {
    title: 'Blog — Noventix Guides',
    description:
      'Practical guides on digital marketing, QR menus, websites, applications and automation from Noventix.',
    whatsappMessage:
      'Hi Noventix, I read one of your blog guides and had a quick question for your team.',
  },
  '/about': {
    title: 'About — Noventix',
    description:
      'About Noventix: the QR menu system for restaurants and digital marketing for local businesses in India.',
    whatsappMessage:
      'Hi Noventix team, I read your story on the About page and would like to connect.',
  },
  '/contact': {
    title: 'Contact — Noventix',
    description:
      'Contact Noventix about the QR menu system or digital marketing. Send an enquiry or chat on WhatsApp.',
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

export interface HomeService {
  id: 'web' | 'app' | 'automation' | 'marketing';
  title: string;
  description: string;
  detail: string;
  included: string[];
  whatsappMessage: string;
}

export const HOME_SERVICES: HomeService[] = [
  {
    id: 'web',
    title: 'Web development',
    description:
      'Mobile-first websites that answer what you do, what you offer and how to contact you.',
    detail:
      'We plan the pages around the questions customers actually ask, then build a layout that works on a phone and keeps contact links within reach.',
    included: ['Page design and build', 'Contact and WhatsApp links', 'Basic SEO setup'],
    whatsappMessage: 'Hi Noventix, I want to know about website development.',
  },
  {
    id: 'app',
    title: 'Application development',
    description:
      'Applications built around how your business works, not a template you have to adapt to.',
    detail:
      'We agree the first version together: who will use it, what it must do and what can wait. Then we build, test and hand it over with clear instructions.',
    included: ['Scope and planning', 'Build and testing', 'Launch and handover'],
    whatsappMessage: 'Hi Noventix, I want to know about application development.',
  },
  {
    id: 'automation',
    title: 'Automation',
    description:
      'Set up the repetitive steps that slow your team down, so they can spend time with customers.',
    detail:
      'We start with the tasks your team repeats every day, connect the tools you already use and leave a person in charge of anything sensitive.',
    included: ['Process review', 'Workflow setup', 'Handover and support'],
    whatsappMessage: 'Hi Noventix, I want to know about automation for my business.',
  },
  {
    id: 'marketing',
    title: 'Digital marketing',
    description:
      'Google Business Profile, social media, ads and local search for businesses that want more enquiries.',
    detail:
      'You do not need every channel at once. We start with the gap that matters most, then add the next channel when the first one is working.',
    included: ['Google Business Profile', 'Social media and ads', 'Monthly reporting'],
    whatsappMessage: 'Hi Noventix, I want to know about your digital marketing services.',
  },
];

export interface ServiceItem {
  number: string;
  title: string;
  audience: string;
  description: string;
  included: string[];
  outcome: string;
  image: string;
  imageAlt: string;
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
    image: IMAGES.googleRatings,
    imageAlt: 'Graphic with five gold stars representing Google reviews',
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
    image: IMAGES.socialMedia,
    imageAlt: 'Graphic of three social media post cards',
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
    image: IMAGES.socialMedia,
    imageAlt: 'Graphic of social media post cards representing paid social campaigns',
  },
  {
    number: '04',
    title: 'Fast Websites & Landing Pages',
    audience: 'For SMBs upgrading from slow template sites or Linktrees',
    description:
      'Mobile-first websites wired directly to WhatsApp and call booking.',
    included: [
      'Clean mobile-first design with clear pricing & services',
      'Lead forms connected to email and spreadsheet/database',
      'Technical SEO setup (titles, schema, sitemap, Search Console)',
      'Analytics tracking for button clicks and form leads',
    ],
    outcome: 'A clear front door that answers what you do and how to contact you.',
    image: IMAGES.webDevelopment,
    imageAlt: 'Graphic of a browser window representing website development',
  },
  {
    number: '05',
    title: 'Web Development',
    audience: 'For local businesses that need a clear, fast website',
    description:
      'We design and build mobile-first websites with clear service pages and working contact links.',
    included: [
      'Page design and build',
      'Mobile-first layout and clear copy',
      'Contact and WhatsApp links',
      'Basic SEO setup',
    ],
    outcome: 'A website that answers what you do and how to reach you.',
    image: IMAGES.webDevelopment,
    imageAlt: 'Graphic of a browser window representing website development',
  },
  {
    number: '06',
    title: 'Application Development',
    audience: 'For businesses that need a tool built around their own workflow',
    description:
      'We scope, build and test applications that fit how your team actually works.',
    included: ['Scope and planning', 'Build and testing', 'Launch and handover'],
    outcome: 'One place for the work your team does every day.',
    image: IMAGES.appDevelopment,
    imageAlt: 'Graphic of a phone with an app grid representing application development',
  },
  {
    number: '07',
    title: 'Automation',
    audience: 'For teams repeating the same manual steps every day',
    description:
      'We review your process and set up automations for the repetitive parts of it.',
    included: ['Process review', 'Workflow setup', 'Handover and support'],
    outcome: 'Fewer manual steps between an enquiry and a reply.',
    image: IMAGES.automation,
    imageAlt: 'Graphic of connected boxes representing an automated workflow',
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
    slug: 'case-study-template',
    tag: 'Template — not a real client',
    city: 'Jaipur',
    engagement: 'TODO',
    client: 'Restaurant case study',
    headlineMetric: 'TODO: real result',
    image: IMAGES.caseStudyTemplate,
    imageAlt: 'Graphic showing the five parts of a case study template',
    problem: 'TODO: what was going wrong before the QR menu and marketing work.',
    solution: 'TODO: the menu, table QR codes, alerts and any marketing work that was set up.',
    outcomes: [
      'TODO: a real result with the measurement period.',
      'TODO: a second result with written evidence.',
    ],
    quote: 'TODO: a short quote approved in writing by the restaurant owner.',
    quoteAuthor: 'TODO: name and role',
  },
];

export interface BlogPost {
  slug: string;
  category:
    | 'Google Reviews'
    | 'QR Menus'
    | 'Local Marketing'
    | 'Digital Marketing'
    | 'Web Development'
    | 'App Development'
    | 'Automation';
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
    title: 'How Indian Restaurants Can Get More Google Reviews Without Breaking Policy',
    excerpt:
      'Why review gating is against Google policy, and the simple table-side feedback flow that invites every guest to review.',
    readTime: '4 min read',
    publishedDate: 'November 2026',
    image: IMAGES.googleRatings,
    imageAlt: 'Graphic with five gold stars and the words Google reviews',
    sections: [
      {
        heading: 'Why "Only Send Happy Guests to Google" Backfires',
        paragraphs: [
          'Many restaurants ask software tools to hide the Google Review button from anyone who taps 1, 2, or 3 stars. Review gating is against Google policy, so every guest should see the review button.',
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
          'Instead, place the review prompt on the table QR standee or bill folder while the meal is fresh in the guest\'s mind. One scan is enough to reach the review link.',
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
    image: IMAGES.googleRatings,
    imageAlt: 'Graphic with five gold stars representing Google reviews',
    sections: [
      {
        heading: 'Remember Who You Are Writing For',
        paragraphs: [
          'When an unfair 1-star review lands, it is tempting to argue. Remember you are not trying to win an argument with one diner—you are showing future guests how you handle problems.',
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
    title: 'QR Menu vs Printed Menu: What Changes for a Cafe',
    excerpt:
      'A plain look at printed menus, digital updates and keeping paper for guests who prefer it.',
    readTime: '5 min read',
    publishedDate: 'October 2026',
    image: IMAGES.qrMenu,
    imageAlt: 'Graphic showing a QR code on a phone screen',
    sections: [
      {
        heading: 'The Hidden Cost of Paper Menus',
        paragraphs: [
          'A print run costs money at every price change, and laminated menus wear out with daily use. A digital menu can be updated without reprinting.',
        ],
      },
      {
        heading: 'What Guests Actually Dislike About Bad QR Menus',
        paragraphs: [
          'Diners do not dislike QR menus; they dislike slow menus that are hard to read on a phone. A mobile menu should show clear veg/non-veg marks and simple categories, and it should open in the browser without an app.',
        ],
      },
      {
        heading: 'Keep 3 Printed Copies for Older Guests',
        paragraphs: [
          'The QR menu can sit alongside your printed menu while guests get used to it. You do not have to remove paper on day one.',
        ],
      },
    ],
  },
  {
    slug: 'what-is-digital-marketing',
    category: 'Digital Marketing',
    title: 'What is digital marketing, really?',
    excerpt:
      'A plain-language guide to search, social, ads and the website that turns attention into enquiries.',
    readTime: '3 min read',
    publishedDate: 'December 2026',
    image: IMAGES.studioWorkspace,
    imageAlt: 'Noventix team reviewing local search and ad campaign work',
    sections: [
      {
        heading: 'It is about being found and chosen',
        paragraphs: [
          'Digital marketing covers the ways a business gets in front of people online and gives them a reason to get in touch. For a local business that usually means search, maps, social, ads and a website that works on a phone.',
        ],
      },
      {
        heading: 'The channels that matter most',
        paragraphs: [
          'Google Business Profile and local search catch people nearby. Social media keeps you visible between visits. Ads can bring enquiries sooner. A clear website turns that attention into a call or WhatsApp message.',
        ],
      },
      {
        heading: 'Start with one thing',
        paragraphs: [
          'You do not need every channel at once. Pick the one that fixes the biggest gap first, then add the next when it is working.',
        ],
      },
    ],
  },
  {
    slug: 'what-is-a-qr-menu',
    category: 'QR Menus',
    title: 'What is a QR menu?',
    excerpt:
      'How a table QR opens a menu in the phone browser, and where it fits alongside printed menus.',
    readTime: '3 min read',
    publishedDate: 'December 2026',
    image: IMAGES.heroQr,
    imageAlt: 'Tabletop QR menu standee on a cafe table',
    sections: [
      {
        heading: 'A menu that opens in the browser',
        paragraphs: [
          'A QR menu is a digital menu reached by scanning a code on the table. It opens in the phone browser, so guests do not need to download an app or create an account.',
        ],
      },
      {
        heading: 'More than a menu',
        paragraphs: [
          'On plans that include ordering, guests can send orders to the counter dashboard. Every guest can also be invited to leave a Google review, with low ratings routed privately to the manager.',
        ],
      },
      {
        heading: 'You can keep the printed menu',
        paragraphs: [
          'The QR menu can sit alongside your printed menu while guests get used to it. You do not have to remove paper on day one.',
        ],
      },
    ],
  },
  {
    slug: 'website-development-guide',
    category: 'Web Development',
    title: 'Website development: what to expect',
    excerpt:
      'A short guide to planning, building and launching a website for a local business.',
    readTime: '4 min read',
    publishedDate: 'December 2026',
    image: IMAGES.webDevelopment,
    imageAlt: 'Graphic of a browser window representing website development',
    sections: [
      {
        heading: 'Start with the job the site must do',
        paragraphs: [
          'Before choosing colours or layouts, decide what a visitor should do: call, message on WhatsApp, book or read your services. Every page should make that step obvious.',
        ],
      },
      {
        heading: 'Design for the phone first',
        paragraphs: [
          'Most local searches happen on a phone. A clear mobile layout, readable text and quick-loading pages matter more than decorative effects.',
        ],
      },
      {
        heading: 'Launch is not the end',
        paragraphs: [
          'Keep service details, prices and contact links up to date. A small, accurate website beats a large one that says the wrong thing.',
        ],
      },
    ],
  },
  {
    slug: 'application-development-guide',
    category: 'App Development',
    title: 'Application development: where to start',
    excerpt:
      'How to decide whether a custom application is worth building for your team.',
    readTime: '4 min read',
    publishedDate: 'December 2026',
    image: IMAGES.appDevelopment,
    imageAlt: 'Graphic of a phone with an app grid representing application development',
    sections: [
      {
        heading: 'Name the repeated task',
        paragraphs: [
          'A custom application earns its place when the same task happens every day and no off-the-shelf tool fits. Write the task down in one sentence before talking about features.',
        ],
      },
      {
        heading: 'Scope the smallest useful version',
        paragraphs: [
          'Agree on the first version together: who uses it, what it must do and what can wait. A small version that gets used teaches you more than a large one that does not.',
        ],
      },
      {
        heading: 'Build, test, hand over',
        paragraphs: [
          'We plan the work, build and test it, then hand it over with clear instructions. Your team should know how to use it before launch day.',
        ],
      },
    ],
  },
  {
    slug: 'automation-for-small-teams',
    category: 'Automation',
    title: 'Automation for small teams',
    excerpt:
      'Find the repetitive steps in your day and let software handle them.',
    readTime: '3 min read',
    publishedDate: 'December 2026',
    image: IMAGES.automation,
    imageAlt: 'Graphic of connected boxes representing an automated workflow',
    sections: [
      {
        heading: 'Look for the same step every day',
        paragraphs: [
          'Automation works best on tasks that repeat: copying details between tools, sending the same reply, or chasing a status update. Start by listing those steps.',
        ],
      },
      {
        heading: 'Connect the tools you already use',
        paragraphs: [
          'You often do not need a new system. A workflow can join the tools your team already opens every morning and remove the copy-paste between them.',
        ],
      },
      {
        heading: 'Keep a human in the loop',
        paragraphs: [
          'Automate the routine part, not the judgement. A person should still review anything sensitive before it is sent or published.',
        ],
      },
    ],
  },
];

for (const post of BLOG_POSTS) {
  ROUTE_META[`/blog/${post.slug}`] = {
    title: `${post.title} — Noventix`,
    description: post.excerpt,
    whatsappMessage: `Hi Noventix, I read your guide "${post.title}" and have a question.`,
  };
}

export const HOME_BLOG_SLUGS = [
  'what-is-digital-marketing',
  'what-is-a-qr-menu',
  'website-development-guide',
];

export const HOME_FAQS = [
  {
    q: 'What services does Noventix offer?',
    a: 'Web development, application development, automation, and digital marketing such as Google Business Profile, social media, ads and local search.',
  },
  {
    q: 'Do you work with businesses outside Jaipur?',
    a: 'Noventix is based in Jaipur and works with local businesses across India.',
  },
  {
    q: 'Can you build a website or application for my business?',
    a: 'Yes. We build mobile-first websites and applications around what your business needs.',
  },
  {
    q: 'How does automation help a small team?',
    a: 'It takes over repetitive steps so your team can spend more time with customers.',
  },
  {
    q: 'Is the QR menu system still available?',
    a: 'Yes. The QR menu system is available separately for restaurants, cafes and cloud kitchens.',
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
