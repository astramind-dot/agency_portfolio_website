// API-specific types for backend

export interface ApiResponse<T = unknown> {
  success: boolean;
  message?: string;
  data?: T;
}

export interface AgencyLinks {
  whatsappUrl: string;
  facebookMessengerUrl: string;
  socialLinks: Array<{ label: string; href: string }>;
}

export interface CustomizationSettings {
  // Site branding/watermark
  brandName: string;
  logoUrl?: string;
  logoAlt: string;
  copyrightText: string;
  footerIntro: string;
  
  // Contact information
  email: string;
  phone: string;
  location: string;
  
  // Social links (also managed via agency-links endpoint)
  socialLinks: Array<{ label: string; href: string }>;
}
