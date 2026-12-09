# PragDev Software — Next.js Website

A modern, high-converting website for PragDev Software built with:

- **Next.js 14** (App Router)
- **TypeScript**
- **Tailwind CSS v3**
- **next/font** (Outfit, Caveat — zero layout shift)

---

## 🚀 Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Run the dev server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

### 3. Build for production

```bash
npm run build
npm start
```

---

## 📁 Project Structure

```
pragdev/
├── app/
│   ├── globals.css        # Tailwind base + custom animations
│   ├── layout.tsx         # Root layout with fonts & metadata
│   └── page.tsx           # Home page — assembles all sections
├── components/
│   ├── Nav.tsx            # Sticky nav + mobile hamburger
│   ├── Hero.tsx           # Full-screen hero section
│   ├── Art.tsx            # Star, swoosh and device artwork drawn in code
│   ├── Choose.tsx         # Websites vs apps cards
│   ├── About.tsx          # About + animated counters
│   ├── Services.tsx       # Editorial numbered service list
│   ├── WhyUs.tsx          # Why choose us split layout
│   ├── Portfolio.tsx      # Bento grid portfolio
│   ├── Process.tsx        # 6-step process (forest green bg)
│   ├── Testimonials.tsx   # Pull-quote testimonials layout
│   ├── CTA.tsx            # Full-bleed orange CTA banner
│   ├── Contact.tsx        # Contact form + info
│   ├── Footer.tsx         # Footer with columns + socials
│   └── ScrollRevealProvider.tsx  # IntersectionObserver reveal
├── hooks/
│   └── useScrollReveal.ts # Scroll-triggered reveal hook
├── tailwind.config.ts     # Custom tokens (colors, fonts, animations)
├── tsconfig.json
└── next.config.ts
```

---

## 🎨 Design System

| Token | Value |
|-------|-------|
| `cream` | `#F2EDE3` |
| `ink` | `#0F0D09` |
| `orange` | `#E8400C` |
| `lime` | `#A3FF00` |
| `forest` | `#0D2A1A` |
| `font-display` / `font-body` | Outfit (sans) |
| `font-script` | Caveat (handwritten accent) |

---

## ✏️ Customisation

- **Contact details** → `components/Contact.tsx` — update email, phone, location
- **Portfolio projects** → `components/Portfolio.tsx` — edit the `projects` array
- **Testimonials** → `components/Testimonials.tsx` — edit the `testimonials` array
- **Services** → `components/Services.tsx` — edit the `services` array
- **Colors** → `tailwind.config.ts` → `theme.extend.colors`
- **Fonts** → `app/layout.tsx` — swap `next/font/google` imports

---

## 🔎 SEO

- **Domain** → set `NEXT_PUBLIC_SITE_URL` in production (defaults to `https://pragdev.vercel.app`). Canonicals, the sitemap and structured data all use it.
- **Business facts** → `lib/site.ts`
- **Service pages** → `lib/services.ts` (each entry becomes `/services/<slug>`)
- **Location pages** → `lib/locations.ts` (each entry becomes `/<slug>`; keep their content genuinely different)
- **Homepage FAQs** → `lib/faqs.ts`
- **Guides** → `lib/guides.ts` (each entry becomes `/guides/<slug>`; set `updated` when you change one)
- **After content changes** → update `CONTENT_UPDATED` in `lib/site.ts`
- **Google Analytics** → the ID `G-P9PTFE7ZHT` is in `components/GoogleAnalytics.tsx` and loads only on Vercel production deploys. `NEXT_PUBLIC_GA_ID` overrides it. Without either, no tag loads and the privacy page's analytics section is hidden.
- **Search Console** → the HTML-tag verification code is in `app/layout.tsx` (`NEXT_PUBLIC_GSC_VERIFICATION` overrides it). Don't remove it, or the property loses verification.
- Both overrides are read at build time, so redeploy after setting them.

---

## 🌐 Deployment

Deploy instantly to [Vercel](https://vercel.com):

```bash
npm i -g vercel
vercel
```

Or push to GitHub and connect to Vercel via their dashboard for automatic deployments.
