import type { Metadata } from "next";
import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import { guides } from "@/lib/guides";
import { guideBreadcrumbSchema } from "@/lib/schema";
import { SITE_URL } from "@/lib/site";

const description =
  "Straight answers for Kenyan businesses planning a website or app: choosing a developer, what affects the cost, builders versus custom sites, and more.";

export const metadata: Metadata = {
  title: "Website & App Guides for Kenyan Businesses",
  description,
  alternates: { canonical: "/guides" },
  openGraph: {
    title: "Website & App Guides for Kenyan Businesses | PragDev",
    description,
    url: "/guides",
    images: [{ url: "/opengraph-image.png", width: 1200, height: 630 }],
  },
};

export default function GuidesIndex() {
  const list = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListElement: guides.map((g, i) => ({
      "@type": "ListItem",
      position: i + 1,
      url: `${SITE_URL}/guides/${g.slug}`,
      name: g.title,
    })),
  };

  return (
    <main className="overflow-x-clip">
      <JsonLd data={guideBreadcrumbSchema()} />
      <JsonLd data={list} />
      <section className="glow-top px-6 pb-24 pt-[128px] md:px-10 md:pt-[150px]">
        <div className="mx-auto max-w-[1040px]">
          <p className="eyebrow mb-6 text-lime">Guides</p>
          <h1
            className="font-display font-normal leading-[1.08] tracking-[-0.035em]"
            style={{ fontSize: "clamp(2.4rem, 5.5vw, 4.6rem)" }}
          >
            Website and app guides for Kenyan businesses
          </h1>
          <p className="mt-6 max-w-[640px] text-[1.05rem] font-light leading-[1.75] text-cream/75">{description}</p>

          <ul className="mt-14 grid list-none grid-cols-1 gap-4 md:grid-cols-2">
            {guides.map((g) => (
              <li key={g.slug}>
                <Link
                  href={`/guides/${g.slug}`}
                  className="card-dark flex h-full flex-col p-7 transition-transform duration-300 hover:-translate-y-1"
                >
                  <h2 className="text-[1.35rem] font-normal leading-[1.25] tracking-[-0.025em]">{g.title}</h2>
                  <p className="mt-3 flex-1 text-[0.9rem] font-light leading-[1.7] text-cream/70">{g.metaDescription}</p>
                  <span className="mt-5 text-[0.88rem] text-lime">Read the guide →</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </main>
  );
}
