import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import JsonLd from "@/components/JsonLd";
import { Star } from "@/components/Art";
import { getGuide, guides, headingId, type GuideSection } from "@/lib/guides";
import { articleSchema, faqSchema, guideBreadcrumbSchema } from "@/lib/schema";
import { site, whatsappUrl } from "@/lib/site";

interface Props {
  params: { slug: string };
}

export const dynamicParams = false;

export function generateStaticParams() {
  return guides.map((g) => ({ slug: g.slug }));
}

const shareImage = {
  url: "/opengraph-image.png",
  width: 1200,
  height: 630,
  alt: `${site.name}: website and app developers in Nairobi, Kenya`,
};

export function generateMetadata({ params }: Props): Metadata {
  const guide = getGuide(params.slug);
  if (!guide) return {};
  const path = `/guides/${guide.slug}`;
  return {
    title: guide.metaTitle,
    description: guide.metaDescription,
    alternates: { canonical: path },
    openGraph: {
      title: `${guide.metaTitle} | PragDev`,
      description: guide.metaDescription,
      url: path,
      type: "article",
      siteName: site.name,
      locale: "en_KE",
      publishedTime: guide.published,
      modifiedTime: guide.updated,
      images: [shareImage],
    },
    twitter: { card: "summary_large_image", images: [shareImage] },
  };
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}

function Section({ s }: { s: GuideSection }) {
  const List = s.ordered ? "ol" : "ul";
  return (
    <section id={headingId(s.heading)} className="scroll-mt-28">
      <h2 className="mb-5 text-[1.7rem] font-normal leading-[1.2] tracking-[-0.03em] md:text-[2rem]">{s.heading}</h2>
      {s.paragraphs?.map((p) => (
        <p key={p} className="mb-4 font-light leading-[1.85] text-ink-muted">
          {p}
        </p>
      ))}
      {s.list && (
        <List className={`mb-4 flex flex-col gap-2.5 pl-0 ${s.ordered ? "list-decimal pl-6" : "list-none"}`}>
          {s.list.map((item) => (
            <li key={item} className={`font-light leading-[1.7] text-ink-muted ${s.ordered ? "pl-1" : "flex gap-3"}`}>
              {!s.ordered && <Star className="mt-[0.45em] h-3 w-3 flex-shrink-0 text-orange" />}
              <span>{item}</span>
            </li>
          ))}
        </List>
      )}
      {s.table && (
        <div className="overflow-x-auto rounded-2xl border border-ink/10">
          <table className="w-full min-w-[560px] border-collapse text-left text-[0.92rem]">
            <caption className="sr-only">{s.table.caption}</caption>
            <thead className="bg-ink text-cream">
              <tr>
                {s.table.head.map((h, i) => (
                  <th key={i} scope="col" className="px-4 py-3 font-medium">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {s.table.rows.map((row) => (
                <tr key={row[0]} className="border-t border-ink/10 even:bg-cream-2">
                  {row.map((cell, i) =>
                    i === 0 ? (
                      <th key={i} scope="row" className="px-4 py-3 font-medium text-ink">
                        {cell}
                      </th>
                    ) : (
                      <td key={i} className="px-4 py-3 font-light text-ink-muted">
                        {cell}
                      </td>
                    ),
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}

export default function GuidePage({ params }: Props) {
  const guide = getGuide(params.slug);
  if (!guide) notFound();

  const message = `Hi PragDev! I read your guide "${guide.title}" and I'd like to discuss a project.`;

  return (
    <main className="overflow-x-clip">
      <JsonLd data={articleSchema(guide)} />
      <JsonLd data={guideBreadcrumbSchema(guide)} />
      <JsonLd data={faqSchema(guide.faqs)} />

      <section className="glow-top px-6 pb-20 pt-[128px] md:px-10 md:pt-[150px]">
        <div className="mx-auto max-w-[860px]">
          <nav aria-label="Breadcrumb" className="mb-8">
            <ol className="flex list-none flex-wrap gap-2 text-[0.85rem] text-cream/70">
              <li>
                <Link href="/" className="hover:text-lime">Home</Link>
              </li>
              <li aria-hidden>/</li>
              <li>
                <Link href="/guides" className="hover:text-lime">Guides</Link>
              </li>
            </ol>
          </nav>
          <h1
            className="font-display font-normal leading-[1.1] tracking-[-0.035em]"
            style={{ fontSize: "clamp(2.2rem, 5vw, 4rem)" }}
          >
            {guide.title}
          </h1>
          <p className="mt-6 text-[0.85rem] text-cream/65">
            By {site.name}, Nairobi · Updated <time dateTime={guide.updated}>{formatDate(guide.updated)}</time>
          </p>
          <div className="mt-8 rounded-2xl border border-lime/25 bg-white/[0.04] p-6 md:p-7">
            <p className="eyebrow mb-3 text-lime">The short answer</p>
            <p className="text-[1.08rem] font-light leading-[1.75] text-cream/85">{guide.summary}</p>
          </div>
        </div>
      </section>

      <section className="bg-cream px-6 py-20 text-ink md:px-10">
        <div className="mx-auto max-w-[860px]">
          <nav aria-label="On this page" className="mb-14 rounded-2xl border border-ink/10 p-6">
            <p className="mb-3 text-[0.9rem] font-medium">On this page</p>
            <ol className="flex list-decimal flex-col gap-1.5 pl-5 text-[0.92rem]">
              {guide.sections.map((s) => (
                <li key={s.heading}>
                  <a href={`#${headingId(s.heading)}`} className="text-ink-muted underline underline-offset-4 hover:text-ink">
                    {s.heading}
                  </a>
                </li>
              ))}
              <li>
                <a href="#faq" className="text-ink-muted underline underline-offset-4 hover:text-ink">
                  Frequently asked questions
                </a>
              </li>
            </ol>
          </nav>

          <div className="flex flex-col gap-14">
            {guide.sections.map((s) => (
              <Section key={s.heading} s={s} />
            ))}

            <section id="faq" className="scroll-mt-28">
              <h2 className="mb-6 text-[1.7rem] font-normal tracking-[-0.03em] md:text-[2rem]">Frequently asked questions</h2>
              <div className="flex flex-col gap-4">
                {guide.faqs.map((f) => (
                  <div key={f.question} className="rounded-2xl border border-ink/10 bg-cream-2 p-6">
                    <h3 className="mb-2 text-[1.1rem] font-medium tracking-[-0.02em]">{f.question}</h3>
                    <p className="font-light leading-[1.8] text-ink-muted">{f.answer}</p>
                  </div>
                ))}
              </div>
            </section>
          </div>
        </div>
      </section>

      <section className="bg-ink px-6 py-24 md:px-10">
        <div className="mx-auto max-w-[1240px] rounded-3xl bg-[#c73400] p-9 md:p-14">
          <h2 className="section-title mb-4 text-white">Talk to a developer in Nairobi.</h2>
          <p className="mb-8 max-w-[560px] font-light leading-[1.7] text-white/90">
            Tell us what you want to build and we will recommend the simplest option that works for your business.
          </p>
          <Link href={whatsappUrl(message)} target="_blank" rel="noopener noreferrer" className="btn-white mb-10">
            Start on WhatsApp ↗
          </Link>
          <p className="mb-3 text-[0.92rem] font-medium text-white">Related pages:</p>
          <ul className="flex list-none flex-wrap gap-x-6 gap-y-2">
            {guide.related.map((r) => (
              <li key={r.href}>
                <Link href={r.href} className="text-[0.92rem] text-white underline underline-offset-4 hover:opacity-80">
                  {r.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </main>
  );
}
