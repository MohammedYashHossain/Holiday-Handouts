import { siteConfig } from "@/data/site";

export function JsonLd() {
  const payload = {
    ...siteConfig.organizationJsonLd,
    url: siteConfig.url,
    email: siteConfig.email,
    sameAs: [siteConfig.instagramUrl],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(payload) }}
    />
  );
}
