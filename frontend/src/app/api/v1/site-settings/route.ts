import { NextRequest, NextResponse } from "next/server";
import { getDatabase } from "@/lib/mongodb";
import { siteConfig } from "@/config/site";

/**
 * GET /api/v1/site-settings
 * Public endpoint - Fetch site settings for frontend display
 */
export async function GET(request: NextRequest) {
  try {
    const db = await getDatabase();
    const settingsCollection = db.collection("site_settings");

    // Merge customization and agency_links documents, falling back to static siteConfig defaults if MongoDB is unreachable.
    const [agencyLinks, customization] = await Promise.all([
      settingsCollection.findOne({ _id: "agency_links" } as any),
      settingsCollection.findOne({ _id: "customization" } as any),
    ]);

    // Build site settings object
    const settings = {
      brandName: customization?.brandName || siteConfig.name,
      logoUrl: customization?.logoUrl || undefined,
      logoAlt: customization?.logoAlt || `${siteConfig.name} logo`,
      copyrightText:
        customization?.copyrightText ||
        `© ${siteConfig.name}. Made with intent.`,
      footerIntro:
        customization?.footerIntro ||
        "An independent digital studio bringing strategy, design and technology together.",
      email: customization?.email || siteConfig.email,
      phone: customization?.phone || siteConfig.phone,
      location: customization?.location || siteConfig.location,
      socialLinks: customization?.socialLinks || agencyLinks?.socialLinks || [],
      whatsappUrl:
        agencyLinks?.whatsappUrl || siteConfig.whatsappUrl,
      facebookMessengerUrl:
        agencyLinks?.facebookMessengerUrl ||
        siteConfig.facebookMessengerUrl,
    };

    return NextResponse.json({ settings }, { status: 200 });
  } catch (error) {
    console.error("Error fetching site settings:", error);
    // Return default settings on error
    return NextResponse.json(
      {
        settings: {
          brandName: siteConfig.name,
          logoAlt: `${siteConfig.name} logo`,
          copyrightText: `© ${siteConfig.name}. Made with intent.`,
          footerIntro:
            "An independent digital studio bringing strategy, design and technology together.",
          email: siteConfig.email,
          phone: siteConfig.phone,
          location: siteConfig.location,
          socialLinks: [],
          whatsappUrl: siteConfig.whatsappUrl,
          facebookMessengerUrl: siteConfig.facebookMessengerUrl,
        },
      },
      { status: 200 }
    );
  }
}
