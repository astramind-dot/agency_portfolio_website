export const siteConfig = {
  name: "Astramind",
  shortName: "ASTRA",
  description:
    "We design and build digital experiences that help ambitious businesses move forward.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://astramind.de",
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "",
  phone: process.env.NEXT_PUBLIC_CONTACT_PHONE ?? "",
  whatsappUrl:
    process.env.NEXT_PUBLIC_WHATSAPP_URL ??
    "https://wa.me/?text=Hi%20Astramind%2C%20I%27d%20like%20to%20talk%20about%20a%20project.",
  facebookMessengerUrl:
    process.env.NEXT_PUBLIC_FACEBOOK_MESSENGER_URL ?? "https://www.facebook.com/messages/",
  location: process.env.NEXT_PUBLIC_BUSINESS_LOCATION ?? "",
  navigation: [
    { label: "Services", href: "/services" },
    { label: "Work", href: "/portfolio" },
    { label: "Studio", href: "/about" },
    { label: "Videos", href: "/videos" },
  ],
  socialLinks: [] as { label: string; href: string }[],
} as const;

export type NavigationItem = (typeof siteConfig.navigation)[number];
