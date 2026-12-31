import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { buildMetadata } from "@/lib/seo";
import { getProducts, getServices, getSolutions } from "@/lib/content";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { AuroraButton } from "@/components/ui/AuroraButton";
import { DynIcon } from "@/components/ui/DynIcon";
import { CTASection } from "@/components/sections/shared/CTASection";
import { Leadership } from "@/components/sections/home/Leadership";
import { JsonLd } from "@/components/seo/JsonLd";
import { buildLocalBusinessSchema } from "@/lib/schema";
import { site } from "@/lib/site";

export const metadata: Metadata = buildMetadata({
  title: "About Friensys Info Labs — Building Software Since 2017",
  description:
    "Friensys Info Labs is a founder-led AI and software engineering company in Greater Noida. We build software for growing businesses and run our own products.",
  path: "/about",
});

const facts = [
  { label: "Building since", value: "2017" },
  { label: "Incorporated", value: "2022" },
  { label: "Based in", value: "Greater Noida, India" },
  { label: "Led by", value: "Vikram Kumar and Nidhi Priya" },
];

const beliefs = [
  {
    title: "Start with one problem",
    body: "We write down the business problem and the number it should move before we talk about technology.",
  },
  {
    title: "Agree the price first",
    body: "Scope, timeline and cost are fixed before we write code, and you see working software every week.",
  },
  {
    title: "Keep people in charge of AI",
    body: "A person approves anything that touches your customers or your money.",
  },
];

const timeline = [
  { year: "2017", event: "Product development begins in Greater Noida, with the first School ERP deployment." },
  { year: "2018", event: "Branded parent app launched." },
  { year: "2019", event: "CBSE and ICSE report card automation shipped." },
  { year: "2020", event: "Online class module released during the COVID-19 school closures." },
  { year: "2021", event: "Partnership with DigitechNomads for enterprise sales." },
  { year: "2022", event: "Incorporated as Friensys Info Labs. Transport GPS and online fee payments launched." },
  { year: "2023", event: "Customer Loyalty platform released." },
  { year: "2024", event: "Education CRM announced, along with our plans for AI in school administration." },
];

const productSlugs = ["school-erp", "education-crm", "customer-loyalty", "escalation"];

export default function AboutPage() {
  const products = getProducts().filter((p) => productSlugs.includes(p.slug));

  return (
    <>
      <JsonLd data={buildLocalBusinessSchema()} />

      <section className="py-20 sm:py-28">
        <div className="mx-auto grid max-w-[1200px] gap-12 px-4 sm:px-6 lg:grid-cols-[3fr_2fr] lg:items-center lg:px-8">
          <div>
            <SectionHeading
              as="h1"
              align="left"
              title="We build software for businesses, and run our own"
              subtitle="Friensys Info Labs is a founder-led team in Greater Noida. We build custom software, automate workflows and add AI for startups, SMEs and mid-size businesses."
            />
            <div className="mt-8 flex flex-wrap gap-4">
              <AuroraButton href="/contact?intent=consultation">Book a free consultation</AuroraButton>
              <AuroraButton href="/case-studies" variant="outline">
                See our work
              </AuroraButton>
            </div>
          </div>
          <dl className="divide-y divide-border-subtle rounded-[var(--radius-xl)] border border-border-subtle bg-bg-elevated px-7 shadow-sm">
            {facts.map(({ label, value }) => (
              <div key={label} className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 py-5">
                <dt className="text-sm text-text-secondary">{label}</dt>
                <dd className="font-semibold text-text-primary">{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="border-y border-border-subtle bg-bg-elevated py-20">
        <div className="mx-auto grid max-w-[1200px] gap-8 px-4 sm:px-6 lg:grid-cols-[2fr_3fr] lg:gap-16 lg:px-8">
          <h2 className="text-3xl font-bold leading-tight text-text-primary sm:text-4xl">
            It started with one school
          </h2>
          <div className="space-y-5 text-lg leading-relaxed text-text-secondary">
            <p>
              School offices were losing hours every day to fee reconciliation, attendance registers
              and report cards. We built the first version of our School ERP to take that work off
              their hands, and it went live at a school in Greater Noida.
            </p>
            <p>
              Running that product taught us what happens after launch: the support calls, the odd
              cases, the changes nobody planned for. We went on to build platforms for admissions,
              customer loyalty and complaint handling.
            </p>
            <p>
              Today we bring that experience to other companies. We build new products and AI
              solutions, and we modernise and support the systems businesses already rely on.
            </p>
          </div>
        </div>
      </section>

      <Leadership title="Meet the founders" />

      <section className="border-y border-border-subtle bg-bg-elevated py-20">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <h2 className="mb-12 text-3xl font-bold text-text-primary sm:text-4xl">What we do</h2>
          <div className="grid gap-12 lg:grid-cols-[3fr_2fr] lg:gap-16">
            <div>
              <h3 className="mb-4 font-semibold text-text-primary">For your business</h3>
              <ul className="divide-y divide-border-subtle border-y border-border-subtle">
                {getServices().map((s) => (
                  <li key={s.slug}>
                    <Link href={`/services/${s.slug}`} className="group flex items-start gap-4 py-5">
                      <DynIcon
                        name={s.icon}
                        className="mt-0.5 h-5 w-5 shrink-0 text-accent-primary"
                        aria-hidden="true"
                      />
                      <span className="flex-1">
                        <span className="block font-semibold text-text-primary group-hover:text-accent-primary">
                          {s.name}
                        </span>
                        <span className="mt-1 block text-sm leading-relaxed text-text-secondary">
                          {s.short}
                        </span>
                      </span>
                      <ArrowRight
                        className="mt-1 h-4 w-4 shrink-0 text-text-muted group-hover:text-accent-primary"
                        aria-hidden="true"
                      />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="mb-4 font-semibold text-text-primary">Products we own and run</h3>
              <ul className="divide-y divide-border-subtle border-y border-border-subtle">
                {products.map((p) => (
                  <li key={p.slug}>
                    <Link
                      href={`/products/${p.slug}`}
                      className="group flex items-center gap-4 py-5 font-semibold text-text-primary hover:text-accent-primary"
                    >
                      <DynIcon
                        name={p.icon}
                        className="h-5 w-5 shrink-0 text-accent-primary"
                        aria-hidden="true"
                      />
                      <span className="flex-1">{p.name}</span>
                      <ArrowRight
                        className="h-4 w-4 shrink-0 text-text-muted group-hover:text-accent-primary"
                        aria-hidden="true"
                      />
                    </Link>
                  </li>
                ))}
              </ul>
              <h3 className="mb-4 mt-10 font-semibold text-text-primary">New, preparing for launch</h3>
              <ul className="divide-y divide-border-subtle border-y border-border-subtle">
                {getSolutions().map((s) => (
                  <li key={s.slug}>
                    <Link
                      href={`/solutions/${s.slug}`}
                      className="group flex items-center gap-4 py-5 font-semibold text-text-primary hover:text-accent-primary"
                    >
                      <DynIcon
                        name={s.icon}
                        className="h-5 w-5 shrink-0 text-accent-primary"
                        aria-hidden="true"
                      />
                      <span className="flex-1">{s.name}</span>
                      <ArrowRight
                        className="h-4 w-4 shrink-0 text-text-muted group-hover:text-accent-primary"
                        aria-hidden="true"
                      />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <h2 className="mb-10 text-3xl font-bold text-text-primary sm:text-4xl">How we work</h2>
          <div className="grid gap-10 md:grid-cols-3">
            {beliefs.map(({ title, body }) => (
              <div key={title}>
                <h3 className="text-lg font-semibold text-text-primary">{title}</h3>
                <p className="mt-2 leading-relaxed text-text-secondary">{body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-border-subtle bg-bg-elevated py-20">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <h2 className="mb-12 text-3xl font-bold text-text-primary sm:text-4xl">Our journey</h2>
          <ol className="grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {timeline.map(({ year, event }) => (
              <li key={year} className="border-t-2 border-accent-primary pt-4">
                <p className="text-xl font-bold text-text-primary">{year}</p>
                <p className="mt-2 text-sm leading-relaxed text-text-secondary">{event}</p>
              </li>
            ))}
          </ol>
          <p className="mt-14 max-w-3xl border-t border-border-subtle pt-8 text-text-secondary">
            For larger school groups and education chains, we work with{" "}
            <a
              href={site.partners.digitechnomads}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-accent-primary underline underline-offset-4"
            >
              DigitechNomads
            </a>
            , our partner for enterprise sales and implementation.
          </p>
        </div>
      </section>

      <CTASection
        title="Let's talk about what you're building"
        subtitle="We respond within 24 hours on business days."
      />
    </>
  );
}
