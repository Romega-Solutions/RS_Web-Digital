import type { Metadata } from "next";
import { FractionalSalesPage } from "@/components/organisms/fractional-sales/FractionalSalesPage";
import { SiteFooter } from "@/components/organisms/layout/SiteFooter";
import { SiteHeader } from "@/components/organisms/layout/SiteHeader";
import { JsonLd } from "@/components/seo/JsonLd";
import { MainTemplate } from "@/components/templates/MainTemplate";
import { fractionalSalesHeadline } from "@/components/organisms/fractional-sales/fractionalSalesData";
import { absoluteUrl, createBreadcrumbSchema, createMetadata } from "@/lib/seo";

export const metadata: Metadata = createMetadata({
  title: "Fractional Sales & Business Development",
  description: fractionalSalesHeadline,
  path: "/fractional-sales",
  keywords: [
    "fractional sales",
    "fractional business development",
    "semiconductor sales",
    "AI infrastructure",
    "photonics",
    "U.S. market entry",
  ],
});

export default function FractionalSalesRoute() {
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      createBreadcrumbSchema([
        { name: "Home", path: "/" },
        { name: "Fractional Sales & Business Development", path: "/fractional-sales" },
      ]),
      {
        "@type": "Service",
        "@id": absoluteUrl("/fractional-sales#service"),
        name: "Fractional U.S. Sales & Business Development",
        serviceType: "Fractional sales and business development",
        description: fractionalSalesHeadline,
        url: absoluteUrl("/fractional-sales"),
        provider: { "@id": absoluteUrl("/#organization") },
        areaServed: { "@type": "Country", name: "United States" },
        offers: [
          { "@type": "Offer", name: "Cold Outreach", price: "1000", priceCurrency: "USD" },
          { "@type": "Offer", name: "Cold + Warm Outreach", price: "3000", priceCurrency: "USD" },
          { "@type": "Offer", name: "Strategic Growth", price: "5000", priceCurrency: "USD" },
        ],
      },
    ],
  };

  return (
    <MainTemplate
      jsonLd={<JsonLd id="fractional-sales-structured-data" data={structuredData} />}
      header={<SiteHeader activeItem="Fractional Sales" />}
      footer={<SiteFooter />}
      shellVariant="hero"
    >
      <FractionalSalesPage />
    </MainTemplate>
  );
}
