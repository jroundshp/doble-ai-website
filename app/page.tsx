import type { Metadata } from "next";
import Image from "next/image";
import johnRoundsPhoto from "../public/john-rounds.jpeg";
import johnGisellaPhoto from "../public/john-gisella.jpeg";
import AuditForm from "./components/AuditForm";
import Footer from "./components/Footer";
import Nav from "./components/Nav";

export const metadata: Metadata = {
  alternates: {
    canonical: "/",
    languages: {
      en: "https://dobleai.com/",
      es: "https://dobleai.com/es",
      "x-default": "https://dobleai.com/",
    },
  },
};

const faqs = [
  {
    q: "Where do I start with Doble AI?",
    a: "With the free snapshot. It is one page on where you stand: whether your pages are indexed, whether your Google Business Profile is claimed and complete, and the obvious structural problems on your site. It comes back within two business days, it costs nothing, and there is no obligation. If it turns up something worth the full diagnostic, we say so.",
  },
  {
    q: "What is the Findability Report?",
    a: "The full diagnostic, and the first of our three products. Site structure and indexation, Google Business Profile, competitive landscape, and how five real buyer questions get answered across four AI engines, scored out of ten and delivered in writing with the screenshots behind every finding. It is $1,500, delivered in 5 to 7 days, and credited in full against your first month of Doble Presence if you continue. Every check we run is published at dobleai.com/findability-report.",
  },
  {
    q: "What is Doble Presence?",
    a: "The second product, and the one that runs every month. We build or repair the site, then run it: content published in English and Spanish as real pairs rather than translations, schema and structure kept correct so AI engines can read you, and monitoring that catches what breaks before your customers do. Underneath it runs an AI workspace that learns your business, and that workspace is how the month runs rather than a separate quote. From $2,500 a month in English and $3,500 a month bilingual.",
  },
  {
    q: "What is the Owner's Setup?",
    a: "A one-time AI setup for owners who want to run it themselves, on Claude or Grok Bot. We build a folder your assistant reads first, a brief, six roles for your trade and two scheduled jobs, then train you for an hour and check in at 30 days. It is $2,500 in one language and $3,500 bilingual, and it is included in Doble Presence. If you move to Presence within 90 days, $1,500 comes off your first month (one credit per client). Details are at dobleai.com/owner-setup.",
  },
  {
    q: "How much does this cost?",
    a: "The Findability Report is $1,500, credited in full against your first month if you continue. Doble Presence starts at $2,500 a month in English and $3,500 a month bilingual, and is scoped to your business. The AI workspace we build to run your month is part of Presence, not a separate quote. If you want a setup you run yourself, the Owner's Setup is $2,500 one time, or $3,500 bilingual. Pricing is fixed and stated up front. We do not bill hourly.",
  },
  {
    q: "Is LUCI something I buy separately?",
    a: "No. LUCI is the bilingual AI voice agent that answers our own line at (970) 406-4630, and calling it is the fastest way to hear what Doble Presence sounds like when it answers the phone. It is a demonstration, not a product with its own price. Where a client's month calls for a phone agent, it is built inside Presence.",
  },
  {
    q: "What makes Doble AI different from other AI firms?",
    a: "Two things. First, we don't hand you a tool. We build an AI workspace that learns your business. It remembers your clients, your workflows, your brand voice, and the decisions you've already made. Every session compounds on the last. Most businesses get AI that resets to zero every day; our clients get AI that gets sharper the longer we work together. Second, we're one of Colorado's few bilingual AI implementation firms, delivering strategy and content in native-quality Spanish as well as English, reaching the 40–50% of Colorado mountain corridor residents whose first language is Spanish. Separately, each is a meaningful edge. Together, they're a significant one.",
  },
  {
    q: "Are the websites you build AI-generated?",
    a: "Not in the way most people mean it. An AI-generated site is a template that a site builder fills in, with nobody checking the result. Ours are custom-coded in Next.js or Astro and hosted on Vercel. We do use AI agents to write code to current best practices, the way a good builder uses power tools, and John directs the work and reviews every page before it goes live.",
  },
  {
    q: "Does Doble AI work with SI, or Super Intelligence?",
    a: "Yes. SI, short for Super Intelligence, is the name the U.S. government adopted for artificial intelligence in September 2026. It is the same technology we have always implemented: AI workspaces that learn your business, bilingual content, and voice agents like LUCI. We use both terms, and we follow whichever one your customers use.",
  },
  {
    q: "Do I need to be located in the Vail Valley to work with Doble AI?",
    a: "No. We are based in the Eagle River Valley and know the Vail, Roaring Fork, and Steamboat Springs markets well, and that has never been the limit of who we work with. Current and past client work spans Colorado, upstate New York, Missouri, Michigan, and Mexico. If you want to reach bilingual markets or implement AI strategy, we can help regardless of location.",
  },
  {
    q: "What industries does Doble AI work with?",
    a: "We work with small to mid-size businesses across construction and trades, real estate, hospitality, professional services, and nonprofits, especially businesses serving or looking to reach Spanish-speaking customers in Colorado mountain communities.",
  },
  {
    q: "Are you the same as the other companies with similar names?",
    a: "No, and there are a few. We are not Doble Engineering, the Boston electrical test equipment manufacturer. We are not the video production company on LinkedIn at /company/doble-ai, run by Ernesto Jimenez. We are not Base Camp in Eagle River, Wisconsin. Doble AI is the AI services brand of Eagle River Basecamp LLC, a Colorado company in Gypsum, in the Eagle River Valley. One office, one phone number: (970) 406-4630.",
  },
];

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map(({ q, a }) => ({
    "@type": "Question",
    name: q,
    acceptedAnswer: { "@type": "Answer", text: a },
  })),
};

export default function Home() {
  return (
    <main className="min-h-screen bg-[#0a0a0a] text-[#f5f5f5]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <Nav />
      <Hero />
      <Problem />
      <Services />
      <HowWeWork />
      <VoiceDemo />
      <SampleWork />
      <Projects />
      <HowWeBuild />
      <Testimonials />
      <FAQ />
      <About />
      <Contact />
      <Footer />
    </main>
  );
}

/* ── Hero ── */
function Hero() {
  return (
    <section className="pt-32 pb-24 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="inline-flex items-center gap-2 text-orange-500 text-xs font-semibold tracking-widest uppercase mb-8">
          <span className="w-6 h-px bg-orange-500" />
          Eagle River Valley, Colorado · Working across borders
        </div>
        <h1 className="text-5xl md:text-7xl font-bold leading-[1.05] tracking-tight max-w-4xl mb-8">
          Grow your business{" "}<br />
          <span className="text-orange-500">with AI.</span>{" "}<br />
          En inglés y en español.
        </h1>
        <p className="text-xl text-[#a3a3a3] max-w-2xl leading-relaxed mb-12">
          AI amplifies a business. It cannot invent one. So we start where your
          customers actually look: whether Google and the AI engines can find you
          at all. Then we build the site and the content that give them something
          to find. Only then does automation have anything to work with. Most web
          designers stop at the website. Most AI firms start at the automation.
          We work the whole sequence. Bilingual when your market calls for it,
          excellent either way, locally, nationally, and across the border.
        </p>
        <div className="flex flex-wrap gap-4">
          <a
            href="#contact"
            className="bg-orange-500 hover:bg-orange-400 text-white font-semibold px-8 py-4 rounded-full text-base transition-colors"
          >
            Get a free snapshot
          </a>
          <a
            href="#services"
            className="border border-white/20 hover:border-white/40 text-white font-semibold px-8 py-4 rounded-full text-base transition-colors"
          >
            View services
          </a>
        </div>
      </div>
    </section>
  );
}

/* ── Problem ── */
function Problem() {
  return (
    <section className="py-24 px-6 border-y border-white/[0.06]">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center">
        <div>
          <div className="inline-flex items-center gap-2 text-orange-500 text-xs font-semibold tracking-widest uppercase mb-6">
            <span className="w-6 h-px bg-orange-500" />
            The opportunity
          </div>
          <h2 className="text-4xl font-bold leading-tight mb-6">
            AI-powered growth,{" "}<br />
            with a competitive edge{" "}<br />
            most firms can&apos;t offer.
          </h2>
          <p className="text-[#a3a3a3] text-lg leading-relaxed">
            We help business owners grow with AI: sharper online visibility,
            better competitive intelligence, and a clear strategy for turning
            that into revenue. And unlike most AI firms, we can extend
            that work into the Spanish-speaking market with native fluency and
            authentic content, not translations. For businesses that want it,
            that&apos;s a significant edge. For the rest, the English-only work
            is the same work.
          </p>
        </div>
        <div className="grid grid-cols-2 gap-4">
          {[
            { val: "AI", label: "Tools to automate, amplify, and grow your business" },
            { val: "90", label: "Days to your first full progress review" },
            { val: "5–7", label: "Days to deliver your Findability Report" },
            { val: "2x", label: "Potential reach for businesses that serve both English and Spanish-speaking markets" },
          ].map((s) => (
            <div
              key={s.label}
              className="bg-white/[0.04] border border-white/[0.08] rounded-2xl p-6"
            >
              <div className="text-3xl font-bold text-orange-500 mb-2">{s.val}</div>
              <div className="text-sm text-[#a3a3a3] leading-snug">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── Services ── */
function Services() {
  const services = [
    {
      num: "01",
      name: "The Findability Report",
      desc: "Where you actually stand. We check your site structure and indexation, your Google Business Profile, your competitive landscape, and how five real buyer questions get answered across four AI engines. Scored out of ten, delivered in writing, with the screenshots behind every finding.",
      detail: "$1,500 · Delivered in 5–7 days · Credited to your first month",
      href: "/findability-report",
      linkLabel: "See every check we run →",
    },
    {
      num: "02",
      name: "Doble Presence",
      desc: "We build or repair the site, then run it. Content published in English and Spanish as real pairs rather than translations, schema and structure kept correct so AI engines can read you, and monitoring that catches what breaks before your customers do. Underneath it runs an AI workspace that learns your business: persistent memory, accumulated workflows, bilingual agents. That workspace is how the month runs, not a separate line item.",
      detail: "From $2,500/month English · From $3,500/month bilingual",
      href: "/doble-presence",
      linkLabel: "See what is in the month →",
    },
    {
      num: "03",
      name: "The Owner's Setup",
      desc: "For owners who want to run the AI themselves. We set up Claude or Grok Bot around your business: a folder it reads first, a brief, six roles for your trade and two jobs that run on a schedule. Then an hour of training and a check-in at 30 days. You keep every file.",
      detail: "$2,500 one time · $3,500 bilingual · Included in Presence",
      href: "/owner-setup",
      linkLabel: "See what we build →",
    },
  ];

  return (
    <section id="services" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="inline-flex items-center gap-2 text-orange-500 text-xs font-semibold tracking-widest uppercase mb-6">
          <span className="w-6 h-px bg-orange-500" />
          What we do
        </div>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <h2 className="text-4xl font-bold leading-tight max-w-lg">
            Three products, priced up front.
          </h2>
          <p className="text-[#a3a3a3] max-w-sm">
            Start with a free snapshot. Pricing is fixed, never hourly.
          </p>
        </div>
        <div className="grid lg:grid-cols-3 gap-4">
          {services.map((s) => (
            <div
              key={s.num}
              className="bg-white/[0.03] hover:bg-white/[0.06] border border-white/[0.08] rounded-2xl p-8 transition-colors group"
            >
              <div className="text-xs font-bold text-orange-500 tracking-widest uppercase mb-4">
                {s.num}
              </div>
              <h3 className="text-xl font-semibold mb-3">{s.name}</h3>
              <p className="text-[#a3a3a3] leading-relaxed mb-4">{s.desc}</p>
              <div className="text-xs text-orange-500/70 font-medium">{s.detail}</div>
              {s.href && (
                <a
                  href={s.href}
                  className="inline-block mt-4 text-sm text-orange-500 hover:text-orange-400 font-medium"
                >
                  {s.linkLabel}
                </a>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── How We Work ── */
function HowWeWork() {
  const cards = [
    {
      title: "Nothing starts from zero",
      desc: "Every client detail, standard, and lesson lives in a persistent memory. We pick up exactly where we left off, every time.",
    },
    {
      title: "Refined across every build",
      desc: "The playbook that ships your project has been sharpened on every one before it. You get all of that experience with none of the ramp-up.",
    },
    {
      title: "Fast where it counts",
      desc: "A Findability Report in 5 to 7 days. Content published in two languages. Sites watched for the failures that don't throw an error.",
    },
  ];

  return (
    <section className="py-24 px-6 border-t border-white/[0.06]">
      <div className="max-w-6xl mx-auto">
        <div className="inline-flex items-center gap-2 text-orange-500 text-xs font-semibold tracking-widest uppercase mb-6">
          <span className="w-6 h-px bg-orange-500" />
          How we work
        </div>
        <div className="grid md:grid-cols-2 gap-16 items-start mb-16">
          <h2 className="text-4xl font-bold leading-tight">
            Agency-level output,{" "}<br />without the agency.
          </h2>
          <div>
            <p className="text-[#a3a3a3] text-lg leading-relaxed mb-4">
              Most firms our size move slowly because every project starts from
              scratch. We built our own AI operating system so ours don&apos;t. It
              holds everything we know about your business and applies the
              standards and playbooks we&apos;ve refined across every build
              we&apos;ve done.
            </p>
            <p className="text-[#a3a3a3] text-lg leading-relaxed">
              You get the speed and consistency of a full team, from a senior
              partner who actually knows your account. From the Eagle River Valley
              to Ajijic, Mexico to upstate New York.
            </p>
          </div>
        </div>
        <div className="grid md:grid-cols-3 gap-4">
          {cards.map((c) => (
            <div
              key={c.title}
              className="bg-white/[0.03] border border-white/[0.08] rounded-2xl p-8"
            >
              <h3 className="text-lg font-semibold mb-3">{c.title}</h3>
              <p className="text-[#a3a3a3] leading-relaxed">{c.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── Voice Demo ── */
function VoiceDemo() {
  return (
    <section className="py-24 px-6 border-t border-white/[0.06]">
      <div className="max-w-6xl mx-auto">
        <div className="bg-orange-500/[0.08] border border-orange-500/20 rounded-2xl px-8 py-12 md:px-16 md:py-16 flex flex-col md:flex-row md:items-center gap-10">
          <div className="flex-1">
            <div className="inline-flex items-center gap-2 text-orange-500 text-xs font-semibold tracking-widest uppercase mb-6">
              <span className="w-6 h-px bg-orange-500" />
              Live demo
            </div>
            <h2 className="text-3xl md:text-4xl font-bold leading-tight mb-4">
              Call our AI receptionist.
            </h2>
            <p className="text-[#a3a3a3] leading-relaxed max-w-md mb-2">
              Lucy answers in English. Switch to Spanish and she becomes Lucía, instantly. Available 24/7, never on hold, never off script.
            </p>
            <p className="text-[#a3a3a3] leading-relaxed max-w-md">
              This is how Doble Presence answers the phone. Call (970) 406-4630
              and hear it working, then ask us to point one at your line.
            </p>
          </div>
          <div className="flex flex-col items-start md:items-center gap-4 shrink-0">
            <a
              href="tel:+19704064630"
              className="inline-flex items-center gap-3 bg-orange-500 hover:bg-orange-400 text-white font-semibold text-lg px-8 py-4 rounded-xl transition-colors"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 13.5a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.6 2.69h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 10.09a16 16 0 0 0 6 6l1.47-1.47a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/>
              </svg>
              (970) 406-4630
            </a>
            <p className="text-xs text-[#a3a3a3]">Free call · English &amp; Spanish · 24/7</p>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── Sample Work ── */
function SampleWork() {
  return (
    <section id="work" className="py-24 px-6 border-y border-white/[0.06]">
      <div className="max-w-6xl mx-auto">
        <div className="inline-flex items-center gap-2 text-orange-500 text-xs font-semibold tracking-widest uppercase mb-6">
          <span className="w-6 h-px bg-orange-500" />
          Our work
        </div>
        <h2 className="text-4xl font-bold mb-4">See what an audit looks like.</h2>
        <p className="text-[#a3a3a3] text-lg mb-12 max-w-2xl">
          Before you commit to anything, see the quality of work we deliver. Here are
          real audits we&apos;ve completed for the businesses we work with, shared anonymously.
        </p>
        <div className="grid md:grid-cols-3 gap-4">
          <a
            href="https://deliverables.dobleai.com/rocky-mountain-finishes/"
            target="_blank"
            rel="noopener noreferrer"
            className="group flex flex-col bg-white/[0.04] hover:bg-white/[0.07] border border-white/[0.1] rounded-2xl overflow-hidden transition-colors"
          >
            <div className="p-8 flex flex-col flex-1">
              <div className="text-xs font-bold text-orange-500 tracking-widest uppercase mb-3">
                Business Audit · April 2026
              </div>
              <h3 className="text-xl font-semibold mb-2">Colorado Trade Business</h3>
              <p className="text-[#a3a3a3] text-sm mb-6 flex-1">
                Northwest Colorado. Specialty contractor serving the luxury mountain
                corridor. Full competitive analysis, digital presence audit, and
                growth recommendations.
              </p>
              <span className="inline-flex items-center gap-2 text-orange-500 font-medium text-sm group-hover:gap-3 transition-all">
                View the full audit →
              </span>
            </div>
          </a>
          <a
            href="https://deliverables.dobleai.com/vail-valley-real-estate/"
            target="_blank"
            rel="noopener noreferrer"
            className="group flex flex-col bg-white/[0.04] hover:bg-white/[0.07] border border-white/[0.1] rounded-2xl overflow-hidden transition-colors"
          >
            <div className="p-8 flex flex-col flex-1">
              <div className="text-xs font-bold text-orange-500 tracking-widest uppercase mb-3">
                Business Audit · April 2026
              </div>
              <h3 className="text-xl font-semibold mb-2">Vail Valley Real Estate Group</h3>
              <p className="text-[#a3a3a3] text-sm mb-6 flex-1">
                Vail Valley, Colorado. Luxury real estate team with $850M+ career
                volume. Digital presence audit, competitive landscape, and 90-day
                growth roadmap.
              </p>
              <span className="inline-flex items-center gap-2 text-orange-500 font-medium text-sm group-hover:gap-3 transition-all">
                View the full audit →
              </span>
            </div>
          </a>
          <a
            href="https://deliverables.dobleai.com/sol-ramirez/"
            target="_blank"
            rel="noopener noreferrer"
            className="group flex flex-col bg-white/[0.04] hover:bg-white/[0.07] border border-white/[0.1] rounded-2xl overflow-hidden transition-colors"
          >
            <div className="p-8 flex flex-col flex-1">
              <div className="text-xs font-bold text-orange-500 tracking-widest uppercase mb-3">
                Business Audit · April 2026
              </div>
              <h3 className="text-xl font-semibold mb-2">Chapala Lakeside Realtor</h3>
              <p className="text-[#a3a3a3] text-sm mb-6 flex-1">
                Lake Chapala, Mexico. Bilingual real estate agent serving an
                expat-heavy market. Digital presence audit, search and AI-visibility
                check, competitive landscape, and a prioritized growth roadmap.
              </p>
              <span className="inline-flex items-center gap-2 text-orange-500 font-medium text-sm group-hover:gap-3 transition-all">
                View the full audit →
              </span>
            </div>
          </a>
        </div>
      </div>
    </section>
  );
}

/* ── Projects ──
   Live builds we've shipped. Each row tells the same story: what we found / the
   gap we saw → what we did → proof you can click.

   IMAGERY: each project's visual is a browser-frame mock (branded gradient panel)
   so the section ships with no extra assets. To use a real screenshot instead,
   drop a file at public/work/<slug>.png and pass `image="/work/<slug>.png"` on the
   project below — ProjectVisual will render it in the frame in place of the panel. */
const clientProjects = [
  {
    name: "John Tyler Real Estate",
    kind: "Client build · Luxury real estate · Vail & the Eagle River Valley, CO",
    step1Label: "Where he started",
    step1:
      "Over two decades in the business, more than $900M in career sales, and the branch manager's seat at Slifer Smith & Frampton in Vail Village. Few brokers know this valley the way John Tyler does. What he didn't have was a website of his own. All he had online was an agent page on a corporate site. Searching his name in Google didn't bring him up, and ChatGPT and Grok had never heard of him. He had nothing in Spanish either, in a valley where a large share of buyers and residents speak it.",
    step2Label: "What we built",
    step2:
      "A bilingual site that finally matches the broker. It tells his real story: he grew up in Vail, built an international business career, and came home to sell real estate. It has nine community guides from Vail to Gypsum, a growing blog of market updates and buyer guides in English and Spanish, his active listings, and real client reviews. It's built for SEO and GEO, so he shows up in Google and in AI answers, and every page has a native-quality Spanish twin.",
    domain: "johntylerrealestate.com",
    href: "https://johntylerrealestate.com",
    cta: "Visit the site",
    tag: "Bilingual luxury real estate",
    gradient: "linear-gradient(135deg, #14202d 0%, #1b2a3b 55%, #b8943f 125%)",
    image: "/work/john-tyler.jpg",
  },
  {
    name: "Sweetpea Marketing Co.",
    kind: "Client build · Marketing studio · Laramie, WY",
    step1Label: "Where she started",
    step1:
      "Gracie Rounds had six years of marketing behind her when she opened her own studio in Laramie, Wyoming. That work covered a coffee roaster in Victor, Montana, Bravo! Vail's summer music festival, and luxury hotels. Sweetpea had an Instagram account and nothing else: no website and no domain. A business owner who searched Google or asked ChatGPT for marketing help in Laramie had no way to find her, and her best work was spread across her clients' feeds.",
    step2Label: "What we built",
    step2:
      "We registered the domain and built a one-page site in her brand's colors, with her own photos. It covers what Sweetpea does, tells Gracie's story, and books a free check-in through Instagram. A Work section pulls her photography together with 23 Reels she made for Big Creek Coffee Roasters and Bravo! Vail. The copy puts Laramie first, then Wyoming, Colorado, Montana and the Rocky Mountain West, and a questions section answers the way people ask ChatGPT and Grok. It's built for SEO and GEO, it's verified in Google and Bing, and analytics were live from launch day.",
    domain: "sweetpeamarketingco.com",
    href: "https://sweetpeamarketingco.com",
    cta: "Visit the site",
    tag: "Mountain-town marketing studio",
    gradient: "linear-gradient(135deg, #2f4b3b 0%, #a7b39d 60%, #b65b3c 125%)",
    image: "/work/sweetpea.jpg",
  },
  {
    name: "Alpine Bistro",
    kind: "Client build · Café, bourbon bar & catering · Ellicottville, NY",
    step1Label: "Where they started",
    step1:
      "Alpine Bistro is several businesses under one roof on Washington Street in Ellicottville, New York. There's a café and dining room that turns into a wine bar at night, Alpine Roots (a bourbon lounge downstairs), a new side bar built around a real chairlift called The Last Chair, Ellicottville Coffee, a catering and group-events business, and rooms to rent upstairs. The bread comes from the Ellicottville Bake Shop, its sister business down the street. Most of that was on the old site somewhere, but it was scattered across pages, and Google and AI tools like ChatGPT couldn't read it as one place.",
    step2Label: "What we built",
    step2:
      "A new site that leads with the photos: the storefront, the chairlift, the bourbon lounge and the coffee counter. Each part of the business gets its own panel (the dining room, The Last Chair, Alpine Roots, Ellicottville Coffee, catering and groups, and the rooms upstairs), and a Bake Shop band ties the two shops together with the sourdough, the Bake Shop's catering and a link down the street. It has food, bar and coffee menus, priced drop-off catering, and a group inquiry form that goes straight to the manager. Every dish, price, room and common question is marked up for SEO and GEO, so Google and AI answers can get them right. The old URLs and the QR codes on their printed menus still work, email stayed up through the switch, analytics carried over, and Lighthouse scores the site 100 for SEO, accessibility and best practices.",
    domain: "alpinebistrony.com",
    href: "https://alpinebistrony.com",
    cta: "Visit the site",
    tag: "Village café & bourbon bar",
    gradient: "linear-gradient(135deg, #14100c 0%, #3a2a1f 55%, #c4531c 125%)",
    image: "/work/alpine-bistro.jpg",
  },
  {
    name: "Gypsum Outside",
    kind: "Our own build · Bilingual outdoor guide · Gypsum, CO",
    step1Label: "Why we built it",
    step1:
      "Gypsum is the west end of the Eagle River Valley, right next to the county airport where about 329,000 travelers land each year, and it had no visitor guide at all. The town's website covers utilities and permits. Hardscrabble's moto trails, the lower Eagle River, Dotsero Crater and the town's restaurants weren't written up together anywhere, so when someone asked Google or ChatGPT what to do in Gypsum there was nothing useful to return. More than half the town is Hispanic, and nothing local was in Spanish.",
    step2Label: "What we built",
    step2:
      "A bilingual guide to the whole town, paid for out of our own pocket. Hardscrabble's 24,000 acres of moto and OHV country, the Dry Lake Motocross Park (written with the nonprofit that runs it), live river flows and weather, a direct I-70 camera, a fly-in guide for airport arrivals, hunting seasons, events, and a local dining directory. The whole site is architected for SEO and GEO, with answers written the way people ask ChatGPT and Grok, and the core pages are in both English and Spanish.",
    domain: "gypsumoutside.com",
    href: "https://gypsumoutside.com",
    cta: "Visit the site",
    tag: "Bilingual outdoor guide",
    gradient: "linear-gradient(135deg, #1f2a1e 0%, #4a3a24 55%, #e0a43c 125%)",
    image: "/work/gypsum-outside.jpg",
  },
  {
    name: "Alexander Estrada",
    kind: "Client build · Adventure film & photography · Denver–Boulder, CO",
    step1Label: "What he had",
    step1:
      "Ten-plus years as a filmmaker, photographer and drone pilot, with real credits: Simon Reeve's BBC series, Channel 4 News, ABC News, Natural Habitat Adventures. On top of that, years of climbing, expedition and commercial shoots.",
    step2Label: "What we built",
    step2:
      "An image-first bilingual portfolio modeled on Jimmy Chin's: near-black, full-bleed, one red accent. The homepage opens on a single frame, with Films, Photos and About as the way in. His showreel and films sit together, more than 200 photos are sorted into galleries, and a blog tells his Cusco-to-Colorado story in English and Spanish. It's built for SEO and GEO, so he shows up in Google and in AI answers.",
    domain: "alexanderestral.com",
    href: "https://alexanderestral.com",
    cta: "Visit the site",
    tag: "Adventure film & photography",
    gradient: "linear-gradient(135deg, #0a0a0a 0%, #5c0a14 60%, #c8102e 125%)",
    image: "/work/alexander-estrada.jpg",
  },
  {
    name: "Sol Ramirez Real Estate",
    kind: "Client build · Real estate · Ajijic, Mexico",
    step1Label: "The audit revealed",
    step1:
      "A respected local expert (experienced, certified, and genuinely great at what she does) with almost no digital presence to show for it. No personal website, listings buried in a broker page and the MLS. She wasn't surfacing in Google searches, and AI tools like ChatGPT and Grok didn't know she existed. To anyone searching online, she was invisible.",
    step2Label: "What we did",
    step2:
      "Built a full bilingual site: for-sale plus a dedicated rentals section synced live from the Chapala MLS, Ajijic and Chapala area guides, a foreign-buyer blog tuned for search, her credentials front and center, and WhatsApp on every page.",
    domain: "solramrealestate.com",
    href: "https://solramrealestate.com",
    cta: "Visit the site",
    tag: "Bilingual real estate",
    gradient: "linear-gradient(135deg, #0f3d4a 0%, #1c6b6e 58%, #e8a13c 125%)",
    image: "/work/sol-ramirez.jpg",
  },
  {
    name: "Rocky Goat Asphalt Repair",
    kind: "Client build · Driveway repair & resurfacing · Gypsum, CO",
    step1Label: "What we found",
    step1:
      "Nine years in asphalt, his own company started at the beginning of 2026, and no digital presence at all. No website, no Google Business Profile, not one directory listing. Someone in Gypsum searching for driveway repair had no way to find him, and Google and ChatGPT had never heard of him either. He works in English and Spanish, in a valley where that matters and where not one competitor had a Spanish page.",
    step2Label: "What we did",
    step2:
      "Bought the domain, built a bilingual site written twice instead of translated, and filed his Google Business Profile so there is something for the map box to find. Two listings are live and the merge is still in progress. Every photo on the site is his own work. The part homeowners stop on is the diagnostic gallery: three kinds of cracking, three different answers, including the ones where the cheap fix is the right call. Call, text, or WhatsApp from any page in either language, and the whole build is architected for SEO and GEO, so he surfaces in Google and in AI tools like ChatGPT and Grok.",
    domain: "rockygoatasphalt.com",
    href: "https://rockygoatasphalt.com",
    cta: "Visit the site",
    tag: "Bilingual driveway repair",
    gradient: "linear-gradient(135deg, #1b1b1d 0%, #3a3f44 55%, #d98a24 125%)",
    image: "/work/rocky-goat.jpg",
  },
  {
    name: "Cooperstown Experience",
    kind: "Client build · Youth baseball & softball destination · Cooperstown, NY",
    step1Label: "The starting point",
    step1:
      "A youth baseball and softball destination going up in phases on about 140 acres, 3.5 miles from the National Baseball Hall of Fame. Two restaurants and an arcade are already open, the first three tournament fields are approved and under construction, and a 125-room family lodge and five more fields are planned. The old website was a tournament booking site. It had no place to show the whole project, and the owners needed one before they went looking for lenders, investors and partners to fund the next phase.",
    step2Label: "What we built",
    step2:
      "A new site with one job: put the entire project in front of the people who could finance it. It walks through every phase, from what's open today to the full build-out, with the master plan, concept renderings, construction progress photos and the approvals already in hand. A Partner With Us section speaks to lenders, investors and joint-venture partners separately, backs the case with market numbers and their sources, and leads to the private project packet. Tournament registration still has its own link in the menu, and the whole build is architected for SEO and GEO, so the project surfaces in Google and in AI tools like ChatGPT and Grok.",
    domain: "cooperstownexperience.com",
    href: "https://www.cooperstownexperience.com",
    cta: "Visit the site",
    tag: "Youth baseball & softball destination",
    gradient: "linear-gradient(135deg, #14244a 0%, #1f3a6b 55%, #b8232f 125%)",
    image: "/work/cooperstown-experience.jpg",
  },
  {
    name: "Concrete Warrior Supply",
    kind: "Client build · Concrete, aggregate & topsoil · New Town, ND",
    step1Label: "The starting point",
    step1:
      "A client with a portfolio of businesses opened a new yard in New Town, North Dakota, on the Fort Berthold Reservation: pit, crusher, and batch plant on one site. The equipment was on the ground and the operation was real, but online there was nothing. No website, no Google Business Profile, nothing for Google or an AI tool to return when a contractor or an oilfield operator went looking for concrete, aggregate, or topsoil nearby.",
    step2Label: "What we built",
    step2:
      "A site that puts the physical operation online: the materials, ready-mix concrete, and a reclamation topsoil page built on North Dakota's own well-site rules, which is what oilfield operators have to meet. The whole build is architected for SEO and GEO, with an answers section written the way people ask ChatGPT and Grok, and it launched together with a verified Google Business Profile so the yard shows up on the map.",
    domain: "concretewarriorsupply.com",
    href: "https://concretewarriorsupply.com",
    cta: "Visit the site",
    tag: "Concrete, aggregate & topsoil",
    gradient: "linear-gradient(135deg, #1c1c1e 0%, #3a2a24 55%, #c2462b 125%)",
    image: "/work/concrete-warrior.jpg",
  },
  {
    name: "Ultimate Kitchen Tools",
    kind: "Client build · Hand-carved kitchen tools · Northern Michigan",
    step1Label: "Where it started",
    step1:
      "A really fun one, for a family member. Chris Rounds has been carving since he was nine and sells his wooden kitchen tools at art shows from Michigan to Texas. His site ran on Google Sites, which has no product system in it, so prices were typed in by hand, sizes and left- or right-handed versions didn't appear at all, and someone who met him at a show had no easy way to find out when he'd be back.",
    step2Label: "What we built",
    step2:
      "A new site from the ground up. All 22 tools have their own page, generated from one catalog so each price lives in one place, and every size and left- or right-handed variation shows with its own price. There's an email signup for show dates, new pieces, and specials, a section listing his upcoming shows, and links to his Facebook and Instagram. Every old link lands on its new page, and the whole build is architected for SEO and GEO, with product schema on every tool, so he surfaces in Google and in AI tools like ChatGPT and Grok.",
    domain: "ultimatekitchentools.com",
    href: "https://www.ultimatekitchentools.com",
    cta: "Visit the site",
    tag: "Hand-carved kitchen tools",
    gradient: "linear-gradient(135deg, #2a1d12 0%, #5a3c22 55%, #c89a5c 125%)",
    image: "/work/ultimate-kitchen-tools.jpg",
  },
  {
    name: "Ellicottville Outside",
    kind: "Our own build · Outdoor guide · Ellicottville, NY",
    step1Label: "Why we built it",
    step1:
      "Ellicottville is a four-season ski village about an hour south of Buffalo, with two resorts, more than 50 miles of mountain bike trail, and Allegany State Park just south of town. There was no site where you could find all of it in one place. Holiday Valley has a great site, but it is about Holiday Valley, and HoliMont's is about HoliMont. The chamber's site lists the chamber's own events. A visitor planning a weekend had to piece the town together from all three, and Google and ChatGPT had no single good answer to give.",
    step2Label: "What we built",
    step2:
      "One stop for the whole town, built and paid for by us: events, guides, resort info, and the village. A single calendar covers both resorts and the village. A Holiday Valley vs HoliMont playbook explains which mountain suits which day, and more than a dozen long-form guides run from fall foliage hikes to fly fishing, next to a directory of 26 places to eat and drink, 20 independent shops, and live weather and river gauges. It is English only, by design. SEO and GEO are the core of the build: every page is structured to rank in Google and to be the answer when someone asks ChatGPT or Grok what to do in Ellicottville.",
    domain: "ellicottvilleoutside.com",
    href: "https://ellicottvilleoutside.com",
    cta: "Visit the site",
    tag: "Four-season outdoor guide",
    gradient: "linear-gradient(135deg, #12261d 0%, #1f3d2c 55%, #d9a441 125%)",
    image: "/work/ellicottville-outside.jpg",
  },
];

/* Properties we own. Not things we sell: they are where the same method runs
   on our own dime, which is the only reason they belong on this page. */
const ownedProperties = [
  {
    name: "CO Headwaters Report",
    what: "Live flow, water temperature, and turbidity for the Vail, Eagle River, and Roaring Fork stretches that guides and outfitters actually check.",
    domain: "coheadwatersreport.com",
    href: "https://coheadwatersreport.com",
  },
  {
    name: "Vail Valley Report",
    what: "Top and base temperatures at Vail and Beaver Creek, town weather, and Eagle County Airport conditions on one screen.",
    domain: "vailvalleyreport.com",
    href: "https://vailvalleyreport.com",
  },
];

function ProjectVisual({
  domain,
  tag,
  name,
  gradient,
  image,
}: {
  domain: string;
  tag: string;
  name: string;
  gradient: string;
  image?: string;
}) {
  return (
    <div className="rounded-2xl overflow-hidden border border-white/[0.1] shadow-2xl shadow-black/40">
      {/* browser chrome */}
      <div className="flex items-center gap-2 px-4 py-3 bg-white/[0.06] border-b border-white/[0.08]">
        <span className="w-3 h-3 rounded-full bg-red-400/60" />
        <span className="w-3 h-3 rounded-full bg-yellow-400/60" />
        <span className="w-3 h-3 rounded-full bg-green-400/60" />
        <div className="ml-3 flex-1 truncate rounded-md bg-black/30 px-3 py-1.5 text-xs text-[#a3a3a3]">
          {domain}
        </div>
      </div>
      {/* preview — branded panel, or a real screenshot if `image` is provided */}
      {image ? (
        <img src={image} alt={`${name} preview`} className="block w-full h-auto" />
      ) : (
        <div
          className="relative aspect-[16/10] flex flex-col items-center justify-center text-center px-8"
          style={{ background: gradient }}
        >
          <div className="text-[11px] font-semibold tracking-widest uppercase text-white/70 mb-3">
            {tag}
          </div>
          <div className="text-2xl md:text-3xl font-bold text-white leading-tight">
            {name}
          </div>
        </div>
      )}
    </div>
  );
}

function Projects() {
  return (
    <section id="projects" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="inline-flex items-center gap-2 text-orange-500 text-xs font-semibold tracking-widest uppercase mb-6">
          <span className="w-6 h-px bg-orange-500" />
          Recent projects
        </div>
        <h2 className="text-4xl font-bold mb-4">Real businesses, in Colorado and beyond.</h2>
        <p className="text-[#a3a3a3] text-lg mb-16 max-w-2xl">
          We don&apos;t just audit. We build and ship. Here&apos;s a look at what
          we found, what we did about it, and the work itself. Every link below is
          live: see for yourself.
        </p>

        <div className="space-y-16 md:space-y-24">
          {clientProjects.map((p, i) => (
            <div
              key={p.name}
              className="grid md:grid-cols-2 gap-10 md:gap-16 items-center"
            >
              {/* visual — alternates sides on desktop */}
              <div className={i % 2 === 1 ? "md:order-2" : ""}>
                <ProjectVisual
                  domain={p.domain}
                  tag={p.tag}
                  name={p.name}
                  gradient={p.gradient}
                  image={p.image}
                />
              </div>

              {/* story */}
              <div className={i % 2 === 1 ? "md:order-1" : ""}>
                <div className="text-xs font-bold text-orange-500 tracking-widest uppercase mb-3">
                  {p.kind}
                </div>
                <h3 className="text-2xl md:text-3xl font-semibold mb-6">{p.name}</h3>

                <div className="space-y-5 mb-7">
                  <div className="border-l-2 border-white/[0.12] pl-4">
                    <div className="text-[11px] font-semibold tracking-widest uppercase text-[#8a8a8a] mb-1.5">
                      {p.step1Label}
                    </div>
                    <p className="text-[#a3a3a3] leading-relaxed">{p.step1}</p>
                  </div>
                  <div className="border-l-2 border-orange-500/50 pl-4">
                    <div className="text-[11px] font-semibold tracking-widest uppercase text-orange-500/80 mb-1.5">
                      {p.step2Label}
                    </div>
                    <p className="text-[#cfcfcf] leading-relaxed">{p.step2}</p>
                  </div>
                </div>

                <a
                  href={p.href}
                  {...(p.href.startsWith("http")
                    ? { target: "_blank", rel: "noopener noreferrer" }
                    : {})}
                  className="group inline-flex items-center gap-2 bg-orange-500 hover:bg-orange-400 text-white font-semibold px-6 py-3 rounded-full text-sm transition-colors"
                >
                  {p.cta}
                  <span className="group-hover:translate-x-0.5 transition-transform">→</span>
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* ── The properties we own ── */}
        <div className="mt-24 pt-16 border-t border-white/[0.06]">
          <p className="text-[#a3a3a3] text-lg leading-relaxed max-w-2xl mb-10">
            We run the same method on properties we own, at our own expense:{" "}
            <strong className="text-white font-semibold">CO Headwaters Report</strong> and{" "}
            <strong className="text-white font-semibold">Vail Valley Report</strong>.
            They are not for sale. They are where we prove the method on our own
            dime before we bill anyone for it.
          </p>
          <div className="grid md:grid-cols-2 gap-4">
            {ownedProperties.map((o) => (
              <a
                key={o.name}
                href={o.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col bg-white/[0.03] hover:bg-white/[0.06] border border-white/[0.08] rounded-2xl p-6 transition-colors"
              >
                <h3 className="text-lg font-semibold mb-2">{o.name}</h3>
                <p className="text-[#a3a3a3] text-sm leading-relaxed flex-1 mb-4">
                  {o.what}
                </p>
                <span className="text-sm text-orange-500 font-medium group-hover:text-orange-400 transition-colors">
                  {o.domain} →
                </span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── How We Build ── */
function HowWeBuild() {
  const cards = [
    {
      title: "Custom code, no templates",
      desc: "Each site is written for the business it serves, in Next.js or Astro, the frameworks professional development teams use today. There is no drag-and-drop builder underneath for you to outgrow.",
    },
    {
      title: "Agents that know current best practices",
      desc: "Our coding agents build to today's standards for page speed, accessibility, mobile layout and the structured data search and AI engines read. Every page is then checked in a real browser before it ships.",
    },
    {
      title: "Hosting serious companies use",
      desc: "Every client site above runs on Vercel's global network: HTTPS by default, every version kept so any change can be rolled back, and updates live in minutes.",
    },
    {
      title: "A person who answers for it",
      desc: "John directs the work and reviews every page. You talk to him, not a ticket queue.",
    },
  ];

  return (
    <section id="how-we-build" className="py-24 px-6 border-t border-white/[0.06]">
      <div className="max-w-6xl mx-auto">
        <div className="inline-flex items-center gap-2 text-orange-500 text-xs font-semibold tracking-widest uppercase mb-6">
          <span className="w-6 h-px bg-orange-500" />
          How we build
        </div>
        <div className="grid md:grid-cols-2 gap-16 items-start mb-16">
          <h2 className="text-4xl font-bold leading-tight">
            Professionally built.{" "}<br />Not an AI site.
          </h2>
          <div>
            <p className="text-[#a3a3a3] text-lg leading-relaxed mb-4">
              Site builders now promise a website in sixty seconds. That is an AI
              site: a template filled in by software, with nobody checking the
              result. None of the sites above were made that way.
            </p>
            <p className="text-[#a3a3a3] text-lg leading-relaxed">
              We do use AI, the way a good builder uses power tools. The work goes
              faster and comes out cleaner, and a person still designs it, checks
              it and stands behind it.
            </p>
          </div>
        </div>
        <div className="grid md:grid-cols-2 gap-4">
          {cards.map((c) => (
            <div
              key={c.title}
              className="bg-white/[0.03] border border-white/[0.08] rounded-2xl p-8"
            >
              <h3 className="text-lg font-semibold mb-3">{c.title}</h3>
              <p className="text-[#a3a3a3] leading-relaxed">{c.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── About ── */
const testimonials = [
  {
    quote:
      "The bilingual team at Doble AI has completely reshaped how we approach our online digital presence. They captured almost five decades of my experience and market knowledge of the Vail and Eagle River Valley, and helped us take what we do day in and day out and showcase it online. In short, they underpromised and overdelivered.",
    name: "John Tyler",
    role: "John Tyler Real Estate · Vail Valley, Colorado",
    lang: "en",
  },
  {
    quote:
      "El equipo de Doble AI captó perfectamente lo que hacemos y construyó una plataforma que refleja mi conocimiento y experiencia aquí en Chapala, Ajijic y toda la ribera. La tecnología no es lo mío, y me ayudaron a tomar lo que tenía en la cabeza y mostrarlo en línea de forma efectiva, en un formato bilingüe que ayuda a mis compradores y vendedores. 10 de 10.",
    name: "Sol Ramírez",
    role: "Sol Ramírez Real Estate · Ajijic, México",
    lang: "es",
  },
  {
    quote:
      "I have known the founder of Doble AI for almost ten years, and what he and Gisella have created with their agency is nothing short of incredible. They helped me take my life's work, present it digitally and bilingually, and gave me a way to communicate what I do effectively. Their cultural and language understanding of the Latin American and United States markets cannot be overstated. A 10/10 agency.",
    name: "Alexander Estrada",
    role: "Filmmaker & Photographer · Colorado",
    lang: "en",
  },
  {
    quote:
      "What impressed us most was John's ability to identify meaningful opportunities and translate them into specific, actionable steps. His recommendations were thoughtful, detailed, and tailored to each business rather than relying on a one-size-fits-all approach.",
    name: "Portfolio owner",
    role: "Digital presence audits · Western New York",
    lang: "en",
  },
];

function Testimonials() {
  return (
    <section id="testimonials" className="py-24 px-6 border-t border-white/[0.06]">
      <div className="max-w-6xl mx-auto">
        <div className="inline-flex items-center gap-2 text-orange-500 text-xs font-semibold tracking-widest uppercase mb-6">
          <span className="w-6 h-px bg-orange-500" />
          Client words
        </div>
        <h2 className="text-4xl font-bold mb-4">In their own words. En sus propias palabras.</h2>
        <p className="text-[#a3a3a3] text-lg mb-14 max-w-2xl">
          Four clients, two countries, two languages. Unedited beyond punctuation.
        </p>

        <div className="grid md:grid-cols-2 gap-6">
          {testimonials.map((t) => (
            <figure
              key={t.name}
              className="bg-white/[0.03] border border-white/[0.06] rounded-2xl p-7 flex flex-col"
            >
              <span aria-hidden="true" className="text-orange-500 text-5xl leading-none font-serif mb-4">
                &ldquo;
              </span>
              <blockquote
                lang={t.lang}
                className="text-[#d4d4d4] text-sm leading-relaxed flex-1"
              >
                {t.quote}
              </blockquote>
              <figcaption className="mt-6 pt-5 border-t border-white/[0.06]">
                <p className="text-sm font-semibold text-white">{t.name}</p>
                <p className="text-xs text-[#a3a3a3] mt-1">{t.role}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Top: bio + John headshot */}
        <div className="grid md:grid-cols-2 gap-16 items-start mb-10">
          <div>
            <div className="inline-flex items-center gap-2 text-orange-500 text-xs font-semibold tracking-widest uppercase mb-6">
              <span className="w-6 h-px bg-orange-500" />
              Who we are
            </div>
            <h2 className="text-4xl font-bold leading-tight mb-6">
              Global thinkers.{" "}<br />Bilingual by nature.{" "}<br />Colorado-based.
            </h2>
            <p className="text-[#a3a3a3] text-lg leading-relaxed mb-6">
              Doble AI was founded by John and Gisella Rounds in the Eagle River Valley.
              John brings decades of global business development experience, having
              worked and traveled across more than 50 countries. He is bilingual in
              English and Spanish, and has spent his career helping businesses grow
              in complex, multicultural environments around the world.
            </p>
            <p className="text-[#a3a3a3] text-lg leading-relaxed">
              Gisella is originally from Peru. Her bilingual fluency and deep
              cultural knowledge aren&apos;t a feature we bolted on. They&apos;re
              the foundation of how we think about every client&apos;s market.
              Together, we combine genuine cross-cultural expertise with the latest
              AI tools to help Colorado businesses reach more customers and grow faster.
            </p>
          </div>
          <div className="relative w-full rounded-2xl overflow-hidden" style={{ aspectRatio: "3/4" }}>
            <Image
              src={johnRoundsPhoto}
              alt="John Rounds, founder of Doble AI"
              fill
              className="object-cover object-top"
            />
          </div>
        </div>

        {/* Couple photo — centered portrait */}
        <div className="mb-12 flex justify-center">
          <Image
            src={johnGisellaPhoto}
            alt="John and Gisella Rounds in Colorado"
            className="rounded-2xl object-cover"
            style={{ maxWidth: "500px", width: "100%", height: "auto" }}
          />
        </div>

        {/* Bottom: feature cards */}
        <div className="grid md:grid-cols-3 gap-4">
          {[
            {
              title: "Natively Bilingual",
              desc: "English and Spanish aren't two languages to us. They're two ways of thinking about your market.",
            },
            {
              title: "AI-Native",
              desc: "Doble AI runs entirely on the same compounding AI workspace we build for clients: persistent memory, accumulated skills, knowledge that carries from one project to the next. We don't recommend what we haven't built on.",
            },
            {
              title: "Rooted, not limited",
              desc: "We know the Vail, Roaring Fork, and Steamboat markets cold. That same system now ships projects across the country and into Mexico.",
            },
          ].map((p) => (
            <div
              key={p.title}
              className="bg-white/[0.03] border border-white/[0.08] rounded-2xl p-6"
            >
              <h3 className="font-semibold mb-2">{p.title}</h3>
              <p className="text-[#a3a3a3] text-sm leading-relaxed">{p.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── FAQ ── */
function FAQ() {
  return (
    <section className="py-24 px-6 border-t border-white/[0.06]">
      <div className="max-w-3xl mx-auto">
        <div className="inline-flex items-center gap-2 text-orange-500 text-xs font-semibold tracking-widest uppercase mb-6">
          <span className="w-6 h-px bg-orange-500" />
          Common questions
        </div>
        <h2 className="text-4xl font-bold mb-12">What people ask before they reach out.</h2>
        <div className="space-y-0 divide-y divide-white/[0.06]">
          {faqs.map(({ q, a }) => (
            <details
              key={q}
              className="group py-6"
            >
              <summary className="flex items-center justify-between gap-4 cursor-pointer list-none">
                <span className="text-lg font-semibold group-open:text-orange-400 transition-colors">
                  {q}
                </span>
                <span className="text-orange-500 text-xl flex-shrink-0 group-open:rotate-45 transition-transform duration-200">
                  +
                </span>
              </summary>
              <p className="mt-4 text-[#a3a3a3] leading-relaxed">{a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── Contact ── */
function Contact() {
  return (
    <section id="contact" className="py-24 px-6 border-t border-white/[0.06]">
      <div className="max-w-2xl mx-auto text-center">
        <div className="inline-flex items-center gap-2 text-orange-500 text-xs font-semibold tracking-widest uppercase mb-6">
          <span className="w-6 h-px bg-orange-500" />
          Get started
        </div>
        <h2 className="text-4xl font-bold mb-4">Start with a free snapshot.</h2>
        <p className="text-[#a3a3a3] text-lg mb-12">
          One page on where you stand: whether Google and the AI engines can find
          you, and the gaps worth fixing first. Back within two business days.
          No obligation, no pitch deck.
        </p>
        <AuditForm />
        <p className="text-[#666] text-sm mt-6">
          Prefer to talk?{" "}
          <a href="https://wa.me/19703762725" className="text-orange-500 hover:underline">
            Reach us on WhatsApp
          </a>
        </p>
      </div>
    </section>
  );
}
