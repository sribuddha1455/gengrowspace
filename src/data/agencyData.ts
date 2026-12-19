export interface ServiceItem {
  id: string;
  number: string;
  tabLabel: string;
  fullTitle: string;
  headline: string;
  description: string;
  deliverables: string[];
  enquiryLabel: string;
}

export interface WhyChooseItem {
  title: string;
  description: string;
}

export interface ProcessStep {
  step: string;
  phase: string;
  title: string;
  description: string;
}

export type PortfolioCategory = 'all' | 'branding' | 'production' | 'digital';

export interface CaseStudy {
  id: string;
  title: string;
  sector: string;
  badgeLabel: string;
  categories: Exclude<PortfolioCategory, 'all'>[];
  image: string;
  imageAlt: string;
  imageFrame?: 'stationery' | 'multiply-ink';
  challenge: string;
  strategy: string;
  executionHighlights: string[];
  deliverables: string[];
  outcomeSummary: string;
  relatedServiceIds: string[];
}

export interface SubmittedEnquiry {
  id: string;
  submittedAt: string;
  name: string;
  brand: string;
  email: string;
  phone: string;
  industry: string;
  services: string[];
  budget: string;
  timeline: string;
  notes: string;
}

export const ASSETS = {
  logo: '/assets/aistudio/WhatsApp_Image_2026-12-18_at_22.52.57_52738ccb.jpeg',
  heroStudio: '/src/assets/images/hero_portrait_cutout.png',
  hamperPamper: '/src/assets/images/portfolio_hamper_pamper.png',
  kanchanCosmetics: '/src/assets/images/portfolio_kanchan_circle.png',
  dreamerz: '/assets/aistudio/WhatsApp_Image_2026-12-19_at_00.51.31_a8a48d39.jpeg',
  anilArtist: '/src/assets/images/portfolio_anil_artist.png',
  founderPortrait: '/src/assets/images/regenerated_image_1797619606953.png',
} as const;

export const NAV_LINKS = [
  { id: 'about', label: 'About', href: '#about' },
  { id: 'services', label: 'Services', href: '#services' },
  { id: 'process', label: 'Process', href: '#process' },
  { id: 'work', label: 'Our Work', href: '#work' },
  { id: 'enquiry-section', label: 'Contact', href: '#enquiry-section' },
] as const;

export const CORE_VALUES = [
  'Creativity with purpose',
  'Honesty & transparency',
  'Client-first thinking',
  'Quality-driven execution',
  'Continuous learning',
  'Long-term relationships',
] as const;

export const SERVICES: ServiceItem[] = [
  {
    id: 'svc-branding',
    number: '01',
    tabLabel: '01. Personal Branding',
    fullTitle: '01. Personal Branding & Brand Identity',
    headline: 'Authentic personal and brand identities built to stand out.',
    description:
      'We shape authentic personal brands and memorable visual identities that position founders, creators, and businesses with clarity across every touchpoint.',
    deliverables: [
      'Personal brand strategy',
      'Founder & brand positioning',
      'Logo & identity development',
      'Brand guidelines',
      'Thought-leadership direction',
      'Marketing creatives',
    ],
    enquiryLabel: 'Personal Branding',
  },
  {
    id: 'svc-digital',
    number: '02',
    tabLabel: '02. Digital Marketing',
    fullTitle: '02. Digital Marketing',
    headline: 'Reach the right audience and convert attention.',
    description:
      'We help businesses reach the right audience, build awareness, and generate meaningful engagement through targeted digital platforms.',
    deliverables: [
      'Digital marketing strategy',
      'Social media marketing',
      'Meta advertising campaigns',
      'Content marketing',
      'Campaign planning',
      'Performance monitoring',
    ],
    enquiryLabel: 'Digital Marketing',
  },
  {
    id: 'svc-social',
    number: '03',
    tabLabel: '03. Social Media',
    fullTitle: '03. Social Media Management',
    headline: 'More than a page—your brand’s digital identity.',
    description:
      'Build a consistent and engaging digital presence through structured planning, creative publishing, and full-account management.',
    deliverables: [
      'Social media strategy',
      'Content calendars',
      'Instagram & Facebook management',
      'Creative post designs',
      'Reels & short-form content',
      'Captions & page optimization',
    ],
    enquiryLabel: 'Social Media Management',
  },
  {
    id: 'svc-production',
    number: '04',
    tabLabel: '04. Creative Production',
    fullTitle: '04. Creative Production',
    headline: 'Visual stories that connect with your audience.',
    description:
      'We bring ideas to life through studio photography, commercial videography, reels production, and crisp post-production editing.',
    deliverables: [
      'Concept & creative direction',
      'Photography & videography',
      'Reels production',
      'Promotional videos',
      'Video editing',
      'Event & brand coverage',
    ],
    enquiryLabel: 'Creative Production',
  },
  {
    id: 'svc-web',
    number: '05',
    tabLabel: '05. Website Development',
    fullTitle: '05. Website Development',
    headline: 'Your digital storefront, built for conversion.',
    description:
      'We create fast, mobile-responsive websites that showcase your brand clearly and make it effortless for customers to connect with you.',
    deliverables: [
      'Business & portfolio websites',
      'High-converting landing pages',
      'UI/UX website design',
      'Full-stack web development',
      'Mobile-responsive design',
      'Ongoing website maintenance',
    ],
    enquiryLabel: 'Website Development',
  },
  {
    id: 'svc-content',
    number: '06',
    tabLabel: '06. Content Marketing',
    fullTitle: '06. Content Marketing',
    headline: 'Purposeful stories that build lasting trust.',
    description:
      'Tell your brand story through creative concepts, compelling copy, and campaign narratives that strengthen audience connection.',
    deliverables: [
      'Content strategy',
      'Creative ideation',
      'Brand storytelling',
      'Promotional content',
      'Reels concepts',
      'Social media campaigns',
    ],
    enquiryLabel: 'Content Marketing',
  },
  {
    id: 'svc-gbp',
    number: '07',
    tabLabel: '07. Google Business Profile',
    fullTitle: '07. Google Business Profile & Local Visibility',
    headline: 'Help local customers discover you first.',
    description:
      'Strengthen your local digital presence so nearby customers find accurate details, fresh photos, and trusted reviews when they search.',
    deliverables: [
      'Google Business Profile setup',
      'Profile optimization',
      'Business info management',
      'Photo & update management',
      'Local visibility strategy',
      'Review management guidance',
    ],
    enquiryLabel: 'Google Business Profile',
  },
  {
    id: 'svc-film',
    number: '08',
    tabLabel: '08. Film Production',
    fullTitle: '08. Film Production & Commercial Storytelling',
    headline: 'Cinematic stories crafted from script to screen.',
    description:
      'From brand films and commercial ads to founder documentaries, we handle end-to-end film production with a filmmaker’s eye for story, craft, and visual impact.',
    deliverables: [
      'Scriptwriting & storyboarding',
      'Brand & commercial films',
      'Direction & cinematography',
      'Founder & documentary stories',
      'Post-production & color grading',
      'Sound design & final mastering',
    ],
    enquiryLabel: 'Film Production',
  },
];

export const WHY_CHOOSE_ITEMS: WhyChooseItem[] = [
  {
    title: 'Creative Thinking',
    description: 'Every brand deserves ideas that make it memorable.',
  },
  {
    title: 'Strategic Approach',
    description: 'We plan before we execute.',
  },
  {
    title: 'Complete Solutions',
    description: 'Strategy, design, production, and digital execution in one place.',
  },
  {
    title: 'Client-Focused',
    description: 'Every project starts with understanding your business.',
  },
  {
    title: 'Consistent Execution',
    description: 'We focus on quality, communication, and consistency.',
  },
  {
    title: 'Growth Mindset',
    description: 'We believe in building long-term brand value.',
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    step: '01',
    phase: 'Discover',
    title: 'Understanding Your Business',
    description:
      'We begin by understanding your business, target audience, challenges, and expectations.',
  },
  {
    step: '02',
    phase: 'Strategize',
    title: 'Research & Planning',
    description:
      'We study your market, competitors, and opportunities to develop a suitable strategy.',
  },
  {
    step: '03',
    phase: 'Create',
    title: 'Strategy & Creative Direction',
    description:
      'We develop a creative direction, concepts, and project roadmap based on your goals.',
  },
  {
    step: '04',
    phase: 'Execute',
    title: 'Production & Execution',
    description:
      'Our team brings the plan to life through design, content, marketing, and digital execution.',
  },
  {
    step: '05',
    phase: 'Optimize',
    title: 'Review & Improvement',
    description:
      'We evaluate performance, gather feedback, and identify ways to improve continuously.',
  },
];

export const INDUSTRIES = [
  'Retail & Shopping',
  'Fashion & Lifestyle',
  'Beauty & Cosmetics',
  'Food & Hospitality',
  'Weddings & Events',
  'Healthcare & Wellness',
  'Real Estate & Construction',
  'Education & Professional Services',
  'Startups & Small Businesses',
] as const;

export const PORTFOLIO_FILTERS: { id: PortfolioCategory; label: string }[] = [
  { id: 'all', label: 'All Projects' },
  { id: 'branding', label: 'Branding & Identity' },
  { id: 'production', label: 'Reels & Video Production' },
  { id: 'digital', label: 'Digital Marketing & Web' },
];

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'hamper-pamper',
    title: 'Hamper Pamper — Giftoza',
    sector: 'Gifting & Bespoke Hampers · Retail',
    badgeLabel: 'Branding & Production',
    categories: ['branding', 'production'],
    image: ASSETS.hamperPamper,
    imageAlt: 'Hamper Pamper Giftoza — Thoughtful Gifts, Beautifully Yours brand logo',
    imageFrame: 'stationery',
    challenge:
      'Needed a luxury, instantly recognizable brand identity and visual showcase to position bespoke gift hampers for festive, wedding, and corporate buyers.',
    strategy:
      'Crafted the signature gold-and-rose HP monogram identity, cohesive hamper packaging visuals, and short-form gifting Reels for seasonal launches.',
    executionHighlights: [
      'Designed the circular gold and rose-blush monogram mark with botanical detailing for ribbons, gift boxes, and digital profiles.',
      'Produced festive and wedding hamper showcase reels highlighting curated unboxing presentation.',
      'Structured social media storytelling around seasonal gifting occasions and corporate enquiries.',
    ],
    deliverables: ['Brand Identity', 'Monogram Design', 'Packaging Visuals', 'Reels Campaign'],
    outcomeSummary:
      'A memorable luxury gifting identity that stands out across festive catalogues, Instagram showcases, and custom client enquiries.',
    relatedServiceIds: ['Branding & Identity', 'Creative Production', 'Social Media Management'],
  },
  {
    id: 'kanchan-cosmetics',
    title: 'Kanchan Cosmetics',
    sector: 'Beauty & Cosmetics · Retail',
    badgeLabel: 'Branding & Digital',
    categories: ['branding', 'digital'],
    image: ASSETS.kanchanCosmetics,
    imageAlt: 'Kanchan Cosmetics — Look Beautiful, Feel Confident brand logo',
    imageFrame: 'stationery',
    challenge:
      'Aimed to build strong shelf and social recognition in a competitive beauty category while keeping the brand warm, trustworthy, and approachable.',
    strategy:
      'Developed a cohesive blush-and-berry brand identity anchored by the lotus emblem, paired with structured social media creatives and local digital campaigns.',
    executionHighlights: [
      'Established a clean, confident brand mark and tagline system tailored for retail displays and digital storefronts.',
      'Created consistent product spotlight creatives, beauty tips carousels, and targeted Meta campaigns.',
      'Optimized local discovery and social profiles to connect with everyday beauty shoppers.',
    ],
    deliverables: ['Brand Identity', 'Social Media Design', 'Meta Ads', 'Local Visibility'],
    outcomeSummary:
      'A unified brand presence across retail touchpoints and social feeds that reinforces trust and everyday confidence.',
    relatedServiceIds: ['Branding & Identity', 'Digital Marketing', 'Google Business Profile'],
  },
  {
    id: 'dreamerz-events',
    title: 'Dreamerz — Creating Memories',
    sector: 'Weddings & Events · Production',
    badgeLabel: 'Reels & Event Media',
    categories: ['branding', 'production'],
    image: ASSETS.dreamerz,
    imageAlt: 'Dreamerz — Creating Memories brand logo with peacock feather',
    imageFrame: 'multiply-ink',
    challenge:
      'Wanted their digital presence and visual branding to mirror the elegance, emotion, and grandeur of the weddings and celebrations they curate.',
    strategy:
      'Paired their signature calligraphic identity with cinematic event highlight reels, behind-the-scenes storytelling, and a curated Instagram portfolio.',
    executionHighlights: [
      'Refined visual presentation across digital banners, event highlight covers, and client pitch decks.',
      'Produced emotional short-form wedding and celebration reels built for organic discovery and client referrals.',
      'Organized a seasonal content calendar targeting engaged couples and family event planners.',
    ],
    deliverables: ['Creative Direction', 'Event Coverage', 'Reels Production', 'Social Strategy'],
    outcomeSummary:
      'An elevated event portfolio that turns live celebrations into compelling visual stories for prospective clients.',
    relatedServiceIds: ['Creative Production', 'Social Media Management', 'Content Marketing'],
  },
  {
    id: 'anil-artist-mfa',
    title: 'Anil Artist MFA',
    sector: 'Fine Art & Personal Branding · Web',
    badgeLabel: 'Personal Brand & Web',
    categories: ['branding', 'digital'],
    image: ASSETS.anilArtist,
    imageAlt: 'Anil Artist MFA personal brand logo',
    imageFrame: 'stationery',
    challenge:
      'Needed a refined personal brand identity and digital portfolio to present original fine art works, commissions, and credentials professionally online.',
    strategy:
      'Designed a geometric gold-accented artist monogram, structured an online showcase for original works, and built content around the studio process.',
    executionHighlights: [
      'Created a geometric gold monogram paired with refined typography reflecting Master of Fine Arts credentials.',
      'Structured an uncluttered digital portfolio and commission enquiry path for collectors and art buyers.',
      'Guided studio process storytelling across social platforms to grow organic art appreciation and inquiries.',
    ],
    deliverables: ['Personal Branding', 'Monogram Design', 'Portfolio Web', 'Content Strategy'],
    outcomeSummary:
      'A distinguished artist brand and digital showcase that connects original artwork with collectors and commission clients.',
    relatedServiceIds: ['Branding & Identity', 'Website Development', 'Content Marketing'],
  },
];

export const BUDGET_OPTIONS = [
  'Under ₹50K',
  '₹50K – ₹1.5L',
  '₹1.5L – ₹3L',
  '₹3L+',
  'To be discussed',
] as const;

export const TIMELINE_OPTIONS = [
  'Immediate',
  '1 – 2 Months',
  '3 – 6 Months',
  'Flexible',
] as const;

export const CONTACT_INFO = {
  email: 'Gengrowspace@gmail.com',
  instagramHandle: '@gengrowspace',
  instagramHref:
    'https://www.instagram.com/gengrowspace?bqrl=Nm1oa2Fvb3NxcjB1&utm_source=qr',
  phoneDisplay: '+91 98668 45746',
  phoneHref: 'tel:+919866845746',
  whatsappHref: 'https://wa.me/919866845746',
  location: 'Hyderabad · Telangana · Across India',
  responseTime: 'Under 24 Hours',
  coverage: 'Hyderabad & India',
} as const;
