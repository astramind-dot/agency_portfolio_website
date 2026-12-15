export type PublishStatus = "DRAFT" | "PUBLISHED" | "ARCHIVED";

export type Service = {
  id: string;
  title: string;
  slug: string;
  category: string;
  summary: string;
  description: string;
  benefits: string[];
  icon: string;
  sortOrder: number;
  status: PublishStatus;
  seoTitle?: string;
  seoDescription?: string;
};

export type Project = {
  id: string;
  title: string;
  slug: string;
  category: string;
  summary: string;
  industry: string;
  challenge: string;
  solution: string;
  outcome: string;
  services: string[];
  tags: string[];
  coverStyle: string;
  sortOrder: number;
  status: PublishStatus;
  isConcept?: boolean;
};

export type Video = {
  id: string;
  slug: string;
  title: string;
  description: string;
  category: string;
  youtubeVideoId: string;
  publishedAt?: string;
  duration?: string;
  sortOrder: number;
  status: PublishStatus;
  isSample?: boolean;
};

export type Faq = {
  id: string;
  question: string;
  answer: string;
  sortOrder: number;
  status: PublishStatus;
};

export type ProcessStep = {
  number: string;
  title: string;
  description: string;
  note: string;
  sortOrder?: number;
  status?: PublishStatus;
};

export type Testimonial = {
  id: string;
  quote: string;
  personName: string;
  role: string;
  company: string;
  isSample?: boolean;
};

export type InquiryPayload = {
  name: string;
  email: string;
  service?: string;
  budget?: string;
  timeline?: string;
  message: string;
  privacyAccepted: boolean;
  source: string;
};

export type SiteSettings = {
  brandName: string;
  logoUrl?: string;
  logoAlt: string;
  footerIntro: string;
  email: string;
  phone: string;
  location: string;
  copyrightText: string;
  socialLinks: { label: string; href: string }[];
};
