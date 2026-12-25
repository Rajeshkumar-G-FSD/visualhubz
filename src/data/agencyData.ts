export type ServiceCategoryId =
  | 'graphic-design'
  | 'video-editing'
  | 'product-photography'
  | 'social-media'
  | 'website-design'
  | 'seo'
  | 'advertising'
  | 'content-email';

export type PortfolioFilterId =
  | 'all'
  | 'graphic-design'
  | 'social-media'
  | 'video-editing'
  | 'product-photography'
  | 'website-design'
  | 'advertising';

export interface ServiceItem {
  id: ServiceCategoryId;
  number: string;
  title: string;
  formOptionValue: string;
  description: string;
  image: string;
  imageAlt: string;
  accent: 'cyan' | 'gold';
  iconName:
    | 'palette'
    | 'film'
    | 'camera'
    | 'share2'
    | 'monitor'
    | 'search'
    | 'megaphone'
    | 'mail';
  deliverables: string[];
}

export interface PortfolioProject {
  id: string;
  category: Exclude<PortfolioFilterId, 'all'>;
  categoryLabel: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  accent: 'gold' | 'cyan';
  formServiceValue: string;
  impactMetric: string;
  deliverables: string[];
}

export interface PricingTier {
  id: string;
  tierLabel: string;
  price: string;
  subtitle: string;
  badge?: string;
  featured?: boolean;
  accent: 'cyan' | 'gold' | 'blue';
  ctaLabel: string;
  budgetOptionValue: string;
  features: string[];
}

export interface TestimonialItem {
  id: string;
  quote: string;
  name: string;
  role: string;
  avatar: string;
  avatarAlt: string;
  accent: 'blue' | 'gold';
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  defaultOpen?: boolean;
}

export const BRAND_IMAGES = {
  logo: '/images/visualhubz_logo.jpeg',
  logoMark: '/images/visualhubz_logo_mark.jpeg',
  heroDashboard:
    'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=900&q=75&auto=format&fit=crop',
  aboutWorkspace:
    'https://images.unsplash.com/photo-1552664730-d307ca884978?w=900&q=75&auto=format&fit=crop',
  contactWorkspace:
    'https://images.unsplash.com/photo-1556761175-b413da4baf72?w=900&q=75&auto=format&fit=crop',
};

export const HERO_COLLAGE = [
  'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=600&q=75&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=600&q=75&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=600&q=75&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=600&q=75&auto=format&fit=crop',
];

export const ABOUT_IMAGES = [
  'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=900&q=75&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1556761175-b413da4baf72?w=900&q=75&auto=format&fit=crop',
];

export const CONTACT_INFO = {
  phone: '+91 95789 02586',
  phoneHref: 'tel:+919578902586',
  // WhatsApp number in international format without '+' (used for wa.me links).
  whatsappNumber: '919578902586',
  email: 'vishualhubz@gmail.com',
  location: 'Pallipalayam - Erode',
  mapUrl: 'https://maps.app.goo.gl/UFrcsGWosvKk3KvY8',
  instagram: 'https://www.instagram.com/visual_hubz/',
  instagramHandle: '@visual_hubz',
};

export const ABOUT_SKILLS = [
  { id: 'growth', label: 'Brand & Marketing Growth', value: 92 },
  { id: 'creative', label: 'Creativity & Content Production', value: 88 },
  { id: 'performance', label: 'Performance Ads & ROI', value: 95 },
];

export const NAV_LINKS = [
  { href: '#home', label: 'Home' },
  { href: '#about', label: 'About Us' },
  { href: '#services', label: 'Services' },
  { href: '#portfolio', label: 'Portfolio' },
  { href: '#pricing', label: 'Pricing' },
  { href: '#contact', label: 'Contact' },
];

export const ABOUT_STATS = [
  { id: 'projects', target: 100, suffix: '+', label: 'Creative Projects', accent: 'cyan' as const },
  { id: 'clients', target: 50, suffix: '+', label: 'Happy Clients', accent: 'gold' as const },
  { id: 'services', target: 10, suffix: '+', label: 'Digital Services', accent: 'blue' as const },
  { id: 'satisfaction', target: 95, suffix: '%', label: 'Client Satisfaction', accent: 'gold' as const },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'graphic-design',
    number: '01',
    title: 'GRAPHIC DESIGN',
    formOptionValue: 'Graphic Design',
    description:
      'Creative designs that communicate your brand and make your business unforgettable.',
    image:
      'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=900&q=75&auto=format&fit=crop',
    imageAlt: 'Luxury brand identity, business cards, and packaging mockups',
    accent: 'cyan',
    iconName: 'palette',
    deliverables: [
      'Logo Design',
      'Brand Identity',
      'Corporate Identity',
      'Brand Guidelines',
      'Packaging Design',
      'Business Cards',
      'Brochure Design',
      'Social Creatives',
    ],
  },
  {
    id: 'video-editing',
    number: '02',
    title: 'VIDEO EDITING & REELS',
    formOptionValue: 'Video Editing',
    description:
      'We turn your raw footage into engaging visual stories that connect, inspire, and convert.',
    image:
      'https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?w=900&q=75&auto=format&fit=crop',
    imageAlt: 'Professional video editing workstation with color-graded timeline',
    accent: 'gold',
    iconName: 'film',
    deliverables: [
      'Social Media Reels',
      'Promo Videos',
      'YouTube Editing',
      'Corporate Videos',
      'Motion Graphics',
      'Animation',
      'Music Videos',
      'Short-Form',
    ],
  },
  {
    id: 'product-photography',
    number: '03',
    title: 'PRODUCT PHOTOSHOOTS',
    formOptionValue: 'Product Photoshoots',
    description:
      'High-quality product photography that showcases your products in the best light.',
    image:
      'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=900&q=75&auto=format&fit=crop',
    imageAlt: 'Commercial studio product photography setup with luxury lighting',
    accent: 'cyan',
    iconName: 'camera',
    deliverables: [
      'Product Shots',
      'E-commerce',
      'Lifestyle',
      'Jewellery',
      'Food Styling',
      'Interior Shoots',
    ],
  },
  {
    id: 'social-media',
    number: '04',
    title: 'SOCIAL MEDIA MARKETING',
    formOptionValue: 'Social Media Marketing',
    description:
      'Build a powerful social presence, engage the right audience, and drive measurable growth.',
    image:
      'https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?w=900&q=75&auto=format&fit=crop',
    imageAlt: 'Smartphone displaying social media engagement and campaign growth',
    accent: 'gold',
    iconName: 'share2',
    deliverables: [
      'Social Strategy',
      'Content Creation',
      'Instagram Growth',
      'Facebook Growth',
      'Paid Social Ads',
      'Community Mgmt',
      'Analytics',
      'Hashtag Research',
    ],
  },
  {
    id: 'website-design',
    number: '05',
    title: 'WEB DESIGN & DEV',
    formOptionValue: 'Website Design',
    description:
      'We build powerful, responsive websites that turn visitors into customers.',
    image:
      'https://images.unsplash.com/photo-1547658719-da2b51169166?w=900&q=75&auto=format&fit=crop',
    imageAlt: 'Laptop and tablet showing responsive website design',
    accent: 'cyan',
    iconName: 'monitor',
    deliverables: [
      'Business Sites',
      'E-commerce',
      'Landing Pages',
      'UI/UX Design',
      'WordPress Dev',
      'Responsive UI',
      'Maintenance',
      'Redesigns',
    ],
  },
  {
    id: 'seo',
    number: '06',
    title: 'SEO OPTIMIZATION',
    formOptionValue: 'SEO',
    description:
      'Improve search rankings, attract quality traffic, and grow your organic visibility.',
    image:
      'https://images.unsplash.com/photo-1432888498266-38ffec3eaf0a?w=900&q=75&auto=format&fit=crop',
    imageAlt: 'Search engine optimization ranking curves and analytics',
    accent: 'gold',
    iconName: 'search',
    deliverables: [
      'Technical SEO',
      'On-Page SEO',
      'Off-Page SEO',
      'Keyword Research',
      'Local SEO',
      'Website Audits',
      'Content Strategy',
    ],
  },
  {
    id: 'advertising',
    number: '07',
    title: 'GOOGLE & META ADS',
    formOptionValue: 'Google & Meta Ads',
    description:
      'Reach ideal customers with targeted advertising campaigns built to maximize ROI.',
    image: BRAND_IMAGES.heroDashboard,
    imageAlt: 'Google and Meta paid advertising campaign ROI dashboard',
    accent: 'cyan',
    iconName: 'megaphone',
    deliverables: [
      'Google Search',
      'Display Ads',
      'YouTube Ads',
      'Facebook Ads',
      'Instagram Ads',
      'Lead Gen',
      'Optimization',
      'Tracking',
    ],
  },
  {
    id: 'content-email',
    number: '08',
    title: 'CONTENT & EMAIL',
    formOptionValue: 'Content & Email',
    description:
      'Build meaningful customer relationships through strategic content and personalized marketing.',
    image:
      'https://images.unsplash.com/photo-1596526131083-e8c633c948d2?w=900&q=75&auto=format&fit=crop',
    imageAlt: 'Strategic content calendar and email automation campaigns',
    accent: 'gold',
    iconName: 'mail',
    deliverables: [
      'Content Strategy',
      'Website Copy',
      'Blog Writing',
      'Email Campaigns',
      'Newsletters',
      'Automation',
      'Lead Nurturing',
    ],
  },
];

export const ADVANTAGES = [
  {
    id: 'creative-excellence',
    title: 'CREATIVE EXCELLENCE',
    description:
      'Unique ideas and innovative designs that make your brand stand out in crowded markets.',
    accent: 'blue' as const,
    iconName: 'gem' as const,
  },
  {
    id: 'result-strategy',
    title: 'RESULT-DRIVEN STRATEGY',
    description:
      'Marketing strategies focused on measurable business growth, qualified leads, and ROI.',
    accent: 'gold' as const,
    iconName: 'line-chart' as const,
  },
  {
    id: 'professional-team',
    title: 'PROFESSIONAL TEAM',
    description:
      'Creative specialists, filmmakers, and growth marketers committed to delivering quality work.',
    accent: 'blue' as const,
    iconName: 'users' as const,
  },
  {
    id: 'customized-solutions',
    title: 'CUSTOMIZED SOLUTIONS',
    description:
      'Tailored digital solutions crafted specifically around your industry and business objectives.',
    accent: 'gold' as const,
    iconName: 'sliders' as const,
  },
  {
    id: 'on-time-delivery',
    title: 'ON-TIME DELIVERY',
    description:
      'Structured project management and timely execution so your campaigns launch right on schedule.',
    accent: 'blue' as const,
    iconName: 'clock' as const,
  },
  {
    id: 'continuous-support',
    title: 'CONTINUOUS SUPPORT',
    description:
      'Reliable assistance, proactive optimization, and long-term digital growth partnership.',
    accent: 'gold' as const,
    iconName: 'handshake' as const,
  },
];

export const PROCESS_STEPS = [
  {
    step: '01 – DISCOVER',
    description: 'Understand your business, audience, and goals.',
    accent: 'cyan' as const,
    iconName: 'compass' as const,
  },
  {
    step: '02 – STRATEGIZE',
    description: 'Build a customized creative and marketing strategy.',
    accent: 'gold' as const,
    iconName: 'drafting' as const,
  },
  {
    step: '03 – CREATE',
    description: 'Develop engaging content, designs, and digital assets.',
    accent: 'cyan' as const,
    iconName: 'brush' as const,
  },
  {
    step: '04 – IMPLEMENT',
    description: 'Launch campaigns and execute digital solutions.',
    accent: 'gold' as const,
    iconName: 'rocket' as const,
  },
  {
    step: '05 – OPTIMIZE',
    description: 'Analyze performance and improve results.',
    accent: 'cyan' as const,
    iconName: 'gauge' as const,
  },
  {
    step: '06 – GROW',
    description: 'Deliver measurable outcomes and continuous improvement.',
    accent: 'gold' as const,
    iconName: 'trending' as const,
  },
];

export const PORTFOLIO_FILTERS: { id: PortfolioFilterId; label: string }[] = [
  { id: 'all', label: 'All Projects' },
  { id: 'graphic-design', label: 'Graphic Design' },
  { id: 'social-media', label: 'Social Media' },
  { id: 'video-editing', label: 'Video Editing' },
  { id: 'product-photography', label: 'Product Photography' },
  { id: 'website-design', label: 'Website Design' },
  { id: 'advertising', label: 'Advertising Campaigns' },
];

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: 'aurelia-skincare',
    category: 'graphic-design',
    categoryLabel: 'GRAPHIC DESIGN',
    title: 'Aurelia Luxury Brand Identity & Packaging',
    description:
      'Complete visual identity, metallic gold foil packaging, and corporate brand guidelines for a luxury skincare house.',
    image:
      'https://images.unsplash.com/photo-1558655146-9f40138edfeb?w=900&q=75&auto=format&fit=crop',
    imageAlt: 'Aurelia Luxury Skincare Packaging & Brand Identity',
    accent: 'gold',
    formServiceValue: 'Graphic Design',
    impactMetric: '+185% Retail Shelf Recall',
    deliverables: ['Logo Monogram', 'Foil Packaging System', 'Brand Stylebook'],
  },
  {
    id: 'saffron-ember',
    category: 'social-media',
    categoryLabel: 'SOCIAL MEDIA',
    title: 'Saffron & Ember Dining Promo Campaign',
    description:
      'High-converting Instagram carousel series, restaurant promotional posters, and local table-booking ad funnel.',
    image:
      'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=900&q=75&auto=format&fit=crop',
    imageAlt: 'Saffron & Ember Restaurant Promotional Campaign',
    accent: 'cyan',
    formServiceValue: 'Social Media Marketing',
    impactMetric: '+210% Weekend Reservations',
    deliverables: ['Carousel Templates', 'Local Geo-Targeted Ads', 'Menu Highlights'],
  },
  {
    id: 'nexapay-fintech',
    category: 'website-design',
    categoryLabel: 'WEBSITE DESIGN',
    title: 'NexaPay FinTech Web Platform & UI/UX',
    description:
      'Responsive SaaS marketing website and interactive product tour built for enterprise conversion.',
    image:
      'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=900&q=75&auto=format&fit=crop',
    imageAlt: 'NexaPay FinTech Responsive Website Design',
    accent: 'gold',
    formServiceValue: 'Website Design',
    impactMetric: '3.2x Qualified Demo Signups',
    deliverables: ['UI/UX Architecture', 'Interactive Product Tour', 'Conversion Optimization'],
  },
  {
    id: 'chronovibe-watch',
    category: 'product-photography',
    categoryLabel: 'PRODUCT PHOTOGRAPHY',
    title: 'ChronoVibe Timepiece Studio Shoot',
    description:
      'Dramatic dark-slate commercial macro photography for e-commerce storefront and billboard launch.',
    image:
      'https://images.unsplash.com/photo-1542038784456-1ea8e935640e?w=900&q=75&auto=format&fit=crop',
    imageAlt: 'ChronoVibe Luxury Watch Studio Photoshoot',
    accent: 'cyan',
    formServiceValue: 'Product Photoshoots',
    impactMetric: '+64% Product Page Add-to-Cart',
    deliverables: ['Macro Hero Stills', 'Color-Matched Retouching', 'Campaign Key Visuals'],
  },
  {
    id: 'voltfit-reels',
    category: 'video-editing',
    categoryLabel: 'VIDEO EDITING',
    title: 'VoltFit Brand Film & Viral Reels Series',
    description:
      'High-energy 4K commercial edit, motion graphics package, and 15 vertical Reels generating 2.1M views.',
    image:
      'https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?w=900&q=75&auto=format&fit=crop',
    imageAlt: 'VoltFit Brand Anthem & Reels Production',
    accent: 'gold',
    formServiceValue: 'Video Editing',
    impactMetric: '2.1M+ Organic Short-Form Views',
    deliverables: ['4K Brand Commercial', '15 Vertical Reels', 'Dynamic Motion Graphics'],
  },
  {
    id: 'kaya-organics',
    category: 'advertising',
    categoryLabel: 'ADVERTISING CAMPAIGNS',
    title: 'Kaya Organics 4.8x ROAS Ad Funnel',
    description:
      'Full-funnel Google Search and Meta Advantage+ campaign scaling monthly revenue by 310%.',
    image:
      'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=900&q=75&auto=format&fit=crop',
    imageAlt: 'Kaya Organics Google & Meta Ads Scaling',
    accent: 'cyan',
    formServiceValue: 'Google & Meta Ads',
    impactMetric: '4.8x Blended ROAS · +310% Revenue',
    deliverables: ['Google Search Funnel', 'Meta Advantage+ Creatives', 'Server-Side Attribution'],
  },
];

export const PRICING_TIERS: PricingTier[] = [
  {
    id: 'starter',
    tierLabel: 'BASIC – STARTER',
    price: '₹9,999',
    subtitle: 'Starting price · Customizable',
    accent: 'cyan',
    ctaLabel: 'GET STARTED',
    budgetOptionValue: '9999',
    features: [
      '5-Page Business Website',
      'Responsive Design',
      'Contact Form',
      'Basic SEO Setup',
      '1 Month Support',
    ],
  },
  {
    id: 'business',
    tierLabel: 'STANDARD – BUSINESS',
    price: '₹19,999',
    subtitle: 'Starting price · Customizable',
    badge: 'POPULAR CHOICE',
    featured: true,
    accent: 'gold',
    ctaLabel: 'CHOOSE STANDARD',
    budgetOptionValue: '19999',
    features: [
      '10-Page Website',
      'Premium Responsive Design',
      'SEO Friendly Structure',
      'Contact Form',
      'Google Maps Integration',
      '3 Months Support',
    ],
  },
  {
    id: 'enterprise',
    tierLabel: 'PREMIUM – ENTERPRISE',
    price: '₹29,999',
    subtitle: 'Starting price · Customizable',
    accent: 'blue',
    ctaLabel: 'CONTACT US',
    budgetOptionValue: '29999',
    features: [
      'Custom Website Design',
      'Unlimited Pages',
      'Premium UI/UX',
      'Advanced SEO Setup',
      'Google Analytics Integration',
      '6 Months Support',
    ],
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'rohan-kapoor',
    quote:
      '"Visual Hubz completely transformed our digital presence. Our new website and Meta ad campaigns tripled our qualified B2B leads within 90 days."',
    name: 'Rohan Kapoor',
    role: 'Founder, NexaPay Systems',
    avatar:
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=75&auto=format&fit=crop',
    avatarAlt: 'Rohan Kapoor portrait',
    accent: 'blue',
  },
  {
    id: 'ananya-sharma',
    quote:
      '"Their branding, packaging, and product photography gave our skincare line an unmistakable luxury feel. Every launch reel hits massive engagement."',
    name: 'Ananya Sharma',
    role: 'Director, Aurelia Botanics',
    avatar:
      'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&q=75&auto=format&fit=crop',
    avatarAlt: 'Ananya Sharma portrait',
    accent: 'gold',
  },
  {
    id: 'vikram-malhotra',
    quote:
      '"From technical SEO to Google Search Ads, the Visual Hubz team is responsive, data-driven, and always delivers ahead of schedule."',
    name: 'Vikram Malhotra',
    role: 'CEO, ChronoVibe Retail',
    avatar:
      'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&q=75&auto=format&fit=crop',
    avatarAlt: 'Vikram Malhotra portrait',
    accent: 'blue',
  },
];

export const FAQS: FaqItem[] = [
  {
    id: 'faq-services',
    question: 'What services does Visual Hubz offer?',
    answer:
      'Visual Hubz provides graphic design & branding, video editing & Reels production, studio product photoshoots, social media marketing, custom website design & development, SEO, Google & Meta advertising, and content & email marketing.',
    defaultOpen: true,
  },
  {
    id: 'faq-marketing',
    question: 'How can digital marketing help my business?',
    answer:
      'Strategic digital marketing increases brand visibility, attracts high-intent customers through search and social channels, builds trust with cohesive visuals, and delivers measurable return on ad spend.',
  },
  {
    id: 'faq-timeline',
    question: 'How long does website development take?',
    answer:
      'A starter 5-page business website typically launches in 2 to 3 weeks, while custom enterprise web platforms and e-commerce stores take 4 to 8 weeks depending on integrations and content readiness.',
  },
  {
    id: 'faq-custom',
    question: 'Do you provide customized marketing packages?',
    answer:
      'Yes. Every business has unique goals, so we tailor monthly retainers and project bundles combining creative production, ads management, and SEO to match your budget and growth targets.',
  },
  {
    id: 'faq-social',
    question: 'Can you manage our social media accounts?',
    answer:
      'Yes, we handle end-to-end social media management—from content calendars, Reels editing, and graphic design to community engagement, hashtag strategy, and monthly analytics reporting.',
  },
  {
    id: 'faq-support',
    question: 'Do you provide ongoing support?',
    answer:
      'Every website package includes 1 to 6 months of post-launch support, and our ongoing maintenance and marketing retainers ensure your digital channels stay fast, secure, and continuously optimized.',
  },
  {
    id: 'faq-start',
    question: 'How do I start working with Visual Hubz?',
    answer:
      'Simply fill out the consultation form below or message us on WhatsApp. We will schedule a free discovery call to understand your brand and prepare a tailored action plan.',
  },
];

/* ---------- Service catalogue (chat assistant, gallery, admin) ---------- */

/** Every service, grouped. Used by the chat assistant, gallery and admin. */
export const SERVICE_CATALOG = {
  'Our Services': [
    'YouTube Video Shoot & Editing',
    'Video Editing & Reels',
    'Wedding Photography (Pre & Post)',
    'All Ceremony Photography',
    'Product Photoshoots',
    'Photo Frames & Albums',
  ],
  'Digital Marketing': [
    'Social Media Marketing',
    'Search Engine Optimization (SEO)',
    'Google & Meta Ads',
    'Website Design & Development',
    'Graphic Design & Branding',
    'Content & Email Marketing',
  ],
} as const;

export type ServiceGroup = keyof typeof SERVICE_CATALOG;
export type CatalogService = (typeof SERVICE_CATALOG)[ServiceGroup][number];

export const SERVICE_GROUPS = Object.keys(SERVICE_CATALOG) as ServiceGroup[];

export const ALL_CATALOG_SERVICES: { group: ServiceGroup; name: CatalogService }[] =
  SERVICE_GROUPS.flatMap((group) =>
    SERVICE_CATALOG[group].map((name) => ({ group, name })),
  );

export function groupOfService(name: string): ServiceGroup | '' {
  return ALL_CATALOG_SERVICES.find((s) => s.name === name)?.group ?? '';
}

/** Options in the contact form's "Select Your Service" dropdown. */
export const CONTACT_FORM_SERVICES: { value: string; label: string; group: ServiceGroup }[] = [
  { value: 'Graphic Design', label: 'Graphic Design & Branding', group: 'Digital Marketing' },
  { value: 'Video Editing', label: 'Video Editing & Reels Creation', group: 'Our Services' },
  { value: 'Product Photoshoots', label: 'Product Photoshoots', group: 'Our Services' },
  { value: 'Social Media Marketing', label: 'Social Media Marketing', group: 'Digital Marketing' },
  { value: 'Website Design', label: 'Website Design & Development', group: 'Digital Marketing' },
  { value: 'SEO', label: 'SEO – Search Engine Optimization', group: 'Digital Marketing' },
  { value: 'Google & Meta Ads', label: 'Google & Meta Ads', group: 'Digital Marketing' },
  { value: 'Content & Email', label: 'Content & Email Marketing', group: 'Digital Marketing' },
  { value: 'YouTube Video', label: 'YouTube Video Shoot & Editing', group: 'Our Services' },
  { value: 'Wedding Photography', label: 'Wedding & Ceremony Photography', group: 'Our Services' },
  { value: 'Photo Frames', label: 'Photo Frames & Albums', group: 'Our Services' },
];

/** Contact-form value to preselect for a gallery category ("Start a similar project"). */
export const FORM_VALUE_FOR_SERVICE: Record<CatalogService, string> = {
  'YouTube Video Shoot & Editing': 'YouTube Video',
  'Video Editing & Reels': 'Video Editing',
  'Wedding Photography (Pre & Post)': 'Wedding Photography',
  'All Ceremony Photography': 'Wedding Photography',
  'Product Photoshoots': 'Product Photoshoots',
  'Photo Frames & Albums': 'Photo Frames',
  'Social Media Marketing': 'Social Media Marketing',
  'Search Engine Optimization (SEO)': 'SEO',
  'Google & Meta Ads': 'Google & Meta Ads',
  'Website Design & Development': 'Website Design',
  'Graphic Design & Branding': 'Graphic Design',
  'Content & Email Marketing': 'Content & Email',
};
