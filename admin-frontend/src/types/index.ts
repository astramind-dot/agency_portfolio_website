export type PublishStatus = "DRAFT" | "PUBLISHED" | "ARCHIVED";

export type Project = {
  id: string;
  title: string;
  category: string;
  summary: string;
  coverStyle: string;
  sortOrder: number;
  status: PublishStatus;
  isConcept?: boolean;
  websiteUrl?: string;
  imageUrl?: string;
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

export type SocialLink = {
  label: string;
  href: string;
};

export type AgencyLinks = {
  whatsappUrl: string;
  facebookMessengerUrl: string;
  socialLinks: SocialLink[];
};

export type Customization = {
  brandName: string;
  logoUrl: string;
  logoAlt: string;
  copyrightText: string;
  footerIntro: string;
  email: string;
  phone: string;
  location: string;
  socialLinks: SocialLink[];
};

export type ApiResponse<T> = {
  success: boolean;
  message?: string;
  data?: T;
};
