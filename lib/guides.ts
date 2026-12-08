import type { Faq } from "./faqs";

// Long-form answers to the questions people ask before hiring a developer.
// Each guide opens with a short direct answer so search engines and AI
// assistants can quote it, then goes into detail.

export interface GuideSection {
  heading: string;
  paragraphs?: string[];
  list?: string[];
  ordered?: boolean;
  table?: { caption: string; head: string[]; rows: string[][] };
}

export interface Guide {
  slug: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  summary: string;
  published: string;
  updated: string;
  sections: GuideSection[];
  faqs: Faq[];
  related: { href: string; label: string }[];
}

export const guides: Guide[] = [
  {
    slug: "how-to-choose-a-website-developer-in-kenya",
    title: "How to choose a website developer in Kenya",
    metaTitle: "Choosing a Website Developer in Kenya: Checklist",
    metaDescription:
      "A checklist for hiring a website developer in Kenya: questions to ask, what to check in their work, who owns your domain and code, and red flags.",
    summary:
      "Choose a website developer in Kenya by checking live work they have built, asking who will own the domain, hosting and code, getting a written scope with a timeline, and confirming what support you get after launch. A good developer explains these clearly before you pay anything.",
    published: "2026-12-08",
    updated: "2026-12-08",
    sections: [
      {
        heading: "Start with what the website must do",
        paragraphs: [
          "Before you contact anyone, write down the one or two things the website must achieve. For most Kenyan businesses that is getting enquiries on WhatsApp or phone, showing up on Google when people search for the service, and looking trustworthy on a phone.",
          "This short brief lets you compare developers fairly, because each one is quoting for the same job. It also shows you quickly which developers ask about your goals and which only talk about design.",
        ],
      },
      {
        heading: "Look at live websites, not screenshots",
        paragraphs: [
          "Ask for links to websites the developer has built and open them on your own phone. Most of your visitors will arrive on a phone, often on mobile data, so this is the test that matters.",
        ],
        list: [
          "Does the page load quickly on mobile data?",
          "Is the text easy to read without zooming?",
          "Can you find the phone number or WhatsApp button within a few seconds?",
          "Do the websites look different from each other, or is every client on the same template?",
          "Are the businesses real, and can you contact one of them?",
        ],
      },
      {
        heading: "Ask who will own the domain, hosting and code",
        paragraphs: [
          "This is the question most business owners forget, and the one that causes the most trouble later. Your .co.ke or .com domain should be registered in your business name, with login details you hold. You should be able to move your hosting and your website files to another provider without asking permission.",
          "If a developer registers the domain in their own name or will not hand over the code, you depend on them for every change, and you can lose the website if the relationship ends.",
        ],
      },
      {
        heading: "Questions to ask before you hire",
        ordered: true,
        list: [
          "Can I see three live websites you built, and speak to one of those clients?",
          "Who registers the domain, and in whose name?",
          "Where will the website be hosted, and what does hosting cost each year?",
          "Will I be able to edit text and photos myself?",
          "Is basic SEO included: page titles, descriptions, structured data and a sitemap?",
          "How will you make the website fast on phones?",
          "What happens after launch, and what does support cost?",
          "How many rounds of changes are included, and what happens if I need more?",
          "What do you need from me, and by when?",
        ],
      },
      {
        heading: "Get the scope in writing",
        paragraphs: [
          "A written scope protects both sides. It should list the pages, the features (for example a contact form, WhatsApp button, booking or online payments), who provides the text and photos, the timeline, the payment schedule and what is not included.",
          "Most disagreements in website projects come from things that were assumed but never written down. If a developer will not put the scope in writing, treat that as a warning.",
        ],
      },
      {
        heading: "Red flags to watch for",
        list: [
          "A price given before they understand what you need",
          "No live work you can open, only images",
          "The domain registered in the developer's name",
          "No mention of mobile speed, SEO or accessibility",
          "Promises of guaranteed first place on Google",
          "No plan for updates, backups or security after launch",
        ],
      },
      {
        heading: "Freelancer, agency or studio?",
        table: {
          caption: "Comparing the three main ways to hire a website developer in Kenya",
          head: ["Option", "Best for", "Watch out for"],
          rows: [
            ["Freelancer", "Small sites with a clear brief and a flexible deadline", "Support can stop if they get busy or move on"],
            ["Large agency", "Big organizations that need marketing, content and design under one roof", "Higher cost, and you may rarely speak to the developers"],
            ["Development studio", "Businesses that want custom work and direct contact with the people building it", "Check their capacity and timeline before you start"],
          ],
        },
      },
    ],
    faqs: [
      {
        question: "Should I hire a website developer or a web designer in Kenya?",
        answer:
          "A web designer plans how the site looks and how people move through it. A website developer builds it so it works, loads fast and can be found on Google. Many Kenyan businesses hire a team or studio that does both, so the design is built exactly as planned.",
      },
      {
        question: "How long does it take a developer to build a business website?",
        answer:
          "It depends on the number of pages, the features and how quickly the content is ready. Agree a timeline in writing before work starts, and note which parts depend on you, such as text and photos.",
      },
      {
        question: "Who should own my website's domain?",
        answer:
          "Your business should. Register the domain in your business name with login details you hold, even if the developer sets it up for you.",
      },
    ],
    related: [
      { href: "/services/website-development", label: "Web design and website development" },
      { href: "/website-developer-kenya", label: "Website developer in Kenya" },
      { href: "/guides/website-cost-kenya", label: "What affects the cost of a website in Kenya" },
    ],
  },
  {
    slug: "website-builder-vs-website-developer-kenya",
    title: "Website builder or website developer: which does your Kenyan business need?",
    metaTitle: "Website Builder vs Web Developer in Kenya",
    metaDescription:
      "Compare website builders with hiring a website developer in Kenya: cost over time, speed, SEO, payments, ownership and when it is time to move off a builder.",
    summary:
      "Use a website builder if you need a simple page quickly and can maintain it yourself. Hire a website developer when the website must win customers from Google, load fast on phones, take bookings or payments, or grow with the business. Many businesses start on a builder and move to a custom website once it limits them.",
    published: "2026-12-08",
    updated: "2026-12-08",
    sections: [
      {
        heading: "What is the difference?",
        paragraphs: [
          "A website builder is an online tool where you pick a template, drag in text and photos, and publish. You pay a monthly subscription, and the website lives on the builder's platform.",
          "A website developer designs and builds a website for your business specifically. You pay for the project, then for hosting and support, and you own the result.",
        ],
      },
      {
        heading: "Side-by-side comparison",
        table: {
          caption: "Website builder compared with a custom website from a developer",
          head: ["", "Website builder", "Website developer"],
          rows: [
            ["Time to launch", "Hours or days", "Weeks, depending on scope"],
            ["Upfront cost", "Low", "Higher, quoted per project"],
            ["Ongoing cost", "Monthly subscription for as long as the site exists", "Hosting, domain and optional support"],
            ["Design", "Limited to the template", "Built around your brand and customers"],
            ["Speed on phones", "Depends on the platform; often heavy", "Can be built and tested for speed"],
            ["SEO control", "Basic settings", "Full control of structure, content and structured data"],
            ["Custom features", "Only what the platform offers", "Built to your needs"],
            ["Ownership", "You rent the platform", "You own the code and can move it"],
          ],
        },
      },
      {
        heading: "When a website builder is the right choice",
        list: [
          "You need something online this week and the budget is very small",
          "The website is a simple information page that rarely changes",
          "You are testing an idea before investing in it",
          "You are happy to update and maintain it yourself",
        ],
      },
      {
        heading: "When to hire a website developer",
        list: [
          "Customers find you through Google, so search visibility affects revenue",
          "Most visitors use phones on mobile data and speed matters",
          "You need bookings, a client portal, online payments or connections to other systems",
          "Your brand needs to stand out from template websites",
          "You want to own the website and not depend on one platform",
        ],
      },
      {
        heading: "Signs you have outgrown your website builder",
        paragraphs: [
          "Builders are a reasonable start, but businesses often reach a point where the platform holds them back. These are the common signs:",
        ],
        list: [
          "You are paying for add-ons to get features a custom site would include",
          "Pages load slowly on phones, and visitors leave before they contact you",
          "You cannot rank for your main services, even with good content",
          "You need a feature the platform simply does not support",
          "Moving to a better plan or another builder would mean rebuilding anyway",
        ],
      },
      {
        heading: "Moving from a builder to a custom website",
        paragraphs: [
          "A move usually keeps your domain and your best content. The developer rebuilds the pages, redirects the old page addresses to the new ones so you keep any Google rankings, and checks that forms, WhatsApp links and analytics still work after launch.",
        ],
      },
    ],
    faqs: [
      {
        question: "Is a website builder cheaper than a website developer in Kenya?",
        answer:
          "A builder costs less upfront, but you pay the subscription for as long as the site exists, plus any add-ons. Compare the total cost over two or three years, not only the first month.",
      },
      {
        question: "Can a website builder site rank on Google?",
        answer:
          "Yes, for less competitive searches. For competitive services in Nairobi or across Kenya, the extra control over speed, structure and content that a custom website gives makes ranking easier.",
      },
      {
        question: "Can I move my website off a builder later?",
        answer:
          "You can keep your domain and content, but the design and pages usually have to be rebuilt, because builder websites cannot be exported to run elsewhere.",
      },
    ],
    related: [
      { href: "/services/website-development", label: "Web design and website development" },
      { href: "/guides/how-to-choose-a-website-developer-in-kenya", label: "How to choose a website developer in Kenya" },
      { href: "/website-developer-nairobi", label: "Website developer in Nairobi" },
    ],
  },
  {
    slug: "website-vs-web-app-vs-mobile-app",
    title: "Website, web app or mobile app: what does your business need?",
    metaTitle: "Website vs Web App vs Mobile App: Which to Build",
    metaDescription:
      "The difference between a website, a web app and a mobile app, with examples for Kenyan businesses and how to choose the simplest option.",
    summary:
      "A website tells people about your business and helps them contact you. A web app is software that runs in the browser, such as a booking system or client portal. A mobile app is installed from the App Store or Google Play. Most businesses should start with a website and add a web or mobile app only when customers need to do things, not just read.",
    published: "2026-12-08",
    updated: "2026-12-08",
    sections: [
      {
        heading: "The short definitions",
        table: {
          caption: "Website, web app and mobile app compared",
          head: ["", "Website", "Web app", "Mobile app"],
          rows: [
            ["Main job", "Inform and generate enquiries", "Let people do tasks online", "Give regular users a fast experience on their phone"],
            ["Where it runs", "Any browser", "Any browser", "Installed on iPhone or Android"],
            ["Found on Google", "Yes, this is its strength", "Public pages only", "Through app stores, plus a website"],
            ["Typical examples", "Business, clinic or church website", "Booking system, client portal, dashboard", "Ordering app, fitness tracker, wallet"],
            ["Updates", "Instant", "Instant", "Through app store releases"],
          ],
        },
      },
      {
        heading: "When a website is enough",
        paragraphs: [
          "If people mainly need to learn what you offer, see your work and contact you, a website is the right tool. It is the quickest to build, the easiest to find on Google, and every customer can open it without installing anything.",
        ],
      },
      {
        heading: "When you need a web app",
        paragraphs: [
          "Choose a web app when customers or staff need to log in and do something: book appointments, track orders, manage clients, issue invoices or see reports. A web app works on phones and computers through the browser, so you build it once for every device.",
          "For example, KaziDocs, a web app PragDev built, lets a business create invoices, quotations and receipts, manage clients and track revenue from one dashboard in the browser.",
        ],
      },
      {
        heading: "When you need a mobile app",
        list: [
          "The same customers use your service often, such as weekly or daily",
          "You need phone features like push notifications, the camera or location",
          "Customers expect to find you in the App Store or on Google Play",
          "The experience must feel fast and work well with a weak connection",
        ],
      },
      {
        heading: "How to decide in three questions",
        ordered: true,
        list: [
          "Do people only need to read and contact you? Build a website.",
          "Do they need to log in and complete tasks? Add a web app.",
          "Will they use it often on their phone and need phone features? Consider a mobile app, usually after the website.",
        ],
      },
    ],
    faqs: [
      {
        question: "Can a web app work on phones?",
        answer:
          "Yes. A web app runs in the phone's browser, and can be added to the home screen. It does not need an app store, so updates reach everyone at once.",
      },
      {
        question: "Do I need a website if I have a mobile app?",
        answer:
          "Yes. People search Google before they download apps, and app stores link to your website for support and privacy information. The website is how new customers find the app.",
      },
      {
        question: "Which is cheapest to build?",
        answer:
          "A website is usually the simplest and quickest. Web apps and mobile apps cost more because they involve user accounts, data and more testing. PragDev recommends the simplest option that meets your goals during a free consultation.",
      },
    ],
    related: [
      { href: "/services/website-development", label: "Web design and website development" },
      { href: "/services/web-app-development", label: "Web app development" },
      { href: "/services/mobile-app-development", label: "Mobile app development" },
    ],
  },
  {
    slug: "website-cost-kenya",
    title: "What affects the cost of a website in Kenya?",
    metaTitle: "Website Cost in Kenya: What Decides the Price",
    metaDescription:
      "What decides how much a website costs in Kenya: pages, design, features like payments and bookings, content, and the yearly costs of domain, hosting and maintenance.",
    summary:
      "The cost of a website in Kenya depends on the number of pages, how much custom design it needs, features such as bookings or online payments, who writes the content, and ongoing costs for the domain, hosting and maintenance. Get quotes for the same written scope so you compare like with like.",
    published: "2026-12-08",
    updated: "2026-12-08",
    sections: [
      {
        heading: "The one-off build cost",
        paragraphs: [
          "This is what you pay to plan, design and build the website. These are the factors that move it most:",
        ],
        list: [
          "Number of pages and how different they are from each other",
          "Custom design versus adapting an existing template",
          "Features: contact forms, WhatsApp, bookings, online payments, user accounts, a blog or a shop",
          "Connections to other systems, such as payment providers, a CRM or accounting software",
          "Content: whether you supply the text and photos or the developer writes and sources them",
          "SEO setup: page titles, structured data, sitemap and speed work",
        ],
      },
      {
        heading: "The yearly running costs",
        table: {
          caption: "Ongoing costs of a business website in Kenya",
          head: ["Cost", "What it pays for", "How often"],
          rows: [
            ["Domain", "Your web address, such as .co.ke or .com", "Every year"],
            ["Hosting", "The server that keeps the website online", "Monthly or yearly"],
            ["Business email", "Email at your own domain", "Monthly or yearly, optional"],
            ["Maintenance", "Updates, security, backups and small changes", "Monthly or per request, optional"],
          ],
        },
      },
      {
        heading: "Features that add the most cost",
        paragraphs: [
          "Anything that stores data or handles money takes longer to build and test. Online payments, such as card payments or M-Pesa through a payment provider, user accounts, bookings with availability, and connections to other systems all add development and testing time. Ask for these to be priced separately so you can decide what to launch with.",
        ],
      },
      {
        heading: "How to keep the cost down without cutting quality",
        list: [
          "Launch with the pages and features you need now, and add the rest later",
          "Prepare your text and photos before the project starts",
          "Use one clear call to action, such as WhatsApp, instead of several complex forms",
          "Agree the number of revision rounds in advance",
          "Own your domain and hosting so you are never forced into a rebuild",
        ],
      },
      {
        heading: "How to compare quotes fairly",
        ordered: true,
        list: [
          "Write a short brief with your goals, pages and features.",
          "Send the same brief to each developer.",
          "Check what each quote includes: design, content, SEO, hosting, training and support.",
          "Ask about the yearly costs after launch, not only the build.",
          "Compare live work and how clearly each developer explained the plan.",
        ],
      },
    ],
    faqs: [
      {
        question: "Why do website prices in Kenya vary so much?",
        answer:
          "Quotes cover very different amounts of work. A template site with your text pasted in is a small job, while a custom design with bookings, payments and SEO is a much bigger one. Compare quotes against the same written scope.",
      },
      {
        question: "Is hosting included in the price of a website?",
        answer:
          "Not always. Ask whether the quote includes the domain and hosting for the first year, and what they cost each year after that.",
      },
      {
        question: "How much does PragDev charge for a website?",
        answer:
          "PragDev quotes each project after a free consultation, because the price depends on the pages, features and design your business needs. Message us on WhatsApp with what you need and we will explain the options.",
      },
    ],
    related: [
      { href: "/guides/how-to-choose-a-website-developer-in-kenya", label: "How to choose a website developer in Kenya" },
      { href: "/services/website-development", label: "Web design and website development" },
      { href: "/website-developer-kenya", label: "Website developer in Kenya" },
    ],
  },
];

export function getGuide(slug: string) {
  return guides.find((g) => g.slug === slug);
}

export function headingId(heading: string) {
  return heading
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}
