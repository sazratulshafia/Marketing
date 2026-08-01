export interface ServiceItem {
  id: string;
  title: string;
  category: 'Paid Media' | 'Search & Analytics' | 'Web & Creative';
  iconName: string;
  shortDesc: string;
  fullDesc: string;
  features: string[];
  deliverables: string[];
  recommendedFor: string[];
  avgRoiIncrease: string;
}

export interface PortfolioItem {
  id: string;
  title: string;
  client: string;
  category: 'E-commerce' | 'Real Estate' | 'Local Services' | 'SaaS & Startups' | 'B2B';
  image: string;
  summary: string;
  metrics: { label: string; value: string }[];
  tags: string[];
}

export interface CaseStudy {
  id: string;
  title: string;
  client: string;
  category: string;
  industry: string;
  image: string;
  problem: string;
  strategy: string;
  result: string;
  roasGrowth: string;
  leadGrowth: string;
  revenueGrowth: string;
  duration: string;
  keyTactics: string[];
  testimonialQuote?: string;
  testimonialAuthor?: string;
}

export interface Testimonial {
  id: string;
  clientName: string;
  role: string;
  company: string;
  avatar: string;
  category: string;
  rating: number;
  content: string;
  verifiedMetric: string;
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  category: string;
  author: {
    name: string;
    role: string;
    avatar: string;
  };
  date: string;
  readTime: string;
  image: string;
  tags: string[];
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  category: string;
}

export interface ConsultationFormData {
  name: string;
  email: string;
  phone: string;
  website: string;
  businessType: string;
  monthlyAdSpend: string;
  primaryGoal: string;
  preferredDate: string;
  preferredTime: string;
  notes: string;
}
