import { cacheLife, cacheTag } from "next/cache";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { WhatsAppFloat } from "@/components/layout/WhatsAppFloat";
import { getSiteSettings } from "@/lib/cms/repository";
import { buildSiteGraphJsonLd, serializeJsonLd } from "@/lib/seo";

async function SiteJsonLd() {
  "use cache";
  cacheLife("days");
  cacheTag("site");

  const settings = await getSiteSettings();
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: serializeJsonLd(buildSiteGraphJsonLd(settings)),
      }}
    />
  );
}

export default function PublicLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      <SiteJsonLd />
      <SiteHeader />
      <main className="flex-1">{children}</main>
      <SiteFooter />
      <WhatsAppFloat />
    </>
  );
}
