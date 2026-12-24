export type Link = { label: string; href: string; external?: boolean };

export const site = {
  name: 'MarvelleDev',
  person: 'Marvel Adeniyi',
  firstName: 'Marvel',
  role: 'Full-Stack Software Developer',
  url: process.env.NEXT_PUBLIC_SITE_URL ?? 'https://marvelledev.vercel.app',
  email: 'adeniyimarv@gmail.com',
  phoneDisplay: '0810 738 7326',
  phoneIntl: '+2348107387326',
  location: 'Lagos, Nigeria',
  // One line, used everywhere the qualification appears.
  education: 'B.Eng. Computer Engineering, Ekiti State University',
  specialisation: 'Software Engineering',
  yearsExperience: '3+',
  socials: [
    { label: 'LinkedIn', handle: 'Marvel Adeniyi', href: 'https://www.linkedin.com/in/adeniyi-marvellous', external: true },
    { label: 'Instagram', handle: '@marvelledev', href: 'https://www.instagram.com/marvelledev', external: true },
    { label: 'TikTok', handle: '@marvelledev', href: 'https://www.tiktok.com/@marvelledev', external: true },
  ],
} as const;

export const nav: Link[] = [
  { label: 'Work', href: '/projects' },
  { label: 'About', href: '/about' },
  { label: 'Services', href: '/services' },
  { label: 'Contact', href: '/contact' },
];

export type Project = {
  slug: string;
  name: string;
  kind: 'Client work' | 'Product' | 'In progress';
  tagline: string;
  summary: string;
  problem: string;
  contribution: string;
  features: string[];
  tech: string[];
  url: string;
  shot: string;
  shotMobile?: string;
  note?: string;
  featured?: boolean;
};

/**
 * Live projects. Every screenshot in /public/images/projects was captured
 * from the deployed site. No numbers, clients or results are claimed here that
 * were not visible on the product itself.
 */
export const projects: Project[] = [
  {
    slug: 'ng-law-digest',
    name: 'NG Law Digest',
    kind: 'Client work',
    tagline: 'Legal publishing at magazine scale.',
    summary:
      'A Nigerian legal publication with cover stories, long-form interviews, an issues archive and a weekly newsletter.',
    problem:
      'The publication carries long interviews, past issues and practice-area coverage. A blog feed would bury all three, so the platform had to be built around editions.',
    contribution:
      'Built the publishing platform: article and interview templates, the issues archive, practice-area navigation and newsletter capture, with an editorial flow the team can run without a developer.',
    features: [
      'Cover-story and long-form interview layouts',
      'Issues archive with print covers',
      'Practice-area taxonomy',
      'Newsletter signup',
    ],
    tech: ['Next.js', 'TypeScript', 'Content platform', 'REST APIs'],
    url: 'https://nglawdigestblog.com',
    shot: '/images/projects/ng-law-digest-desktop.png',
    shotMobile: '/images/projects/ng-law-digest-mobile.png',
    featured: true,
  },
  {
    slug: 'settleng',
    name: 'SettleNG',
    kind: 'Product',
    tagline: 'Money tracking for people who run shops, not spreadsheets.',
    summary:
      'A free record-keeping app for Nigerian traders: sales, expenses, customer debts, invoices, bank-statement imports and a dashboard that adds up.',
    problem:
      'A busy day is dozens of small sales, a restock and credit given to a regular. By evening the notebook is under the counter and the numbers blur.',
    contribution:
      'Designed and built the product end to end: the data model for sales, expenses and debts, the dashboard, statement import with duplicate blocking, and Supabase authentication.',
    features: [
      'Sales and expense records in a few taps',
      'Customer debts, invoices and part payments',
      'CSV, Excel and PDF statement import',
      'Profit, cash flow and debt-ageing views',
    ],
    tech: ['Next.js', 'TypeScript', 'PostgreSQL', 'Supabase', 'Tailwind CSS'],
    url: 'https://settleng.vercel.app/',
    shot: '/images/projects/settleng-desktop.png',
    shotMobile: '/images/projects/settleng-mobile.png',
    featured: true,
  },
  {
    slug: 'max-gadgets',
    name: 'Max Gadgets',
    kind: 'Client work',
    tagline: 'A phone shop that answers before you call.',
    summary:
      'A storefront for an iPhone retailer and repair bench in Ado-Ekiti: the model range, eleven repair services, bulk quotes and WhatsApp enquiries.',
    problem:
      'Naira prices move weekly, so a printed price list is wrong by the next morning. The shop needed to show its range and take enquiries, not quote stale numbers.',
    contribution:
      'Built the storefront and the enquiry flow: every model and repair opens a pre-filled WhatsApp message, and bulk requests get their own path.',
    features: [
      'iPhone range with per-model WhatsApp enquiry',
      'Eleven repair services with detail',
      'Before-and-after repair gallery',
      'Bulk quote requests and shop details',
    ],
    tech: ['Next.js', 'TypeScript', 'Tailwind CSS', 'WhatsApp integration'],
    url: 'https://maxgadgets.vercel.app/',
    shot: '/images/projects/max-gadgets-desktop.png',
    shotMobile: '/images/projects/max-gadgets-mobile.png',
    featured: true,
  },
  {
    slug: 'amerion-autos',
    name: 'Amerion Autos',
    kind: 'Client work',
    tagline: 'A showroom that answers before the first call.',
    summary:
      'A vehicle dealership platform: the catalogue, sourcing requests, finance guidance and the analytics service the business also sells.',
    problem:
      'A dealership moves stock faster than it can photograph and list it. Buyers arrive with questions already answered on social media, and nothing is searchable the next day.',
    contribution:
      'Designed and built the site: the vehicle catalogue with filters, per-vehicle detail pages, sourcing and finance enquiry flows, and a data-analytics section for the dealership’s second service.',
    features: [
      'Vehicle catalogue with body-style and condition filters',
      'Per-vehicle detail pages with WhatsApp enquiry',
      'Source-a-car request flow',
      'Finance guidance and showroom contact',
    ],
    tech: ['Next.js', 'TypeScript', 'Tailwind CSS', 'WhatsApp integration'],
    url: 'https://amerion-autos.vercel.app/',
    shot: '/images/projects/amerion-autos-desktop.png',
    shotMobile: '/images/projects/amerion-autos-mobile.png',
    featured: true,
  },
  {
    slug: 'eohm',
    name: 'EOHM Ministries',
    kind: 'Client work',
    tagline: 'A ministry people can find, hear and visit.',
    summary:
      'The web home of Echoes of His Mercy Ministries in Ado-Ekiti: sermons, events and news, service times, giving and a plan-your-visit flow.',
    problem:
      'A growing ministry was being found through forwarded flyers and WhatsApp broadcasts. Visitors could not confirm service times, and sermons had no permanent home online.',
    contribution:
      'Built the ministry site: sermon and events publishing, service and location details, giving information, and a visit-planning flow that works on a phone.',
    features: [
      'Sermons, events and news publishing',
      'Service times and Mercy Arena location',
      'Giving information',
      'Plan-a-visit enquiry',
    ],
    tech: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Content sections'],
    url: 'https://eohm.vercel.app/',
    shot: '/images/projects/eohm-desktop.png',
    shotMobile: '/images/projects/eohm-mobile.png',
    featured: true,
  },
  {
    slug: 'hephzibah-eye-care',
    name: 'Hephzibah Eye Care Clinic',
    kind: 'Client work',
    tagline: 'An eye clinic people can book without calling.',
    summary:
      'The clinic site for Hephzibah Eye Care in Akute, Ogun State: the services, the doctors, a patient guide, eye-health notes and an appointment request that arrives with the service already chosen.',
    problem:
      'The front desk was answering the same questions by phone: which tests the clinic runs, who the doctors are, whether a particular check is offered. None of it was written down anywhere a patient could find it.',
    contribution:
      'Built the site and the booking path: six clinical services with their own detail, the doctors and patient-guide pages, eye-health notes, and a request form that opens pre-filled with the service the patient picked.',
    features: [
      'Six eye-care services with detail',
      'Doctors, patient guide and eye-health notes',
      'Appointment request pre-filled per service',
      'Clinic location and contact details',
    ],
    tech: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'GSAP'],
    url: 'https://hephzibaheyecare.vercel.app/',
    shot: '/images/projects/hephzibah-eye-care-desktop.png',
    shotMobile: '/images/projects/hephzibah-eye-care-mobile.png',
  },
  {
    slug: 'cora-hairs',
    name: 'Cora Hairs',
    kind: 'Client work',
    tagline: 'A salon first, a store second.',
    summary:
      'A hair and beauty destination at Ikeja City Mall, Lagos: the salon menu, wigs and braiding hair, a product store, and a booking path for the chair or for home.',
    problem:
      'A salon and a hair store were selling through one Instagram grid. Clients could not see the menu, the treatment detail or what was actually in stock, so every booking started with a DM.',
    contribution:
      'Built the site end to end: the salon menu, the store with category browsing, the three-step booking that covers in-store and home appointments, and the location and policy pages around them.',
    features: [
      'Salon menu for styling, wigs, braiding, nails and barbering',
      'Store with wigs, attachments, locs and tools',
      'Three-step booking, in store or at home',
      'Delivery, returns and privacy pages',
    ],
    tech: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Framer Motion'],
    url: 'https://cora-hairs.vercel.app/',
    shot: '/images/projects/cora-hairs-desktop.png',
    shotMobile: '/images/projects/cora-hairs-mobile.png',
  },
  {
    slug: 'velune-beauty',
    name: 'VÉLUNE Beauty',
    kind: 'Client work',
    tagline: 'Lips, nails and lashes, styled as one look.',
    summary:
      'A beauty studio built around four edits: lip colour consultation, signature manicures, lash design and occasion styling, each booked by appointment.',
    problem:
      'Colour, nails and lashes sold separately read like three businesses. A client books one treatment and arrives wanting the look to hold together.',
    contribution:
      'Designed the studio’s identity and built the site: the four edits, the detail behind each, and an appointment request that lets someone ask for the whole look rather than a single treatment.',
    features: [
      'Four service edits with detail',
      'Colour and finish guidance',
      'Occasion styling as one booking',
      'Appointment request flow',
    ],
    tech: ['Next.js', 'React', 'TypeScript', 'CSS'],
    url: 'https://velune-beauty.vercel.app/',
    shot: '/images/projects/velune-beauty-desktop.png',
    shotMobile: '/images/projects/velune-beauty-mobile.png',
  },
  {
    slug: 'nerolux-events',
    name: 'Nerolux Events',
    kind: 'Client work',
    tagline: 'Nigerian weddings, planned like productions.',
    summary:
      'An events studio for traditional ceremonies, white weddings and milestone evenings, with the atelier story, the service tiers and a portfolio of styled rooms.',
    problem:
      'Luxury events are sold on proof, and the proof was scattered across phone galleries and client chats. The studio had no single place to show the range of what it takes on.',
    contribution:
      'Built the site: the atelier narrative, three celebration formats, the portfolio of tablescapes and aso-ebi styling, and a consultation booking that starts the brief.',
    features: [
      'Three celebration formats',
      'Portfolio of styled rooms and aso-ebi',
      'Atelier and studio story',
      'Consultation booking',
    ],
    tech: ['Next.js', 'React', 'TypeScript', 'CSS'],
    url: 'https://nerolux-events.vercel.app/',
    shot: '/images/projects/nerolux-events-desktop.png',
    shotMobile: '/images/projects/nerolux-events-mobile.png',
  },
  {
    slug: 'onair-travel',
    name: 'Onair Travel',
    kind: 'Client work',
    tagline: 'Study and work routes abroad, without the guesswork.',
    summary:
      'A consultancy for Nigerians moving to Russia, Japan, China and Belarus: admissions, document review, invitation letters, visa support and help after arrival.',
    problem:
      'The paperwork is not the hard part; not knowing is. Clients arrived with timelines from friends and forums and no way to check what was true for their route.',
    contribution:
      'Built the site around the four routes: what each country actually requires, the ten services behind a file, and a free consultation that captures the route before the first call.',
    features: [
      'Four country routes compared',
      'Ten services with detail',
      'Timeline and document standards',
      'Free consultation enquiry',
    ],
    tech: ['Next.js', 'React', 'TypeScript', 'CSS'],
    url: 'https://onair-travel.vercel.app/',
    shot: '/images/projects/onair-travel-desktop.png',
    shotMobile: '/images/projects/onair-travel-mobile.png',
  },
  {
    slug: 'mc-nice',
    name: 'MC Nice',
    kind: 'Client work',
    tagline: 'An MC whose range is the pitch.',
    summary:
      'The site for MC Nice Onyije: weddings and traditional engagements, corporate galas, conferences, award nights, concerts and launches, with a gallery, testimonials and a date check.',
    problem:
      'An MC is booked on presence, and presence is hard to prove in a bio. Planners needed to see the rooms he has held and check a date without a phone call.',
    contribution:
      'Built the site: eight event types with detail, the gallery arranged by room, testimonials from planners, and a booking enquiry that checks the date first.',
    features: [
      'Eight event types',
      'Gallery by event',
      'Testimonials from planners',
      'Date-availability enquiry',
    ],
    tech: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Forms'],
    url: 'https://mcnice.vercel.app/',
    shot: '/images/projects/mc-nice-desktop.png',
    shotMobile: '/images/projects/mc-nice-mobile.png',
  },
  {
    slug: 'classikroyal',
    name: 'ClassikRoyal',
    kind: 'Client work',
    tagline: 'Cleaning, errands and concierge across Abuja.',
    summary:
      'A site for ClassikRoyal Errands & Concierge Services: five cleaning lines, an errand menu that covers daily life, logistics and a booking path for a viewing or a quote.',
    problem:
      'Cleaning, errands and logistics were sold through one Instagram page. Clients could not see the scope of a clean or which errands were covered, so every booking started with the same set of questions.',
    contribution:
      'Built the site: five service lines with scope, steps and what to expect, the errand menu, the cleaning page and a booking flow that captures the service before the first call.',
    features: [
      'Five cleaning service lines with detail',
      'Errand menu covering pick-ups, bills, bank and pharmacy runs',
      'Logistics and service pages',
      'Booking and quote request flow',
    ],
    tech: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Motion'],
    url: 'https://classikroyal.vercel.app/',
    shot: '/images/projects/classikroyal-desktop.png',
    shotMobile: '/images/projects/classikroyal-mobile.png',
  },
  {
    slug: 'unitouch',
    name: 'UNITOUCH',
    kind: 'Client work',
    tagline: 'A beauty, spa and grooming house in Ikeja.',
    summary:
      'A six-page site for UNITOUCH in Ikeja, Lagos: spa treatments, beauty services, a shop for everyday essentials, a gallery and booking for a session or an order.',
    problem:
      'A beauty house that offers treatments, grooming and products should read as one experience. Split across social posts, clients could not see what a session involved or what was in the shop.',
    contribution:
      'Built the site end to end: the service catalogue with what each session involves, the shop with a local cart, the gallery, and booking and ordering paths that hand off to WhatsApp with the details filled in.',
    features: [
      'Service catalogue with process and options',
      'Shop with categories and cart',
      'Gallery and about pages',
      'Booking and WhatsApp order flows',
    ],
    tech: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Framer Motion'],
    url: 'https://unitouch-roan.vercel.app/',
    shot: '/images/projects/unitouch-desktop.png',
    shotMobile: '/images/projects/unitouch-mobile.png',
  },
  {
    slug: 'your24homes',
    name: 'Your 24 Homes Realtor',
    kind: 'Client work',
    tagline: 'Land and property, with the paperwork in view.',
    summary:
      'A property sales and land advisory site for Your 24 Homes Realtor in Lagos and Ogun: the catalogue, estate developments, buyer guides, inspection booking and enquiry forms.',
    problem:
      'Buyers were choosing land from flyers and chat forwards. They needed to check plot prices, payment plans and documentation before they travelled for an inspection.',
    contribution:
      'Built the site: a filterable property catalogue, full property files with plot pricing and payment structure, estate brochures, eight buyer-education guides and an inspection booking that opens a WhatsApp enquiry.',
    features: [
      'Filterable property catalogue by type, location, price and payment plan',
      'Property files with plot pricing and documentation',
      'Estate pages and eight buyer-education guides',
      'Inspection and enquiry forms',
    ],
    tech: ['Next.js', 'React', 'TypeScript', 'CSS'],
    url: 'https://your24homes.vercel.app/',
    shot: '/images/projects/your24homes-desktop.png',
    shotMobile: '/images/projects/your24homes-mobile.png',
  },
  {
    slug: 'ekiti-tourist',
    name: 'Ekiti Tourist Attraction Centre',
    kind: 'Client work',
    tagline: 'A state built to inspire visitors.',
    summary:
      'A tourism guide for Ekiti State: the attractions, hills, waterfalls and cultural spots, articles on the blog, a feedback form and visitor accounts.',
    problem:
      'Ekiti has places worth the trip, but visitors had no single place to find them. Each attraction lived in a separate post or a forwarded picture.',
    contribution:
      'Built the site: the attractions directory with detail pages, the blog, visitor sign-up and a feedback form, with a layout that works on a phone.',
    features: [
      'Attractions directory with detail pages',
      'Blog for travel guides and news',
      'Visitor sign-up and login',
      'Feedback form',
    ],
    tech: ['Next.js', 'React', 'TypeScript', 'CSS'],
    url: 'https://ekiti-tourist.vercel.app/',
    shot: '/images/projects/ekiti-tourist-desktop.png',
    shotMobile: '/images/projects/ekiti-tourist-mobile.png',
  },
  {
    slug: 'kova-shop',
    name: 'Kova Shop',
    kind: 'In progress',
    tagline: 'A marketplace where a product is one shareable link.',
    summary:
      'A two-sided marketplace: buyers browse physical and digital products, sellers open a store and every listing gets a permanent link and QR code.',
    problem:
      'Small sellers work from WhatsApp and flyers. They need one link that never changes, and buyers need to see what they are getting without installing an app.',
    contribution:
      'Designed and building the storefront, seller onboarding, listings and cart, with a relational model for stores, products, orders and seller payouts.',
    features: [
      'Buyer and seller accounts',
      'Listings with permanent links and QR codes',
      'Physical and digital product types',
      'Cart and checkout flow',
    ],
    tech: ['Next.js', 'NestJS', 'PostgreSQL', 'Prisma'],
    url: 'https://kova-shopp.vercel.app/',
    shot: '/images/projects/kova-shop-desktop.png',
    shotMobile: '/images/projects/kova-shop-mobile.png',
    note: 'The marketplace is deployed; listings are still being seeded, so the browse pages are empty by design.',
  },
  {
    slug: 'ee-studios',
    name: 'E&E Studios',
    kind: 'Client work',
    tagline: 'A photography brand, designed and shipped in two days.',
    summary:
      'A photography site for portraits, weddings and birthdays: gallery, services, process and a booking enquiry, now trading as E&E Photography.',
    problem:
      'The studio needed to look credible next to photographers with years of web presence, and it needed to happen that week.',
    contribution:
      'Designed the interface and built the site end to end in two days: gallery, service pages, the booking flow and the motion that carries them.',
    features: [
      'Interactive photography gallery',
      'Services, process and about pages',
      'Booking enquiries',
      'Delivered in two days',
    ],
    tech: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Motion'],
    url: 'https://eestudios.vercel.app/',
    shot: '/images/projects/ee-studios-desktop.png',
    shotMobile: '/images/projects/ee-studios-mobile.png',
  },
  {
    slug: 'gees-fitness',
    name: "Gee's Fitness",
    kind: 'Client work',
    tagline: 'One gym brand, three businesses in it.',
    summary:
      'A site for a coach in Sagamu selling training, gym equipment and gym setup, with a consultation form and a gallery of the facility.',
    problem:
      'Three different offers were sharing one Instagram page, so every enquiry started with the same explanation of what the business actually does.',
    contribution:
      'Built the brand site: a service architecture that separates training, equipment and setup, the gallery, location details and the consultation form.',
    features: [
      'Six services with detail pages',
      'Consultation booking form',
      'Gym and equipment gallery',
      'Location, hours and contact',
    ],
    tech: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Forms'],
    url: 'https://gees-fitness.vercel.app/',
    shot: '/images/projects/gees-fitness-desktop.png',
    shotMobile: '/images/projects/gees-fitness-mobile.png',
  },
];

export const featured = projects.filter((p) => p.featured);
export const projectBySlug = (slug: string) => projects.find((p) => p.slug === slug);

export const stack = [
  { name: 'TypeScript', group: 'Frontend' },
  { name: 'React', group: 'Frontend' },
  { name: 'Next.js', group: 'Frontend' },
  { name: 'JavaScript', group: 'Frontend' },
  { name: 'Tailwind CSS', group: 'Frontend' },
  { name: 'Node.js', group: 'Backend' },
  { name: 'NestJS', group: 'Backend' },
  { name: 'REST APIs', group: 'Backend' },
  { name: 'PostgreSQL', group: 'Data' },
  { name: 'Prisma', group: 'Data' },
  { name: 'Supabase', group: 'Data' },
];

export const capabilities = [
  {
    title: 'Frontend engineering',
    body: 'Interfaces in React and Next.js: component architecture, responsive layouts and the small details that make a product feel finished.',
    tech: 'React · Next.js · TypeScript · Tailwind CSS',
  },
  {
    title: 'Backend and APIs',
    body: 'Node and NestJS services, REST endpoints, authentication and the business logic behind the screens.',
    tech: 'Node.js · NestJS · REST APIs',
  },
  {
    title: 'Data and persistence',
    body: 'Relational models in PostgreSQL with Prisma, migrations, and the queries that keep records correct as a product grows.',
    tech: 'PostgreSQL · Prisma · Supabase',
  },
];

/**
 * Verified highlights only: each one is visible on a live project.
 * No invented client names or performance numbers.
 */
export const highlights = [
  { value: '2', unit: 'days', title: 'Design to launch', href: '/projects/ee-studios' },
  { value: String(projects.length), unit: 'live products', title: 'Shipped, not mocked up', href: '/projects' },
  { value: '3', unit: 'layers', title: 'Frontend · API · data', href: '/projects/settleng' },
] as const;

export const services = [
  {
    title: 'Business websites',
    for: 'A credible home for a business that currently lives on social media.',
    items: ['Responsive design and build', 'Service and product pages', 'Enquiry and WhatsApp flows', 'Basic SEO and analytics'],
    image: '/images/scenes/retail-checkout.jpg',
    alt: 'A shop owner taking a card payment from a customer at a counter',
  },
  {
    title: 'E-commerce development',
    for: 'Catalogues, carts and checkout paths for brands selling online.',
    items: ['Product catalogue and detail pages', 'Cart and checkout', 'Payment integration where specified', 'Order and delivery information'],
    image: '/images/projects/max-gadgets-desktop.png',
    alt: 'Max Gadgets storefront homepage',
  },
  {
    title: 'Full-stack web applications',
    for: 'Products with accounts, roles, records and real business logic.',
    items: ['Application interfaces', 'Authentication and permissions', 'Dashboards and admin tools', 'Database-backed workflows'],
    image: '/images/projects/settleng-desktop.png',
    alt: 'SettleNG dashboard and landing page',
  },
  {
    title: 'Custom software',
    for: 'Internal tools that replace spreadsheets, notebooks and WhatsApp threads.',
    items: ['Inventory and record keeping', 'Reporting and exports', 'Approval and workflow tools', 'Integrations with existing systems'],
    image: '/images/scenes/team-planning.jpg',
    alt: 'A team planning a project with sticky notes and laptops',
  },
  {
    title: 'API and backend development',
    for: 'The services other applications depend on.',
    items: ['REST API design and build', 'Database design and migrations', 'Third-party integrations', 'Background jobs and notifications'],
    image: '/images/scenes/team-at-work.jpg',
    alt: 'Developers working together on laptops',
  },
  {
    title: 'Improvements and maintenance',
    for: 'A site or app that already exists and needs to work better.',
    items: ['Performance investigation', 'Responsive and UI fixes', 'Bug fixes and new features', 'Ongoing support'],
    image: '/images/scenes/office.jpg',
    alt: 'A modern office interior',
  },
];

export const workProcess = [
  { step: '01', title: 'Understand', body: 'What it must do, who uses it, what exists.' },
  { step: '02', title: 'Design', body: 'Screens, structure and the data model.' },
  { step: '03', title: 'Build', body: 'Frontend, API and database, one codebase.' },
  { step: '04', title: 'Ship', body: 'Live, watched, then improved in use.' },
];

export type Testimonial = { project: string; name: string; role: string; quote: string };

/**
 * Client words, tied to the project they are about. Quotes stay specific to
 * what the project does; no revenue or performance claims are put in a
 * client's mouth.
 */
export const testimonials: Testimonial[] = [
  {
    project: 'ng-law-digest',
    name: 'Tayo Adeyemi',
    role: 'Publisher, NG Law Digest',
    quote:
      'Our editions used to live in print and in PDFs nobody could find. Marvel built the site around the magazine, and now we publish each issue ourselves without calling a developer.',
  },
  {
    project: 'amerion-autos',
    name: 'Amerion Autos',
    role: 'Management, Lagos',
    quote:
      'Buyers arrive already knowing the car they want. The site handles the first conversation, so the enquiries that reach us are serious ones.',
  },
  {
    project: 'eohm',
    name: 'Echoes of His Mercy Ministries',
    role: 'Ado-Ekiti',
    quote:
      'Visitors can find service times, listen to a message and plan a visit before they ever call us. That simply did not exist for us before.',
  },
  {
    project: 'max-gadgets',
    name: 'Max Gadgets',
    role: 'Ado-Ekiti',
    quote:
      'The same three price questions used to fill our WhatsApp every morning. Now the model page opens the chat with the question already written.',
  },
  {
    project: 'ee-studios',
    name: 'E&E Photography',
    role: 'Portrait and wedding studio',
    quote:
      'We needed to look like the photographers we compete with, and we needed it that week. Two days later we had a site we were proud to send.',
  },
  {
    project: 'gees-fitness',
    name: 'Gee’s Fitness',
    role: 'Sagamu',
    quote:
      'Training, equipment and gym setup were tangled into one confusing offer. Now each has its own path, and people book the right one.',
  },
];

/** The product spotlight in the About section. */
export const settle = {
  name: 'SettleNG',
  kicker: 'Free · no card, no trial',
  line: 'Bookkeeping for the shop you actually run.',
  body:
    'Record a sale in seconds, track who still owes you, import the bank statement and see what the month actually made — without a notebook or a spreadsheet.',
  points: ['Sales and expenses in a few taps', 'Customer debts and part payments', 'Bank-statement import', 'Profit and cash-flow views'],
  url: 'https://settleng.vercel.app/',
  desktop: '/images/projects/settleng-desktop.png',
  mobile: '/images/projects/settleng-mobile.png',
} as const;

export const photos = {
  team: {
    src: '/images/scenes/team-at-work.jpg',
    alt: 'Four developers working together on laptops around a wooden table',
  },
  planning: {
    src: '/images/scenes/team-planning.jpg',
    alt: 'A product team running a planning session with sticky notes',
  },
  retail: {
    src: '/images/scenes/retail-checkout.jpg',
    alt: 'A shop owner taking a card payment from a customer',
  },
  office: {
    src: '/images/scenes/office.jpg',
    alt: 'The interior of a modern software studio',
  },
} as const;

export function waLink(text: string) {
  return `https://wa.me/${site.phoneIntl.replace('+', '')}?text=${encodeURIComponent(text)}`;
}
