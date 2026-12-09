import type { Metadata } from "next";
import Link from "next/link";
import { GA_ID } from "@/components/GoogleAnalytics";
import { site } from "@/lib/site";

// Data protection policy, published under regulation 23 of Kenya's Data
// Protection (General) Regulations, 2021. Source of truth for the wording:
// company/privacy-notice.md in the PragDev OS repository. Keep them identical.
const PRIVACY_UPDATED = GA_ID ? "9 December 2026" : "1 December 2026";

export const metadata: Metadata = {
  title: "Privacy and Data Protection Policy",
  description:
    "How PragDev Software collects, uses and protects personal data, and your rights under Kenya's Data Protection Act, 2019.",
  alternates: { canonical: "/privacy" },
};

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mt-12">
      <h2 className="text-[1.45rem] font-normal tracking-[-0.02em] text-cream">{title}</h2>
      <div className="mt-4 space-y-4 text-[1rem] font-light leading-[1.8] text-cream/75">{children}</div>
    </section>
  );
}

export default function PrivacyPage() {
  return (
    <main className="overflow-x-clip">
      <section className="glow-top px-6 pb-10 pt-[128px] md:px-10 md:pt-[150px]">
        <div className="mx-auto max-w-[820px]">
          <nav aria-label="Breadcrumb" className="mb-8">
            <ol className="flex list-none flex-wrap gap-2 text-[0.85rem] text-cream/70">
              <li>
                <Link href="/" className="transition-colors duration-200 hover:text-lime">
                  Home
                </Link>
              </li>
              <li aria-hidden>/</li>
              <li aria-current="page">Privacy</li>
            </ol>
          </nav>
          <p className="eyebrow mb-6 text-lime">Data protection</p>
          <h1
            className="font-display font-normal leading-[1.08] tracking-[-0.035em]"
            style={{ fontSize: "clamp(2.2rem, 5vw, 4rem)" }}
          >
            Privacy and Data Protection Policy
          </h1>
          <p className="mt-6 text-[0.95rem] text-cream/60">Last updated: {PRIVACY_UPDATED}</p>
        </div>
      </section>

      <article className="px-6 pb-24 md:px-10">
        <div className="mx-auto max-w-[820px]">
          <p className="text-[1.05rem] font-light leading-[1.8] text-cream/80">
            PragDev Software (&ldquo;PragDev&rdquo;, &ldquo;we&rdquo;) builds websites, online shops, business
            software and automation for Kenyan businesses. This policy explains what personal data we hold, why, and
            your rights under Kenya&rsquo;s Data Protection Act, 2019.
          </p>

          <Section title="Who we are">
            <p>
              PragDev Software, {site.city}, {site.country}. Contact for data protection:{" "}
              <a href={`mailto:${site.email}`} className="text-lime hover:underline">
                {site.email}
              </a>
              ,{" "}
              <a href={`tel:${site.phone}`} className="text-lime hover:underline">
                {site.phoneDisplay}
              </a>
              .
            </p>
          </Section>

          <Section title="What we collect, and where from">
            <p>
              When we look for businesses that might benefit from our services, we use <strong className="font-normal text-cream">information the business has made public</strong>: business name, location, website, public business contact details, and what is visible on the business&rsquo;s own website or public listings.
            </p>
            <p>
              Sometimes that includes a person&rsquo;s details, such as an owner&rsquo;s name or a business phone number
              that is also personal. We collect only what we need to contact the business, and we do{" "}
              <strong className="font-normal text-cream">not</strong> collect sensitive personal data.
            </p>
          </Section>

          <Section title="Why we use it, and on what basis">
            <ul className="list-disc space-y-2 pl-6">
              <li>
                To find businesses that may need our services, and to decide whether to contact them. Basis: our{" "}
                <strong className="font-normal text-cream">legitimate interest</strong> in finding business clients,
                limited to public business information.
              </li>
              <li>
                To send <strong className="font-normal text-cream">one</strong> first message asking whether you would
                like to hear from us. We send further messages <strong className="font-normal text-cream">only if you say yes</strong>. Your reply is your consent.
              </li>
              <li>Every message says who we are and how to opt out.</li>
            </ul>
          </Section>

          <Section title="Opting out and your rights">
            <p>You can, free of charge:</p>
            <ul className="list-disc space-y-2 pl-6">
              <li>
                <strong className="font-normal text-cream">opt out</strong> of any contact from us: reply{" "}
                <strong className="font-normal text-cream">STOP</strong> to our message, or contact us. We stop at once
                and keep only a minimal &ldquo;do not contact&rdquo; record (a one-way fingerprint, not your details) so
                we never contact you again;
              </li>
              <li>
                <strong className="font-normal text-cream">ask what we hold</strong> about you; we reply within{" "}
                <strong className="font-normal text-cream">7 days</strong>;
              </li>
              <li>
                <strong className="font-normal text-cream">ask us to correct or delete</strong> your data; we act within{" "}
                <strong className="font-normal text-cream">14 days</strong>;
              </li>
              <li>
                <strong className="font-normal text-cream">object</strong> to how we use your data;
              </li>
              <li>
                <strong className="font-normal text-cream">complain</strong> to the Office of the Data Protection
                Commissioner (
                <a href="https://www.odpc.go.ke" className="text-lime hover:underline" rel="noopener noreferrer" target="_blank">
                  www.odpc.go.ke
                </a>
                ).
              </li>
            </ul>
          </Section>

          <Section title="How long we keep it">
            <p>
              We keep prospect information for <strong className="font-normal text-cream">12 months</strong> after the
              last meaningful business interaction. After that it is erased (redacted), except where we must keep a
              record by law or to honour a &ldquo;do not contact&rdquo; request. Information about active discussions is
              kept while they are ongoing.
            </p>
          </Section>

          <Section title="Who processes it, and where">
            <ul className="list-disc space-y-2 pl-6">
              <li>
                Our database is hosted by <strong className="font-normal text-cream">Supabase</strong> in the{" "}
                <strong className="font-normal text-cream">European Union</strong>, which is protected by the EU&rsquo;s
                GDPR, under Supabase&rsquo;s data processing agreement, which includes the EU standard contractual
                clauses.
              </li>
              <li>
                No AI service processes your data yet. If one is added, this policy will name it, where it processes
                data, and the safeguards.
              </li>
              <li>
                We do <strong className="font-normal text-cream">not</strong> sell or share your data with third parties
                for marketing.
              </li>
            </ul>
          </Section>

          {GA_ID && (
            <Section title="Website analytics and cookies">
              <p>
                This website uses <strong className="font-normal text-cream">Google Analytics</strong> to count visits
                and see which pages are useful. It sets cookies in your browser and records things like the pages you
                view, how you reached the site, your device and browser type, and your approximate location (country or
                city). It does not record your name, email or phone number, and Google Analytics does not store IP
                addresses.
              </p>
              <p>
                Basis: our <strong className="font-normal text-cream">legitimate interest</strong> in understanding how
                the website is used so we can improve it. Google processes this data, including outside Kenya, under
                its data processing terms, and it is kept for no longer than 14 months.
              </p>
              <p>
                To opt out, block cookies in your browser settings or install Google&rsquo;s{" "}
                <a
                  href="https://tools.google.com/dlpage/gaoptout"
                  className="text-lime hover:underline"
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  Analytics opt-out add-on
                </a>
                . The website works the same without them.
              </p>
            </Section>
          )}

          <Section title="How we protect it">
            <p>
              Encryption in transit and at rest; access limited to the founder, with multi-factor authentication;
              automated tools that cannot read or change the database except through a few restricted functions; and no
              message is ever sent automatically.
            </p>
          </Section>

          <Section title="Changes">
            <p>We update this policy when our practices change. The date at the top shows the latest version.</p>
          </Section>
        </div>
      </article>
    </main>
  );
}
