import { ServiceItem, PortfolioItem, CaseStudy, Testimonial, BlogPost, FaqItem } from '../types';

export const AGENCY_STATS = [
  { id: 'exp', number: '12+', label: 'Years Experience', subtext: 'Scaling Brands Globally' },
  { id: 'proj', number: '200+', label: 'Projects Delivered', subtext: '$48M+ Ad Revenue Generated' },
  { id: 'sat', number: '95%', label: 'Client Satisfaction', subtext: 'Long-term Growth Retainers' },
  { id: 'certs', number: '100%', label: 'Certified Experts', subtext: 'Google, Meta & GA4 Premier' },
];

export const CERTIFICATIONS = [
  { name: 'Google Partner Premier', desc: 'Top 3% Certified Google Ads Specialists' },
  { name: 'Meta Marketing Partner', desc: 'Badged Agency for Advanced Meta Ad Scaling' },
  { name: 'GA4 & GTM Certified', desc: 'Server-Side Analytics & Precision Attribution' },
  { name: 'HubSpot Solution Partner', desc: 'Inbound Sales & Marketing Automation' },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'google-ads',
    title: 'Google Ads (PPC)',
    category: 'Paid Media',
    iconName: 'Search',
    shortDesc: 'High-intent Search, Shopping, Performance Max, and YouTube ad campaigns optimized for high ROAS.',
    fullDesc: 'We build high-yield PPC structures targeting high-buying intent keywords. By controlling Quality Score, negative keyword lists, and automated smart bidding, we reduce cost-per-click while maximizing purchase & lead conversions.',
    features: [
      'High-Intent Keyword Architecture',
      'Performance Max (PMax) Campaign Optimization',
      'Shopping Feed Refinement & Margin Control',
      'Dynamic Search Ads & Responsive Copywriting',
      'Negative Keyword Filtering & Fraud Click Shield'
    ],
    deliverables: ['Weekly Performance Dashboard', 'A/B Ad Creative Testing', 'Bid Strategy Tuning', 'Dedicated PPC Strategist'],
    recommendedFor: ['E-commerce', 'Local Service Providers', 'SaaS & B2B Lead Gen'],
    avgRoiIncrease: '340% Avg ROAS'
  },
  {
    id: 'meta-ads',
    title: 'Meta Ads (Facebook & Instagram)',
    category: 'Paid Media',
    iconName: 'Share2',
    shortDesc: 'Scroll-stopping creative funnel strategy, custom audience lookalikes, and retargeting mastery.',
    fullDesc: 'Transform social feeds into predictable customer acquisition channels. We produce high-converting UGC ad creatives, dynamic catalog ads, and multi-touch retargeting sequences.',
    features: [
      'Direct Response Video & UGC Creative Production',
      'CAPI (Conversions API) Server-Side Setup',
      'Lookalike & Advantage+ Shopping Audiences',
      'Omnichannel Retargeting Sequences',
      'Offer Positioning & Angle Testing'
    ],
    deliverables: ['Creative Fatigue Refresh Schedule', 'AIDA Video Ads', 'Full Funnel Mapping'],
    recommendedFor: ['E-commerce Brands', 'Real Estate Developers', 'Consumer Apps'],
    avgRoiIncrease: '4.2x ROAS'
  },
  {
    id: 'seo',
    title: 'Search Engine Optimization (SEO)',
    category: 'Search & Analytics',
    iconName: 'TrendingUp',
    shortDesc: 'Dominate page #1 with technical SEO audits, high-authority backlink building, and content hubs.',
    fullDesc: 'Engineered for long-term compounding organic traffic. We resolve technical crawl debt, optimize page speed, craft intent-based content silos, and earn tier-1 editorial backlinks.',
    features: [
      'Technical SEO & Core Web Vitals Fixes',
      'Competitor Keyword Gap Analysis',
      'Programmatic & Semantic Content Strategy',
      'High-Authority Digital PR Backlinking',
      'Schema.org & Structured Data Implementation'
    ],
    deliverables: ['Comprehensive Technical Audit', 'Monthly Backlink Report', 'Content Calendar', 'Keyword Rank Tracking'],
    recommendedFor: ['Startups', 'E-commerce Stores', 'National Brands'],
    avgRoiIncrease: '+210% Organic Leads'
  },
  {
    id: 'conversion-tracking',
    title: 'Conversion Tracking & CAPI',
    category: 'Search & Analytics',
    iconName: 'Target',
    shortDesc: 'First-party server-side tracking eliminating iOS ad blocking and browser privacy data loss.',
    fullDesc: 'Accurate attribution is the foundation of ad algorithm scaling. We engineer server-side tracking infrastructure that captures 99.2% of customer conversions despite iOS14+ restrictions.',
    features: [
      'Meta Conversions API (CAPI) Integration',
      'Google Ads Enhanced Conversions',
      'First-Party Cookie Preserving Stacks',
      'Cross-Domain Attribution Auditing',
      'Offline Conversion Import Pipelines'
    ],
    deliverables: ['Attribute Verification Matrix', 'Server Container Infrastructure', 'Data Loss Diagnostics'],
    recommendedFor: ['All Businesses Spending $3k+/mo on Ads'],
    avgRoiIncrease: '99.2% Data Accuracy'
  },
  {
    id: 'ga4',
    title: 'GA4 Setup & Custom Dashboards',
    category: 'Search & Analytics',
    iconName: 'BarChart3',
    shortDesc: 'Custom Google Analytics 4 tracking, automated Looker Studio executive dashboards, and event modeling.',
    fullDesc: 'Ditch confusing default GA4 reports. We build clean, executive-level analytics boards that clearly display Customer Acquisition Cost (CAC), Lifetime Value (LTV), and channel attribution.',
    features: [
      'Custom GA4 Event & E-commerce Tracking',
      'User Journey & Funnel Drop-off Maps',
      'Looker Studio Real-Time Executive Dashboards',
      'Data Privacy & GDPR/CCPA Compliance Setup',
      'Custom Conversion Metric Definitions'
    ],
    deliverables: ['Live Looker Dashboard', 'GA4 Event Map Guide', 'Attribution Comparison Model'],
    recommendedFor: ['Marketing Directors', 'Founders', 'E-commerce Managers'],
    avgRoiIncrease: '100% Data Clarity'
  },
  {
    id: 'gtm',
    title: 'Google Tag Manager (GTM)',
    category: 'Search & Analytics',
    iconName: 'Code',
    shortDesc: 'Clean, asynchronous tag deployment for web analytics, ad pixels, and event triggers without slowing your site.',
    fullDesc: 'Streamline your marketing tech stack. We audit and migrate messy direct script tags into a organized GTM web & server container.',
    features: [
      'Web Container Clean-up & Variable Structuring',
      'Server-Side GTM Cloud Deployment',
      'Custom DataLayer Event Trigger Setup',
      'Third-Party Pixel Sanitization & Consent Mode v2',
      'Speed-Safe Script Asynchronous Loading'
    ],
    deliverables: ['DataLayer Architecture Spec', 'Consent Mode v2 Setup', 'Tag Health Audit'],
    recommendedFor: ['High-Traffic Websites', 'Enterprise Applications'],
    avgRoiIncrease: '3x Faster Page Speed'
  },
  {
    id: 'meta-pixel',
    title: 'Meta Pixel & Catalog Management',
    category: 'Paid Media',
    iconName: 'CheckCircle',
    shortDesc: 'Advanced pixel event mapping, dynamic product feed synchronization, and custom conversion events.',
    fullDesc: 'Ensure your Meta Pixel triggers custom params like product ID, category, cart value, and customer tier to fuel Meta’s AI ad delivery algorithm.',
    features: [
      'Advanced Matching Parameters Setup',
      'Dynamic Product Catalog Feed Optimization',
      'Custom Event Trigger Setup (Scroll, Time, Clicks)',
      'Domain Verification & Aggregated Event Measurement'
    ],
    deliverables: ['Event Diagnostics', 'Dynamic Catalog Sync', 'Pixel Health Check'],
    recommendedFor: ['Shopify Stores', 'WooCommerce', 'Custom Web Apps'],
    avgRoiIncrease: '+45% Match Quality'
  },
  {
    id: 'landing-pages',
    title: 'High-Converting Landing Pages',
    category: 'Web & Creative',
    iconName: 'Layout',
    shortDesc: 'Custom conversion-focused landing pages engineered for maximum opt-in and immediate sales velocity.',
    fullDesc: 'Stop sending paid ad traffic to generic homepages. We craft hyper-targeted landing pages built around psychological persuasion triggers and lightning-fast load times.',
    features: [
      'Conversion Psychology Wireframing',
      'High-Speed Responsive Next/React Development',
      'A/B Headline & Offer Testing Integration',
      'Dynamic Text Replacement for PPC Relevance',
      'CRM & Form Auto-Sync Integration'
    ],
    deliverables: ['Custom Landing Page', 'Copywriting Script', 'A/B Test Variant', 'CRM Hookup'],
    recommendedFor: ['PPC Campaigns', 'Product Launches', 'Lead Magnet Funnels'],
    avgRoiIncrease: '+180% Conv. Rate'
  },
  {
    id: 'web-design',
    title: 'Modern Web Design & UX',
    category: 'Web & Creative',
    iconName: 'Monitor',
    shortDesc: 'Award-winning digital experiences designed to elevate brand perception and drive organic conversions.',
    fullDesc: 'A premium website is your 24/7 digital salesperson. We blend modern aesthetic excellence with conversion rate optimization (CRO) principles to convert visitors into loyal clients.',
    features: [
      'Figma UX/UI Prototyping & Design Systems',
      'Mobile-First Responsive Web Development',
      'Interactive Micro-Animations & Motion Polish',
      'CMS Integration (Headless or WordPress/Shopify)',
      'WCAG Accessibility & Speed Optimization'
    ],
    deliverables: ['Figma Design Tokens', 'Full Website Codebase', 'SEO Ready Infrastructure'],
    recommendedFor: ['Rebranding Businesses', 'Scale-up Companies', 'Agencies'],
    avgRoiIncrease: '+250% User Engagement'
  },
  {
    id: 'video-editing',
    title: 'Performance Video Editing',
    category: 'Web & Creative',
    iconName: 'Video',
    shortDesc: 'Direct-response ad creative, reel hooks, motion graphics, and video sales letters (VSLs).',
    fullDesc: 'Video controls modern ad platforms. Our editors turn raw footage into high-impact direct response video ads with bold captions, kinetic text, and pattern-interrupt hooks.',
    features: [
      'Pattern-Interrupt First 3-Second Hooks',
      'Kinetic Typography & Dynamic Captions',
      'Sound Design & Audio Engineering',
      'Multi-Aspect Ratio Exporting (9:16, 1:1, 16:9)',
      'Rapid UGC Creative Iteration Packages'
    ],
    deliverables: ['5 Creative Hooks per Video', 'Full Edit & B-Roll Master', 'Subtitled Exports'],
    recommendedFor: ['Social Media Ads', 'YouTube Ads', 'Product Demos'],
    avgRoiIncrease: '+320% Video View Rate'
  },
  {
    id: 'youtube-marketing',
    title: 'YouTube Marketing & Growth',
    category: 'Paid Media',
    iconName: 'Youtube',
    shortDesc: 'In-Stream ads, channel SEO optimization, thumbnail engineering, and video funnel strategy.',
    fullDesc: 'Leverage the world’s second-largest search engine. We build YouTube Video Action campaigns and organic channel strategies that turn viewers into long-term subscribers and buyers.',
    features: [
      'YouTube Action Ads Setup & Targeting',
      'High CTR Thumbnail Design & A/B Testing',
      'Video Script Structure & Hook Formulas',
      'Channel SEO Keyword Tags & Description Silos',
      'End-Screen & Call-To-Action Overlay Funnels'
    ],
    deliverables: ['Channel Optimization Audit', 'Custom Thumbnails', 'Video Ad Strategy Spec'],
    recommendedFor: ['Coaches & Educators', 'Software / SaaS Brands', 'High-Ticket Services'],
    avgRoiIncrease: '+190% Brand Authority'
  }
];

export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    id: 'port-1',
    title: 'LuxeLiving E-commerce Scale',
    client: 'LuxeLiving Home & Decor',
    category: 'E-commerce',
    image: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1200&q=80',
    summary: 'Scaled a luxury furniture e-commerce brand from $40k/mo to $280k/mo in 6 months using Meta Catalog Ads & Search PMax.',
    metrics: [
      { label: 'ROAS', value: '4.8x' },
      { label: 'Monthly Revenue', value: '$280,000' },
      { label: 'CPA Reduction', value: '-38%' }
    ],
    tags: ['Meta Ads', 'Google Ads', 'GA4 CAPI', 'Shopify']
  },
  {
    id: 'port-2',
    title: 'Apex Prime Commercial Real Estate',
    client: 'Apex Group Austin',
    category: 'Real Estate',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80',
    summary: 'Generated over $14M in high-ticket real estate sales leads via targeted LinkedIn Ads and Google Search PPC.',
    metrics: [
      { label: 'Qualified Leads', value: '840+' },
      { label: 'Pipeline Generated', value: '$14.2M' },
      { label: 'Cost Per Lead', value: '$34' }
    ],
    tags: ['Google Ads', 'Landing Pages', 'HubSpot CRM']
  },
  {
    id: 'port-3',
    title: 'CloudOps B2B SaaS Growth Engine',
    client: 'CloudOps Tech',
    category: 'SaaS & Startups',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80',
    summary: 'Built intent-based SEO topical authority and Google Search Ads to double annual recurring revenue (ARR).',
    metrics: [
      { label: 'ARR Expansion', value: '+142%' },
      { label: 'Organic Traffic', value: '120,000/mo' },
      { label: 'Demo Bookings', value: '410/mo' }
    ],
    tags: ['Technical SEO', 'Content Hubs', 'LinkedIn Ads']
  },
  {
    id: 'port-4',
    title: 'Coastal Dentistry Patient Expansion',
    client: 'Coastal Dental Clinics',
    category: 'Local Services',
    image: 'https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=1200&q=80',
    summary: 'Multi-location local SEO and Google Business Profile optimization resulting in 3x booked appointments.',
    metrics: [
      { label: 'New Patients/Mo', value: '185+' },
      { label: 'Google Maps Rank', value: '#1 Local Pack' },
      { label: 'ROI', value: '620%' }
    ],
    tags: ['Local SEO', 'Google Ads', 'Call Tracking']
  },
  {
    id: 'port-5',
    title: 'ProGym Direct-To-Consumer App',
    client: 'ProGym Fitness App',
    category: 'E-commerce',
    image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1200&q=80',
    summary: 'Performance UGC video ads campaign on TikTok & Meta leading to 50k+ active app subscriptions.',
    metrics: [
      { label: 'App Installs', value: '52,000+' },
      { label: 'Trial Conv. Rate', value: '28.4%' },
      { label: 'CAC Reduction', value: '-42%' }
    ],
    tags: ['Meta Ads', 'Video Editing', 'UGC Ads']
  },
  {
    id: 'port-6',
    title: 'Veritas Legal High-Intent Lead Gen',
    client: 'Veritas Law Partners',
    category: 'B2B',
    image: 'https://images.unsplash.com/photo-1450133064473-71024230f91b?auto=format&fit=crop&w=1200&q=80',
    summary: 'High-converting legal consultation landing pages and Google Search PPC campaign with strict call tracking.',
    metrics: [
      { label: 'High-Value Leads', value: '230/mo' },
      { label: 'Retainer Revenue', value: '$850k+' },
      { label: 'Conv. Rate', value: '18.6%' }
    ],
    tags: ['Landing Pages', 'PPC Ads', 'Conversion Tracking']
  }
];

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'cs-1',
    title: 'How We Scaled E-Commerce Brand "Aura Botanicals" to $1.8M Revenue in 9 Months',
    client: 'Aura Botanicals',
    category: 'E-commerce',
    industry: 'Beauty & Skincare',
    image: 'https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=1200&q=80',
    problem: 'Aura Botanicals was burning budget on Meta ads with fragmented attribution, high CPMs, and a stagnant 1.4x ROAS after iOS 14 privacy changes.',
    strategy: 'Implemented Meta Conversions API (CAPI) server-side tracking, rebuilt custom UGC video ad funnels, and deployed Google Performance Max for high-intent search capture.',
    result: 'Tripled ROAS within 90 days while scaling monthly ad spend by 400% profitably.',
    roasGrowth: '+310%',
    leadGrowth: '+240%',
    revenueGrowth: '+$1.8M',
    duration: '9 Months',
    keyTactics: [
      'Server-side GTM & CAPI Tracking',
      'UGC Creative Hooks Testing',
      'Google Search PMax Campaign Consolidation',
      'Retention Email & SMS Auto-Funnels'
    ],
    testimonialQuote: "Expert Marketing Hub transformed our ad profitability overnight. The team understands direct-response mechanics better than any agency we’ve partnered with.",
    testimonialAuthor: 'Elena Vance, Founder & CEO'
  },
  {
    id: 'cs-2',
    title: 'Generating $9.5M in Luxury Condo Sales with Precision Meta & Google PPC',
    client: 'Skyline Heights Properties',
    category: 'Real Estate',
    industry: 'Luxury Residential',
    image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1200&q=80',
    problem: 'Traditional print and portal ads yielded low-quality inquiries, slow lead velocity, and high sales rep fatigue.',
    strategy: 'Designed a high-converting virtual tour landing page, geo-fenced HNW demographics on Meta, and captured active buyer searches via Google Ads.',
    result: '42 units sold within 5 months with a lead-to-tour conversion rate exceeding 32%.',
    roasGrowth: '5.4x ROI',
    leadGrowth: '+380%',
    revenueGrowth: '$9.5M Sold',
    duration: '5 Months',
    keyTactics: [
      '3D Interactive Landing Page',
      'High Net Worth Geo-Targeting',
      'Automated WhatsApp Inquiry Routing',
      'Google Search High-Intent PPC'
    ],
    testimonialQuote: "We closed out our luxury development two quarters ahead of schedule thanks to Expert Marketing Hub's precise digital funnel.",
    testimonialAuthor: 'Marcus Sterling, VP of Marketing'
  },
  {
    id: 'cs-3',
    title: 'From 5k to 150k Monthly Organic Visitors: The SaaS SEO Blueprint',
    client: 'DataFlow Systems',
    category: 'SaaS & Startups',
    industry: 'Developer Tools',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80',
    problem: 'Zero organic domain visibility; relying exclusively on costly software directory PPC leads with 8-month payback periods.',
    strategy: 'Executed technical SEO remediation, created 45 programmatic comparison topic clusters, and secured 85+ high-DR editorial backlinks.',
    result: '30x organic traffic growth in 12 months, dropping Customer Acquisition Cost by 65%.',
    roasGrowth: '-65% CAC',
    leadGrowth: '+620%',
    revenueGrowth: '+$3.2M ARR',
    duration: '12 Months',
    keyTactics: [
      'Technical Core Web Vitals Audit',
      'Programmatic Content Clusters',
      'Tier-1 Digital PR Link Outreach',
      'Interactive Free Developer Tool Calculators'
    ],
    testimonialQuote: "Our organic channel is now our #1 revenue driver. They engineered a moat around our brand search terms.",
    testimonialAuthor: 'Sarah Jenkins, Growth Director'
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't-1',
    clientName: 'Alexander Hayes',
    role: 'Founder & Managing Director',
    company: 'Apex E-commerce Holdings',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80',
    category: 'E-commerce',
    rating: 5,
    content: 'Working with Expert Marketing Hub has been a total game-changer. Their CAPI setup fixed our meta ad attribution, and we scaled from $50k to $300k/month in revenue with a healthy 4.2x ROAS.',
    verifiedMetric: '$300k/mo Revenue Scaled'
  },
  {
    id: 't-2',
    clientName: 'Rachel Miller',
    role: 'Chief Marketing Officer',
    company: 'Urban Nest Real Estate',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=300&q=80',
    category: 'Real Estate',
    rating: 5,
    content: 'The lead quality from their Google Ads and landing page campaign is unmatched. Every lead comes with full attribution and pre-qualified budget data. Best marketing investment we’ve made.',
    verifiedMetric: '840+ HNW Leads Generated'
  },
  {
    id: 't-3',
    clientName: 'David K. Vance',
    role: 'Co-Founder & CEO',
    company: 'SaaSMetrics Inc.',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80',
    category: 'SaaS & Startups',
    rating: 5,
    content: 'Their data-first approach to SEO and GA4 event modeling gave us total transparency into our pipeline. We went from ranking on page 3 to dominating the top 3 spots for our primary keywords.',
    verifiedMetric: '+210% Organic Traffic'
  },
  {
    id: 't-4',
    clientName: 'Dr. Michael Chen',
    role: 'Clinical Director',
    company: 'Precision Health Clinics',
    avatar: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=300&q=80',
    category: 'Local Services',
    rating: 5,
    content: 'Our phone lines are ringing constantly. Their local SEO and Google Maps optimization doubled our patient appointments in less than 90 days. Highly recommended!',
    verifiedMetric: '2x Patient Appointments'
  }
];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: 'post-1',
    title: 'The 2026 Meta Ads Playbook: How CAPI & Advantage+ Drive 4x+ ROAS',
    excerpt: 'Discover why standard browser pixels fail and how implementing server-side Meta CAPI unlocks hidden purchase data for maximum campaign ROI.',
    category: 'Paid Media',
    author: {
      name: 'Julian Vance',
      role: 'Head of Paid Media',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80'
    },
    date: 'July 18, 2026',
    readTime: '6 min read',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80',
    tags: ['Meta Ads', 'CAPI', 'E-commerce', 'ROAS'],
    content: `
## Why Browser Pixels Are Failing in 2026

With privacy regulations like GDPR/CCPA, iOS 14.5+ restrictions, and Safari ITP blocking third-party cookies, standard browser pixel tracking loses between 25% and 40% of conversion events. When Meta's ad algorithm lacks complete event data, it bids inefficiently, driving up Customer Acquisition Costs (CAC).

### The Solution: Server-Side Meta Conversions API (CAPI)

Server-side CAPI sends event data directly from your server (or Cloud GTM) to Meta's endpoint. Key benefits include:

1. **Higher Event Match Quality (EMQ):** Passing hashed email, phone, and IP data boosts EMQ scores above 8.5/10.
2. **Resilience Against Ad Blockers:** Browser extensions cannot block server-to-server HTTP API requests.
3. **Optimized Advantage+ Delivery:** Meta's machine learning models receive true purchase feedback, lowering cost-per-acquisition.

### Step-by-Step Implementation Strategy
- Deploy a Server-Side Google Tag Manager container.
- Match Deduplication Event IDs between browser pixel and CAPI.
- Test in Meta Events Manager using test_event_code.
    `
  },
  {
    id: 'post-2',
    title: 'GA4 Custom Attribution Models: Unlocking True Multi-Touch Customer Journeys',
    excerpt: 'Learn how to configure GA4 custom event tracking and Looker Studio executive dashboards to eliminate attribution guesswork.',
    category: 'Analytics',
    author: {
      name: 'Sophia Patel',
      role: 'Lead Analytics Architect',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80'
    },
    date: 'July 12, 2026',
    readTime: '8 min read',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80',
    tags: ['GA4', 'Looker Studio', 'Attribution', 'Data Analytics'],
    content: `
## Moving Beyond Last-Click Attribution

Last-click attribution credits 100% of a sale to the final touchpoint (often direct or brand search), penalizing top-of-funnel awareness campaigns like Meta UGC videos or YouTube Ads.

### Building Data-Driven Attribution in GA4
- **Custom Event Parameters:** Pass user parameters like \`plan_tier\`, \`lead_score\`, and \`checkout_step\`.
- **Looker Studio Executive Dashboards:** Combine Google Ads, Meta Ads, and GA4 into a single unified dashboard showing true blended CAC and MER (Marketing Efficiency Ratio).
    `
  },
  {
    id: 'post-3',
    title: '10 High-Converting Landing Page Elements That Double Conversion Rates',
    excerpt: 'An actionable design checklist covering pattern interrupts, social proof placement, directional cues, and speed optimization.',
    category: 'CRO & Design',
    author: {
      name: 'Marcus Thorne',
      role: 'Senior UX & CRO Specialist',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=200&q=80'
    },
    date: 'July 05, 2026',
    readTime: '5 min read',
    image: 'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=800&q=80',
    tags: ['Landing Pages', 'CRO', 'Web Design', 'Conversion Rate'],
    content: `
## The Psychology of Conversion Design

Visitors make a decision to stay or leave your landing page in less than 3 seconds. Here is our proven 10-point framework:

1. **Above-the-Fold Clarity:** Clear value proposition + single hyper-visible primary CTA button.
2. **Micro-Social Proof:** Place star ratings and trust badges right below the main hero CTA.
3. **Sub-1 Second Page Load:** Optimize image formats (WebP/AVIF) and eliminate blocking JavaScript.
4. **F-Pattern Visual Hierarchy:** Direct user eyes naturally from headline to benefit bullets to the form container.
    `
  }
];

export const FAQS: FaqItem[] = [
  {
    id: 'faq-1',
    category: 'General',
    question: 'How quickly can I expect results from my marketing campaigns?',
    answer: 'PPC campaigns (Google Ads & Meta Ads) typically start driving qualified leads and sales within 48 to 72 hours after launch. Organic SEO and Content Marketing build compounding authority over 3 to 6 months for sustainable page #1 rankings.'
  },
  {
    id: 'faq-2',
    category: 'Services',
    question: 'What ad budgets do you recommend for Google Ads & Meta Ads?',
    answer: 'We recommend a minimum initial ad spend of $2,000–$5,000/month to allow ad platform AI algorithms (such as Performance Max and Meta Advantage+) to gather sufficient conversion data for rapid optimization.'
  },
  {
    id: 'faq-3',
    category: 'Analytics',
    question: 'How do you solve attribution data loss caused by iOS 14+ and cookie blocks?',
    answer: 'We implement server-side Google Tag Manager and Meta Conversions API (CAPI). This routes conversion data directly from your server to the ad networks, restoring lost signal and ensuring 99%+ attribution accuracy.'
  },
  {
    id: 'faq-4',
    category: 'Contracts',
    question: 'Do you require long-term binding contracts?',
    answer: 'No long-term locks! We offer transparent month-to-month service retainers after an initial 90-day growth setup period because we rely on performance and ROI to earn your partnership every single month.'
  },
  {
    id: 'faq-5',
    category: 'Reporting',
    question: 'How often will I receive campaign performance reports?',
    answer: 'You receive access to a 24/7 live interactive Looker Studio dashboard tracking CAC, ROAS, and lead volume in real time. In addition, you get weekly email summaries and a monthly bi-weekly strategy review call with your dedicated account lead.'
  }
];

export const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Discover',
    tagline: 'Audit & Goal Alignment',
    desc: 'We analyze your current ad account history, tech stack, landing pages, and competitor positioning to identify low-hanging revenue opportunities.',
    deliverable: 'Complete 360° Digital Growth Audit & Opportunity Roadmap'
  },
  {
    step: '02',
    title: 'Research',
    tagline: 'Customer & Market Intelligence',
    desc: 'We map out high-buying-intent keywords, analyze competitor ad hooks, and segment high-value customer buyer personas.',
    deliverable: 'Audience Persona & Competitor Creative Matrix'
  },
  {
    step: '03',
    title: 'Strategy',
    tagline: 'Data-Backed Architecture',
    desc: 'We craft hyper-targeted funnels, server-side CAPI tracking specs, ad creative wireframes, and bid budget allocations.',
    deliverable: 'Full Campaign Blueprint & Funnel Architecture'
  },
  {
    step: '04',
    title: 'Launch',
    tagline: 'Precision Campaign Deployment',
    desc: 'We build high-converting landing pages, install pixel tracking, launch A/B ad creative variations, and initiate campaign bidding.',
    deliverable: 'Live Campaigns across Google, Meta, & SEO'
  },
  {
    step: '05',
    title: 'Optimize',
    tagline: 'Conversion Rate Tuning',
    desc: 'We monitor daily Quality Scores, filter non-converting keywords, optimize ad creative fatigue, and A/B test landing page elements.',
    deliverable: 'Weekly Optimization & A/B Testing Logs'
  },
  {
    step: '06',
    title: 'Scale',
    tagline: 'Budget & Channel Expansion',
    desc: 'Once target CPA and ROAS metrics are locked in, we systematically scale ad budgets and roll out secondary growth channels.',
    deliverable: 'Multi-Channel Scaling & ROAS Maximization'
  }
];
