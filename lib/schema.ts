import type { Faq } from "./faqs";
import type { Guide } from "./guides";
import { servicePages, type ServicePage } from "./services";
import { SITE_URL, site } from "./site";

const ORG_ID = `${SITE_URL}/#organization`;

// Deliberately no Review or AggregateRating: Google treats reviews a business
// publishes about itself as ineligible for star results.
export function organizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "@id": ORG_ID,
    name: site.name,
    // The old name stays here so search engines connect it to the new one
    alternateName: [site.shortName, "PragDev Softwares"],
    description: site.summary,
    url: SITE_URL,
    logo: `${SITE_URL}${site.logo}`,
    image: `${SITE_URL}${site.logo}`,
    email: site.email,
    telephone: site.phone,
    address: {
      "@type": "PostalAddress",
      addressLocality: site.city,
      addressCountry: site.countryCode,
    },
    areaServed: [
      { "@type": "Country", name: site.country },
      { "@type": "AdministrativeArea", name: "East Africa" },
      { "@type": "Continent", name: "Africa" },
    ],
    knowsAbout: [
      "Website development",
      "Web design",
      "Mobile app development",
      "Web application development",
      "UI/UX design",
      "Technical SEO",
      "Web accessibility",
      "React",
      "Next.js",
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Website and app development services",
      itemListElement: servicePages.map((s) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: s.name,
          url: `${SITE_URL}/services/${s.slug}`,
        },
      })),
    },
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "sales",
      telephone: site.phone,
      email: site.email,
      availableLanguage: ["English"],
    },
  };
}

export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    url: SITE_URL,
    name: site.name,
    publisher: { "@id": ORG_ID },
  };
}

export function faqSchema(faqs: Faq[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };
}

export function serviceSchema(service: ServicePage, path: string) {
  const area = service.areaServed ?? { type: "Country", name: site.country };
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.name,
    serviceType: service.name,
    description: service.answer,
    url: `${SITE_URL}${path}`,
    provider: { "@id": ORG_ID },
    areaServed: { "@type": area.type, name: area.name },
  };
}

export function breadcrumbSchema(service: ServicePage, path: string) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      {
        "@type": "ListItem",
        position: 2,
        name: service.name,
        item: `${SITE_URL}${path}`,
      },
    ],
  };
}

export function articleSchema(guide: Guide) {
  const url = `${SITE_URL}/guides/${guide.slug}`;
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: guide.title,
    description: guide.metaDescription,
    url,
    mainEntityOfPage: url,
    datePublished: guide.published,
    dateModified: guide.updated,
    inLanguage: "en-KE",
    image: `${SITE_URL}/opengraph-image.png`,
    author: { "@id": ORG_ID },
    publisher: { "@id": ORG_ID },
  };
}

export function guideBreadcrumbSchema(guide?: Guide) {
  const items = [
    { name: "Home", item: SITE_URL },
    { name: "Guides", item: `${SITE_URL}/guides` },
    ...(guide ? [{ name: guide.title, item: `${SITE_URL}/guides/${guide.slug}` }] : []),
  ];
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({ "@type": "ListItem", position: i + 1, ...it })),
  };
}
