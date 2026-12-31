import Link from "next/link";
import { getSolutionApproach, getSolutionPillars, getSolutions } from "@/lib/content";
import { buildMetadata } from "@/lib/seo";
import { buildBreadcrumbSchema } from "@/lib/schema";
import { SolutionCard } from "@/components/marketing/SolutionCard";
import { CTASection } from "@/components/sections/shared/CTASection";
import { JsonLd } from "@/components/seo/JsonLd";
import { AuroraButton } from "@/components/ui/AuroraButton";
import { DynIcon } from "@/components/ui/DynIcon";

export const metadata = buildMetadata({
  title: "CRM, AI & Workflow Automation for Indian Businesses",
  description:
    "Custom CRM, AI and workflow software for distributors, lenders and brands. WhatsApp ordering, TallyPrime sync, lending operations and social replies.",
  path: "/solutions",
});

export default function SolutionsPage() {
  const solutions = getSolutions();

  return (
    <>
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", url: "/" },
          { name: "Solutions", url: "/solutions" },
        ])}
      />

      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <h1 className="mb-6 text-4xl font-bold text-text-primary md:text-6xl">
            CRM, AI and workflow software built around how you work
          </h1>
          <p className="mx-auto mb-8 max-w-2xl text-lg text-text-secondary">
            Your customers are on WhatsApp, your accounts are in Tally and your approvals happen
            over the phone. We connect them into one system your team can rely on.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <AuroraButton href="/contact?intent=solutions">Discuss your workflow</AuroraButton>
            <AuroraButton href="#applications" variant="outline">
              See the applications
            </AuroraButton>
          </div>
        </div>
      </section>

      <section className="bg-bg-elevated py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="mb-12 text-center text-3xl font-bold text-text-primary">What we do</h2>
          <div className="grid gap-6 lg:grid-cols-3">
            {getSolutionPillars().map((pillar) => (
              <div
                key={pillar.area}
                className="flex flex-col rounded-[var(--radius-lg)] border border-border-subtle bg-bg-overlay p-8"
              >
                <DynIcon name={pillar.icon} className="mb-4 h-8 w-8 text-accent-primary" />
                <h3 className="mb-3 text-xl font-semibold text-text-primary">{pillar.title}</h3>
                <p className="mb-6 text-sm leading-relaxed text-text-secondary">{pillar.body}</p>
                <ul className="mb-6 space-y-2">
                  {pillar.points.map((point) => (
                    <li key={point} className="flex items-start gap-2 text-sm text-text-secondary">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-primary" />
                      {point}
                    </li>
                  ))}
                </ul>
                <p className="mt-auto border-t border-border-subtle pt-4 text-sm text-text-secondary">
                  Used in{" "}
                  {solutions
                    .filter((s) => s.areas.includes(pillar.area))
                    .map((s, i) => (
                      <span key={s.slug}>
                        {i > 0 && ", "}
                        <Link
                          href={`/solutions/${s.slug}`}
                          className="text-text-primary underline underline-offset-4 hover:text-accent-primary"
                        >
                          {s.name}
                        </Link>
                      </span>
                    ))}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="applications" className="scroll-mt-16 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <h2 className="mb-4 text-3xl font-bold text-text-primary">Friensys applications</h2>
            <p className="text-text-secondary">
              Built by Friensys and preparing for launch. Each page says what works today and what
              comes next.
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {solutions.map((s) => (
              <SolutionCard key={s.slug} solution={s} />
            ))}
          </div>
        </div>
      </section>

      <section className="bg-bg-elevated py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="mb-12 text-center text-3xl font-bold text-text-primary">
            How we would work with you
          </h2>
          <ol className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {getSolutionApproach().map((step, i) => (
              <li key={step.title}>
                <span className="font-mono text-sm text-accent-primary">{i + 1}</span>
                <h3 className="mb-2 mt-2 font-semibold text-text-primary">{step.title}</h3>
                <p className="text-sm leading-relaxed text-text-secondary">{step.body}</p>
              </li>
            ))}
          </ol>
          <p className="mt-12 text-center text-sm text-text-secondary">
            Read more:{" "}
            <Link
              href="/blog/ai-whatsapp-orders-tally-workflow"
              className="text-text-primary underline underline-offset-4 hover:text-accent-primary"
            >
              where AI helps in a WhatsApp ordering workflow, and where rules should decide
            </Link>
          </p>
        </div>
      </section>

      <CTASection
        title="Have a process that runs on WhatsApp and memory?"
        subtitle="Tell us how it works today. We'll tell you what is worth automating and what isn't."
        primaryLabel="Talk to our team"
        primaryHref="/contact?intent=solutions"
        secondaryLabel="See our school products"
        secondaryHref="/products"
      />
    </>
  );
}
