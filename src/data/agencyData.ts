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
  logo: 'https://lh3.googleusercontent.com/aida/ALJJyrApsKPP06BEE3NgbcxRRgWzVvs1X8wRN-BQdrQnxEf12iCaamf1LaU7gPfMLeMnc8XJosNHGTWnUM-NTXEIdZjODqyJbmV11rg9NrByiBRmQZf4YkPVtxKeBWj_qmXbByp-jKmVnnGDIR8K_hCIt6OpDyQOKlRDcnqGcrDCyCGA9bT4OvDxVZZLDsGwR1oCfXNwryX4tKPY2WbENFcVDnZtTQRzarWm3cA0khhBfSQDEU89J7VhL50Gti02',
  heroDashboard:
    'https://lh3.googleusercontent.com/aida/ALJJyrBukYsjI7lAhcR1040phWoouOJ8rU4d3UcTBF0idZ1NQa4UvIpVfb2gSaLdcnRqb2cBdOKV9RuZ8pZHzigzY9NPn0nc8qo_cV0wn3iDsaWVacrvKoQfQCKzXdEl86hUITQqgIJco7-7rVpwe8_HHAREho4FrBhgZGW1WODQnqwmli7nazYSKJGUvmEXkPOGBA-B8ZUaYazEmKgDbx4FG4yE8C_hh9xpD_inuTPFYjF2hTuSua4cuJdpclszoWxwV9BW',
  aboutWorkspace:
    'https://lh3.googleusercontent.com/aida/ALJJyrB_1ntWTfBBFVThZAjzxexIf-mcA5u6Wujk58AdZ3WE63gZ43pk_LDA1DdJwUCGTSUyTXKhtOX-uHaXHFoG_SRZ1WnvYsdHl2QVAVnXP43TCplC1UHjZScU5m_XMoSOU0RzTI5Q6DWN5tW-50UylG-BPeE0t3hMsxbViUcmaOUfAryvgqikrw2cGwTQ-WL_pgDVbKL8Zrbv3P_UwdhM0_SjoLa4Cqh8CEN6fJkNPO6hblRasZ2L1t98V2AJLVyMHxs',
  contactWorkspace:
    'https://lh3.googleusercontent.com/aida/ALJJyrA9AsoHdqs0amlP9eC-7_SzMUI9Wf9BYY1hDUB70kOrjRpufvv_F1F0WmqgMzIx17aOcj5wrMYU6Ez3P1F9hO6MKZi1FO7TvbG5EkfFquGPGIAynNia0i0CHLLFQv2ddhlAD6ZSzTQIQIR2neXM1WaRXqGBU407CNJN-KDx5iBJqrnjc1qbpEWYqefxGHOsyZNa4A2ubTZnb390ueZ7VLtPZmLA1NoZQI0SVEhgKfn2cWde9GoDBQ0H642tEA',
};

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
      'https://lh3.googleusercontent.com/aida/ALJJyrA3riXRVcscS96jZiRHAo4_vbwgilzOBoIN9xt16Ww69qqQMvgK3MWda99U-Zn0p1EOGoVbZdp7J6-wcMI-skNgF7w566_AW262g_K45GQoAmEHiUrAi2jCCHz9dKWtLVEv1DS47v-R0bW55cyvw99kiwVAMcvj2MtK659jNBbRf2DExYDuR7lYOkEPmX_ARI3es2oNBFbTCqkrVc8qyyYtY9Hedw03kMrm-pSXmBOiDrz0NgUmi1_R4P5VYHxTKsI',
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
      'https://lh3.googleusercontent.com/aida/ALJJyrBvM3C0GHA9XhoH_rG8D-MO4Vg_o3C9YGND2zn7-T-IDOOqBCx8KqQgtjL7CNbuxALTJFaEZGUFC0QlEw2F9fu08IG8vAD8wJghElCdZtBayKQwiziCzx0cVeXO4WxzUAaoqwo9Tio_FBgwEx1a4y5CnXi_DHwxP2P91VtmQjEr-3HmwXVitAiD_asXPEnV-v0q7mGrYhMzl5H1L7W5reHStJ_8RAMuR8Wu59RgqEBKQokYTVXwHjlgLsZzwq8R7Jk',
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
      'https://lh3.googleusercontent.com/aida/ALJJyrBicz2JIjwZ8vcbDxHlabENR3HuHDPt8BrQeIJ7rzdTsLP-djQpHOeagwbVruVc0HPCQYML9MBBclFDjiTy9b4b_vGsknLiage80OoscnYCgYvqGXtltDiVXZFdCJde_PJ7fBm_02XdfTxp1FqXyBMy4AWKVO-9BXtKti_gdfpXXYxjF7li5PV0F4mFeAVAwuW1RSvUTBhlBpMuZJQWmVeSXkOllcHHu0Xcp9KFnAL8vP3BvzWCJ1K0fUBpec_Kndo',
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
      'https://lh3.googleusercontent.com/aida/ALJJyrDOdVCiXQ2YyDVH3TYFEuqtX5YzrrmPj5MRhp9qmCSQvDLFkL4NfuqKgjzsKImVh8gwZVuLeIV2eicaEJmphyTHGAWbR-dh-4gEDb0KCfkcatjP5FUf_JxmwRRnf7z3eEdV8JZbQrIS7Q2Lxg8nXQ0WSDD1HoNabMjLIuH8D-6fje7GR5UgySCiA9KbDNZsQo3E-l-0mHD9FTNVeJzZkTjtoWSvjGnzulolrbMmEvkp5crPquIlXttga6YRAFzwDg',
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
      'https://lh3.googleusercontent.com/aida/ALJJyrCNA2g1h1jU_Aprww0acGalRrvbCtpscctTfehDMogDM2C8b8zqFPRPlbJNzZfRIBKtL9TUDp0-kmR_RyHzBk1XskVHepN_hUIL43txJUvlvtS43DEJm5Ch6vV0g00ggxKryWbc4V4DZroexQhtThlTqaRFNFuM8sicWBt1W5AfdsNLgUrs1sIb-cPJttst0xDCjTlcPGqBhdUlVGEosaxjrAd1BMI9SKQ3U_W6ODlAfLYjBFibHQN6Xg0i2z4',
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
      'https://lh3.googleusercontent.com/aida/ALJJyrBaiVNT_GkTVverlATL0o3RFStc8HtudKQdHcHhNEyAxWDIxIO0_q1WEmTK2pjfFWBJxgI_QmEka9MOl0wUzZyL8qY_nMcGjzS_lB1oIjQLvTXACpjSmGUcTMrakggplv1VcKoBEfJIdL_n5gPE1jhWUQ_O62BpOdN009765_nazh0U7IA_dfJgIwxfpmoKgHPCfLaau-O2Nwpfr2-jTWi7a7rRbOqSHTyu5PErRZd7RgVTGtbHwljrmGc',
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
      'https://lh3.googleusercontent.com/aida/ALJJyrDOdVCiXQ2YyDVH3TYFEuqtX5YzrrmPj5MRhp9qmCSQvDLFkL4NfuqKgjzsKImVh8gwZVuLeIV2eicaEJmphyTHGAWbR-dh-4gEDb0KCfkcatjP5FUf_JxmwRRnf7z3eEdV8JZbQrIS7Q2Lxg8nXQ0WSDD1HoNabMjLIuH8D-6fje7GR5UgySCiA9KbDNZsQo3E-l-0mHD9FTNVeJzZkTjtoWSvjGnzulolrbMmEvkp5crPquIlXttga6YRAFzwDg',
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
      'https://lh3.googleusercontent.com/aida/ALJJyrC4zbQzmez1lP20r_fq6-U8KyuYcsj647peUXZI2c1FDU_3SMo874oCrVv8L3p-mZrrzGyosccKBPg40aM4MMlWSW0CVstvTg_4DvykAX4c95QTv6U5GjlT6aY64ZS4n_tqf4CgTms-Uv5BAvilVAbe-HrccEjAXpwVx5xpzuS6fQTuquXEv1nu2Ct9E1n9SaT0DGa2LilfFW3PuTdxb1-xRQiQzEBB4GVks4RbJyY3SnblYKDFfUEbokT-PqY',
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
      'https://lh3.googleusercontent.com/aida/ALJJyrBr0W3OElu3hhcDneBCb6abVlpvLHBFtW5m2naLCci_TAoiGPw0Cj-lnl5wCAY3WLVRuB1AxcwLxEceMHJgAAsXo6fR_UhDQWQzbI8agb594PbonUgYCa8E4Xk4kvZ8lSHNLYla4YYTtx3G6vs206GfjV_qmjKgyD-Si0QyGiS8Nrd50xhNJz268e3SROMRlg1bop9ossrZtGzjXa7QPptRxaurF3dpvBdLr5aJnB2ULeKoEs6SlquYou2Rf3B3wg',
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
      'https://lh3.googleusercontent.com/aida/ALJJyrCNA2g1h1jU_Aprww0acGalRrvbCtpscctTfehDMogDM2C8b8zqFPRPlbJNzZfRIBKtL9TUDp0-kmR_RyHzBk1XskVHepN_hUIL43txJUvlvtS43DEJm5Ch6vV0g00ggxKryWbc4V4DZroexQhtThlTqaRFNFuM8sicWBt1W5AfdsNLgUrs1sIb-cPJttst0xDCjTlcPGqBhdUlVGEosaxjrAd1BMI9SKQ3U_W6ODlAfLYjBFibHQN6Xg0i2z4',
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
      'https://lh3.googleusercontent.com/aida/ALJJyrBicz2JIjwZ8vcbDxHlabENR3HuHDPt8BrQeIJ7rzdTsLP-djQpHOeagwbVruVc0HPCQYML9MBBclFDjiTy9b4b_vGsknLiage80OoscnYCgYvqGXtltDiVXZFdCJde_PJ7fBm_02XdfTxp1FqXyBMy4AWKVO-9BXtKti_gdfpXXYxjF7li5PV0F4mFeAVAwuW1RSvUTBhlBpMuZJQWmVeSXkOllcHHu0Xcp9KFnAL8vP3BvzWCJ1K0fUBpec_Kndo',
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
      'https://lh3.googleusercontent.com/aida/ALJJyrBvM3C0GHA9XhoH_rG8D-MO4Vg_o3C9YGND2zn7-T-IDOOqBCx8KqQgtjL7CNbuxALTJFaEZGUFC0QlEw2F9fu08IG8vAD8wJghElCdZtBayKQwiziCzx0cVeXO4WxzUAaoqwo9Tio_FBgwEx1a4y5CnXi_DHwxP2P91VtmQjEr-3HmwXVitAiD_asXPEnV-v0q7mGrYhMzl5H1L7W5reHStJ_8RAMuR8Wu59RgqEBKQokYTVXwHjlgLsZzwq8R7Jk',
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
      'https://lh3.googleusercontent.com/aida/ALJJyrBaiVNT_GkTVverlATL0o3RFStc8HtudKQdHcHhNEyAxWDIxIO0_q1WEmTK2pjfFWBJxgI_QmEka9MOl0wUzZyL8qY_nMcGjzS_lB1oIjQLvTXACpjSmGUcTMrakggplv1VcKoBEfJIdL_n5gPE1jhWUQ_O62BpOdN009765_nazh0U7IA_dfJgIwxfpmoKgHPCfLaau-O2Nwpfr2-jTWi7a7rRbOqSHTyu5PErRZd7RgVTGtbHwljrmGc',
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
      'https://lh3.googleusercontent.com/aida/ALJJyrAQK0e9Xh-kg9cNZNPJUQMVrvVu52_EJGJes78ycKm8kpWt4-5YG_9hzDX6igAqyd2Rh-7kAeGDgWHFduMZhkfqGrMnuykrcyCDs2cuzXK4V7uKFmwBf7MrQOJKKvYY7VbXdqfGCK7Ixb6iGNVksxAUb7JMAha6_Qm0j3b2pbC-CtLrrjJQrIRK1tLYv0wBwvKI_RQnodGQfYwLIjojP5jcOdLewBdjIUnhltefiVC4NdiRcCSM_dothhE',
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
      'https://lh3.googleusercontent.com/aida/ALJJyrBnsj7iCzV_tb2igpuV04BpsjcczOQSnx_SitCoFT9p0LnPasBYrAro8g4nVmolpTW1DeWcp24Pna8jr90_gLidS_hHAa43XibVm-Br5BJPU2D2THjXwelxXd9XjA8oF1ZK7IFebpHK43qzdhE1fLm9EyJdPYSJmHlDAC0pD4TR86z9UfYgHdLQ2oCsi-eWEABQODXDjI-CfPk1dI18k8_sswCR5HpkRBjw73V36GK0Hs-fOCwZU-cMGQ',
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
      'https://lh3.googleusercontent.com/aida/ALJJyrA2uZug69zCTVanRXK8_U3L8e4RO55oLvorgZBu9ivp89J692hrcq60HKDlV7nuGlYmkVVx3qdppD-ppXfEXTgr0gxUAMzsjWNIAGstR_FifBpgP3JxxP9k0TisSItxcjc1n6wUn1hgV_bQjFhrS9ZuGof3jpEIPQgXIR-55kF0rhOzZiuphb68DC8ZvLz5acAtdwtQKNinDNRZszTWSJi2cMjvkZnAl-McJ6FcpV-DrkuQnLDeMM7umnE',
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
