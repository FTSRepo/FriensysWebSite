import type { Metadata } from "next";
import Image from "next/image";
import { BarChart3, CheckCircle2, FileText, Inbox, Megaphone, Plug, ShieldCheck, Users } from "lucide-react";
import { buildMetadata } from "@/lib/seo";
import { buildBreadcrumbSchema, buildProductSchema } from "@/lib/schema";
import { getFaqs, getProduct } from "@/lib/content";
import { JsonLd } from "@/components/seo/JsonLd";
import { FAQSchema } from "@/components/seo/FAQSchema";
import { AuroraButton } from "@/components/ui/AuroraButton";
import { BrowserFrame } from "@/components/ui/BrowserFrame";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CTASection } from "@/components/sections/shared/CTASection";
import { MessageCard } from "@/components/sections/messaging/MessageCard";

/* Meta does not allow "WhatsApp" in a product name or logo: describe what the product does, never "Friensys WhatsApp". */
const PORTAL = "messaging.friensys.com";
const PATH = "/products/messaging";
const DEMO = "/contact?intent=messaging";
const product = getProduct("messaging")!;

export const metadata: Metadata = buildMetadata({
  title: product.seoTitle ?? product.name,
  description: product.seoDescription,
  path: PATH,
  ogImage: "/messaging/og.png",
});

const tour = [
  {
    title: "Send a campaign and follow every recipient",
    body: "Choose an approved template, load a CSV file or paste numbers, and check the list before it goes out. The campaign page then shows who received it, who read it and what failed.",
    points: ["Up to 10,000 recipients in one campaign", "Repeated numbers are sent once", "Retry failed messages with one click"],
    image: "campaign",
    alt: "Campaign page with sent, delivered, read and failed counts and a status for each recipient",
  },
  {
    title: "See results and cost, day by day",
    body: "Analytics shows how many messages were sent, delivered, read and failed. Next to it you see Meta's approximate charges, so a campaign's cost is not a surprise at the end of the month.",
    points: ["Any period of up to 92 days", "Filter by WhatsApp number", "Approximate cost by day, category and country"],
    image: "analytics",
    alt: "Analytics page with a chart of messages by day and totals for sent, delivered, read and failed",
  },
  {
    title: "Read replies and respect opt-outs",
    body: "Replies to your numbers arrive in one inbox your team can open. When someone writes STOP, they go on the opt-out list and later sends to them are blocked. START brings them back.",
    points: ["One inbox for all your numbers", "STOP and START handled automatically", "Add or remove opt-outs by hand"],
    image: "inbox",
    alt: "Inbox listing messages received from customers",
  },
];

const features = [
  { icon: Megaphone, title: "Campaigns", body: "Personalise each message with columns from your file. Rows with problems are listed before sending and can be downloaded, corrected and sent again." },
  { icon: FileText, title: "Templates", body: "Write a template with a live preview, submit it to Meta and see whether it was approved, or why it was rejected." },
  { icon: BarChart3, title: "Delivery tracking", body: "Each message has its own status, times and failure reason. Temporary failures are retried automatically." },
  { icon: Inbox, title: "Replies", body: "Customer replies appear in the portal, and can also be passed to your own ERP or CRM as they arrive." },
  { icon: Users, title: "Team roles", body: "Owners manage people and keys, operators send, and viewers only look. Everyone has their own login." },
  { icon: ShieldCheck, title: "Protection built in", body: "Meta access tokens are stored encrypted. API keys can be limited to certain actions, given an end date and revoked." },
];

const useCases = [
  { title: "Retail and distribution", body: "Order updates, invoices, payment reminders and festive offers." },
  { title: "Schools and institutes", body: "Fee reminders, exam notices, holidays and admission follow-ups." },
  { title: "Clinics", body: "Appointment confirmations, reminders and changes to timings." },
  { title: "Finance and services", body: "Due-date reminders, receipts and document requests." },
];

const steps = [
  { title: "Connect your number", body: "We help you connect your WhatsApp Business account and number." },
  { title: "Get templates approved", body: "Write your first messages in the portal and submit them to Meta." },
  { title: "Send from the portal or your software", body: "Start with a CSV list. Connect your ERP or CRM when you are ready." },
];

const apiPoints = [
  { title: "No double sending", body: "Repeat a request with the same Idempotency-Key and you get the original message back." },
  { title: "Signed webhooks", body: "Status changes, replies and template decisions reach your system with a signature you can check." },
  { title: "Your own reference", body: "Send your invoice or order number and get it back with every status update." },
];

const apiExample = `POST /v1/messages
X-Api-Key: wak_…
Idempotency-Key: invoice-2026-000123

{
  "to": "+91 98765 43210",
  "clientReference": "INV-2026-000123",
  "template": {
    "name": "invoice_ready",
    "language": "en",
    "bodyParams": ["Asha", "₹4,250", "25 Dec"]
  }
}

202 Accepted
{ "id": "6f1c…", "status": "queued" }`;

const wrap = "mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8";

export default function MessagingPage() {
  const faqs = getFaqs("messaging");
  return (
    <>
      <JsonLd
        data={buildProductSchema({
          name: product.name,
          description: product.summary,
          url: PATH,
          image: product.hero,
          operatingSystem: "Web",
        })}
      />
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", url: "/" },
          { name: "Products", url: "/products" },
          { name: product.name, url: PATH },
        ])}
      />
      <FAQSchema faqs={faqs} />

      <section className="bg-gradient-to-br from-[#4646E0] to-[#26269A] py-20 text-white md:py-28">
        <div className={`${wrap} grid gap-14 lg:grid-cols-[1.15fr_1fr] lg:items-center`}>
          <div>
            <div className="mb-8 flex items-center gap-3">
              <Image src="/messaging/icon.svg" alt="" width={48} height={48} className="rounded-xl ring-1 ring-white/40" />
              <p className="text-lg font-semibold">Friensys Messaging</p>
              <span className="rounded-full bg-[#5EEAD4] px-2.5 py-0.5 text-xs font-semibold text-[#0F172A]">New</span>
            </div>
            <h1 className="text-4xl font-bold leading-[1.08] sm:text-5xl lg:text-6xl">
              Every message, <br className="hidden sm:block" />
              from sent to read.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-indigo-100">
              Send WhatsApp campaigns, reminders and order updates from a simple portal or straight
              from your ERP. See what happened to each one, and roughly what it cost.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <AuroraButton href={DEMO} size="lg" className="bg-[#5EEAD4] text-[#0F172A] hover:bg-[#99F6E4] focus-visible:outline-white">
                Book a demo
              </AuroraButton>
              <a
                href={`https://${PORTAL}`}
                className="inline-flex items-center justify-center rounded-[var(--radius-md)] border border-white/50 px-7 py-3.5 text-lg font-medium transition-colors hover:border-white hover:bg-white/10 focus-visible:outline-white"
              >
                Customer login
              </a>
            </div>
          </div>
          <MessageCard />
        </div>
      </section>

      <section className="py-24">
        <div className={wrap}>
          <SectionHeading title="A look inside the portal" subtitle="Screens from the product, shown with sample data." />
          <div className="mt-16 space-y-24">
            {tour.map((item, i) => (
              <div key={item.image} className="grid gap-10 lg:grid-cols-[2fr_3fr] lg:items-center">
                <div className={i % 2 ? "lg:order-last" : undefined}>
                  <h3 className="text-2xl font-bold text-text-primary sm:text-3xl">{item.title}</h3>
                  <p className="mt-4 leading-relaxed text-text-secondary">{item.body}</p>
                  <ul className="mt-6 space-y-3">
                    {item.points.map((point) => (
                      <li key={point} className="flex items-start gap-3 text-sm text-text-primary">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent-cyan" aria-hidden="true" />
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>
                <BrowserFrame src={`/messaging/${item.image}.webp`} alt={item.alt} width={1600} height={1000} url={PORTAL} />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-border-subtle bg-bg-elevated py-24">
        <div className={wrap}>
          <SectionHeading title="What you get" />
          <div className="mt-14 grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {features.map(({ icon: Icon, title, body }) => (
              <div key={title}>
                <Icon className="h-6 w-6 text-accent-primary" aria-hidden="true" />
                <h3 className="mt-4 text-lg font-semibold text-text-primary">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-text-secondary">{body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="developers" className="scroll-mt-20 bg-bg-dark py-24 text-white">
        <div className={`${wrap} grid gap-12 lg:grid-cols-2 lg:items-center`}>
          <div className="min-w-0">
            <p className="flex items-center gap-2 text-sm font-semibold text-[#5EEAD4]">
              <Plug className="h-4 w-4" aria-hidden="true" /> For developers
            </p>
            <h2 className="mt-4 text-3xl font-bold sm:text-4xl">Connect your ERP or CRM with one API</h2>
            <p className="mt-4 leading-relaxed text-slate-300">
              Post an invoice in your software and the customer gets it on WhatsApp. The REST API
              works with any system that can make an HTTPS request.
            </p>
            <dl className="mt-8 space-y-5">
              {apiPoints.map(({ title, body }) => (
                <div key={title}>
                  <dt className="font-semibold">{title}</dt>
                  <dd className="mt-1 text-sm leading-relaxed text-slate-300">{body}</dd>
                </div>
              ))}
            </dl>
          </div>
          <pre
            tabIndex={0}
            aria-label="Example API request and response"
            className="min-w-0 overflow-x-auto rounded-[var(--radius-lg)] border border-slate-700 bg-slate-900 p-6 font-mono text-[13px] leading-relaxed text-slate-200"
          >
            <code>{apiExample}</code>
          </pre>
        </div>
      </section>

      <section className="py-24">
        <div className={`${wrap} grid gap-16 lg:grid-cols-2`}>
          <div>
            <h2 className="text-3xl font-bold text-text-primary">Where teams can use it</h2>
            <dl className="mt-8 divide-y divide-border-subtle border-y border-border-subtle">
              {useCases.map(({ title, body }) => (
                <div key={title} className="py-5">
                  <dt className="font-semibold text-text-primary">{title}</dt>
                  <dd className="mt-1 text-sm leading-relaxed text-text-secondary">{body}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div>
            <h2 className="text-3xl font-bold text-text-primary">How to start</h2>
            <ol className="mt-8 space-y-8">
              {steps.map(({ title, body }, i) => (
                <li key={title} className="flex gap-4">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-accent-primary text-sm font-semibold text-white">
                    {i + 1}
                  </span>
                  <div>
                    <h3 className="pt-1.5 font-semibold text-text-primary">{title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-text-secondary">{body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="border-t border-border-subtle bg-bg-elevated py-24">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <h2 className="mb-8 text-3xl font-bold text-text-primary">Questions</h2>
          <dl className="space-y-6">
            {faqs.map(({ q, a }) => (
              <div key={q}>
                <dt className="font-semibold text-text-primary">{q}</dt>
                <dd className="mt-2 leading-relaxed text-text-secondary">{a}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-12 text-xs text-text-muted">
            WhatsApp and Meta are trademarks of Meta Platforms, Inc. Friensys Messaging is a product
            of Friensys and is not endorsed by Meta.
          </p>
        </div>
      </section>

      <CTASection
        title="See it with your own messages"
        subtitle="Tell us what you send today and which software you use. We'll show you how it would work in Friensys Messaging."
        primaryLabel="Book a demo"
        primaryHref={DEMO}
      />
    </>
  );
}
