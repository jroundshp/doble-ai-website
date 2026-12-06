import type { Metadata } from "next";
import Footer from "../components/Footer";
import Nav from "../components/Nav";

/* ── REVIEW PAGE (2026-12-06) ──
   Live for John to review on site. noindex, not in sitemap.ts, not linked from
   Nav, homepage, llms.txt or the pricing lockstep places. Before launch: remove
   the review banner, drop robots noindex, add to sitemap, put the price in all
   four lockstep places, and ship the ES twin once Gisela approves it
   (draft: ~/Desktop/Claude/doble-owner-setup/02-offer-page-ES.md). */
export const metadata: Metadata = {
  title: "The Owner's Setup: your business, set up to run on AI",
  description:
    "We build the AI setup we run our own work on, fitted to your business: a folder your assistant reads first, a brief, six roles for your trade and two scheduled jobs. On Claude or Grok Bot, in English, Spanish or both.",
  robots: { index: false, follow: false },
};

const BUILD = [
  [
    "A folder your AI reads before it does anything",
    "Your services, prices, hours, regular customers, the way you write, and the questions you answer every week. With it, the assistant already knows your business when you open it.",
  ],
  [
    "A brief that tells it how you work",
    "What it can do on its own, what it drafts for you to approve, and what it never touches.",
  ],
  [
    "Six roles picked for your trade",
    "Each one is a finished instruction file that reads your folder first. A café gets review replies, a weekly sales recap from Square or Toast, social captions and catering quotes. A real estate office gets listing write-ups, monthly market notes and follow-ups after a showing. A contractor gets summaries of new public bids, proposal drafts and invoice follow-ups.",
  ],
  [
    "Two jobs that run on a schedule",
    "A morning brief before you open, or a report in your inbox at 6 a.m. every Monday. One contractor we work with is set up to get a scan of every new public bid in their state that way.",
  ],
  [
    "One hour of training, then a check-in at 30 days",
    "At the check-in we look at what you used and what you didn't, and change the roles to match.",
  ],
];

const TOOLS = [
  [
    "Claude",
    "Deep work on your files and documents: long contracts, financials, bid packets, and reports built from them.",
  ],
  [
    "Grok Bot",
    "Runs your routines on a schedule in the cloud, like a morning brief, even with your laptop closed. Also the easiest place to start.",
  ],
  [
    "Both",
    "Our own setup. Claude does the work and Grok Bot checks it. Each one catches things the other misses.",
  ],
];

const faqs = [
  {
    q: "Do I need to be technical?",
    a: "No. If you can use email, you can use this. We do the setup and show you how to change it.",
  },
  {
    q: "What happens when the AI tools change?",
    a: "They change often. The folder and the brief stay the same, and those are most of the work. If a tool change breaks a role in the first 30 days, we fix it as part of the setup. After that, Doble Presence clients get it fixed inside the month.",
  },
  {
    q: "Can I do this myself?",
    a: "Yes. Some owners build it themselves; others would rather spend that time on the business. Either way, the call is a good place to find out which you are.",
  },
  {
    q: "Who sees my information?",
    a: "Your folder lives in your own account, on your own plan. We work in it during setup and hand it back.",
  },
  {
    q: "How many hours will it save me?",
    a: "We don't quote a number, because we haven't measured it for clients yet. We'll measure yours at the 30-day check-in.",
  },
];

export default function OwnerSetup() {
  return (
    <main className="min-h-screen bg-[#0a0a0a] text-[#f5f5f5]">
      <Nav toggleHref="/es" />

      {/* ── Review banner (remove before launch) ── */}
      <div className="pt-24 px-6">
        <div className="max-w-4xl mx-auto bg-yellow-400/10 border border-yellow-400/40 text-yellow-200 rounded-xl px-6 py-5 text-sm leading-relaxed">
          <p className="font-semibold mb-2">Review draft, not linked anywhere, hidden from search.</p>
          <p>
            Open before launch: name; price ($2,500 / $3,500 proposed); credit
            toward Presence or not; Grok Bot email/calendar triggers (verify
            before any claim); plan prices; support after 30 days for non-Presence
            buyers; Spanish page waiting on Gisela.
          </p>
        </div>
      </div>

      {/* ── Hero ── */}
      <section className="pt-16 pb-20 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 text-orange-500 text-xs font-semibold tracking-widest uppercase mb-8">
            <span className="w-6 h-px bg-orange-500" />
            Claude · Grok Bot · English · Español
          </div>
          <h1 className="text-5xl md:text-6xl font-bold leading-[1.05] tracking-tight mb-8">
            The Owner&apos;s{" "}<br />
            <span className="text-orange-500">Setup.</span>
          </h1>
          <p className="text-xl text-[#a3a3a3] leading-relaxed mb-10">
            Your business, set up to run on AI. We use Claude and Grok Bot every
            day, for our own work and our clients&apos;. This is that system,
            fitted to your business and handed to you to keep.
          </p>
          <div className="flex flex-wrap gap-x-10 gap-y-4 text-sm text-[#a3a3a3] mb-12">
            <span>
              <span className="text-orange-500 font-semibold">$2,500</span> one
              time, one language
            </span>
            <span>
              <span className="text-orange-500 font-semibold">$3,500</span> one
              time, bilingual
            </span>
            <span>
              <span className="text-orange-500 font-semibold">Included</span> in
              Doble Presence
            </span>
          </div>
          <div className="flex flex-wrap gap-4">
            <a
              href="/#contact"
              className="bg-orange-500 hover:bg-orange-400 text-white font-semibold px-8 py-4 rounded-full transition-colors"
            >
              Book a 20-minute call
            </a>
            <a
              href="#build"
              className="border border-white/20 hover:border-white/40 text-white font-semibold px-8 py-4 rounded-full transition-colors"
            >
              What we build
            </a>
          </div>
        </div>
      </section>

      {/* ── What we build ── */}
      <section id="build" className="py-24 px-6 border-y border-white/[0.06]">
        <div className="max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 text-orange-500 text-xs font-semibold tracking-widest uppercase mb-6">
            <span className="w-6 h-px bg-orange-500" />
            What we build
          </div>
          <h2 className="text-4xl font-bold leading-tight mb-12">
            The folder and the brief are most of the work.
          </h2>
          <div className="space-y-px">
            {BUILD.map(([name, detail]) => (
              <div
                key={name}
                className="bg-white/[0.03] hover:bg-white/[0.06] border border-white/[0.06] p-6 transition-colors first:rounded-t-xl last:rounded-b-xl"
              >
                <h3 className="font-semibold mb-2">{name}</h3>
                <p className="text-[#a3a3a3] text-sm leading-relaxed">{detail}</p>
              </div>
            ))}
          </div>
          <p className="text-[#a3a3a3] leading-relaxed mt-8">
            You own every file. If you stop working with us, the setup keeps
            working.
          </p>
        </div>
      </section>

      {/* ── Claude or Grok Bot ── */}
      <section className="py-24 px-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold leading-tight mb-4">
            Claude or Grok Bot?
          </h2>
          <p className="text-[#a3a3a3] max-w-2xl mb-12 leading-relaxed">
            We run both, so we recommend whichever fits how you work. You
            don&apos;t have to pick before the call.
          </p>
          <div className="grid md:grid-cols-3 gap-6">
            {TOOLS.map(([name, detail]) => (
              <div
                key={name}
                className="bg-white/[0.03] border border-white/[0.06] rounded-xl p-6"
              >
                <h3 className="text-xl font-semibold text-orange-500 mb-3">{name}</h3>
                <p className="text-[#a3a3a3] text-sm leading-relaxed">{detail}</p>
              </div>
            ))}
          </div>
          <p className="text-[#a3a3a3] text-lg leading-relaxed mt-10 max-w-3xl">
            What you get is two AIs and a person on everything we build. We
            write each brief in Claude, then send it to Grok Bot to pick apart.
            Nearly every brief comes back with something worth fixing: a number
            that doesn&apos;t match its source, a gap in the plan, a claim
            nobody can back up. Because they come from different AI companies,
            they rarely miss the same thing. Then one of us reads it before we
            hand it to you, and Gisella, a native Spanish speaker, checks
            anything in Spanish. Mistakes get caught before they reach a
            customer, and the final product is better for it.
          </p>
        </div>
      </section>

      {/* ── Bilingual + what this isn't ── */}
      <section className="py-24 px-6 border-y border-white/[0.06]">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold leading-tight mb-6">
            In English, Spanish, or both.
          </h2>
          <p className="text-[#a3a3a3] text-lg leading-relaxed mb-16">
            Every role can work in both languages. If your customers write to you
            in Spanish, the review replies, captions and follow-ups go out in
            Spanish. Every role is set up in native Spanish and checked by a native
            speaker, not machine translated.
          </p>
          <h2 className="text-3xl font-bold leading-tight mb-6">What this isn&apos;t.</h2>
          <ul className="space-y-4 text-[#a3a3a3] text-lg leading-relaxed">
            <li>It isn&apos;t a prompt pack. It&apos;s one business, yours, set up properly.</li>
            <li>
              It won&apos;t pick your customers or make your decisions. Pricing,
              hiring and anything that goes out under your name stay with you.
            </li>
            <li>
              Your AI plan is yours, paid directly to the AI company. We
              don&apos;t resell it.
            </li>
          </ul>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section className="py-24 px-6">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-4xl font-bold mb-12">Questions.</h2>
          <div className="space-y-10">
            {faqs.map(({ q, a }) => (
              <div key={q}>
                <h3 className="text-xl font-semibold mb-3">{q}</h3>
                <p className="text-[#a3a3a3] leading-relaxed">{a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="py-24 px-6 border-t border-white/[0.06]">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-4">Book a 20-minute call.</h2>
          <p className="text-[#a3a3a3] text-lg mb-10 leading-relaxed">
            Tell us what your week looks like. We&apos;ll tell you which roles
            we&apos;d build first and which assistant fits.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <a
              href="/#contact"
              className="bg-orange-500 hover:bg-orange-400 text-white font-semibold px-8 py-4 rounded-full transition-colors"
            >
              Get in touch
            </a>
            <a
              href="tel:+19704064630"
              className="border border-white/20 hover:border-white/40 text-white font-semibold px-8 py-4 rounded-full transition-colors"
            >
              Call (970) 406-4630
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
