import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getSolution, getSolutions } from "@/lib/content";
import { buildMetadata } from "@/lib/seo";
import { buildBreadcrumbSchema, buildFAQSchema } from "@/lib/schema";
import { CTASection } from "@/components/sections/shared/CTASection";
import { JsonLd } from "@/components/seo/JsonLd";
import { AuroraButton } from "@/components/ui/AuroraButton";
import { Badge } from "@/components/ui/Badge";
import { DynIcon } from "@/components/ui/DynIcon";
import { CheckCircle2 } from "lucide-react";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return getSolutions().map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const solution = getSolution(slug);
  if (!solution) return {};
  return buildMetadata({
    title: `${solution.name}: ${solution.tagline.replace(/\.$/, "")}`,
    description: solution.summary,
    path: `/solutions/${slug}`,
  });
}

export default async function SolutionPage({ params }: Props) {
  const { slug } = await params;
  const solution = getSolution(slug);
  if (!solution) notFound();

  return (
    <>
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", url: "/" },
          { name: "Solutions", url: "/solutions" },
          { name: solution.name, url: `/solutions/${solution.slug}` },
        ])}
      />
      <JsonLd data={buildFAQSchema(solution.faqs)} />

      <section className="py-20 md:py-28">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-[3fr_2fr] lg:items-center lg:px-8">
          <div>
            <div className="mb-6 flex flex-wrap items-center gap-2">
              <DynIcon name={solution.icon} className="mr-2 h-8 w-8 text-accent-primary" />
              {solution.areas.map((area) => (
                <Badge key={area}>{area}</Badge>
              ))}
            </div>
            <h1 className="mb-4 text-4xl font-bold text-text-primary md:text-5xl">
              {solution.name}
            </h1>
            <p className="mb-4 text-sm text-text-secondary">A Friensys application</p>
            <p className="mb-4 text-xl font-medium text-text-primary">{solution.tagline}</p>
            <p className="mb-8 max-w-2xl leading-relaxed text-text-secondary">{solution.summary}</p>
            <div className="flex flex-wrap gap-3">
              <AuroraButton href={`/contact?intent=${solution.slug}`}>Talk to our team</AuroraButton>
              <AuroraButton href="/solutions" variant="outline">
                All applications
              </AuroraButton>
            </div>
          </div>
          <dl className="space-y-6 rounded-[var(--radius-lg)] border border-border-subtle bg-bg-elevated p-8 text-sm">
            <div>
              <dt className="mb-2 font-semibold text-text-primary">Where it stands</dt>
              <dd>
                <Badge variant="roadmap">{solution.status.label}</Badge>
                <p className="mt-3 leading-relaxed text-text-secondary">{solution.status.detail}</p>
              </dd>
            </div>
            <div>
              <dt className="mb-1 font-semibold text-text-primary">Built for</dt>
              <dd className="text-text-secondary">{solution.sector}</dd>
            </div>
            <div>
              <dt className="mb-1 font-semibold text-text-primary">Built with</dt>
              <dd className="leading-relaxed text-text-secondary">{solution.stack.join(", ")}</dd>
            </div>
          </dl>
        </div>
      </section>

      <section className="bg-bg-elevated py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <h2 className="mb-6 text-3xl font-bold text-text-primary">The problem</h2>
          <p className="text-lg leading-relaxed text-text-secondary">{solution.problem}</p>
        </div>
      </section>

      <section className="py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <h2 className="mb-10 text-3xl font-bold text-text-primary">How it works</h2>
          <ol className="ml-4 space-y-8 border-l border-border-strong">
            {solution.steps.map((step, i) => (
              <li key={step.title} className="relative pl-10">
                <span className="absolute -left-4 top-0 flex h-8 w-8 items-center justify-center rounded-full border border-border-strong bg-bg-elevated font-mono text-sm text-text-primary">
                  {i + 1}
                </span>
                <h3 className="mb-1 pt-1 font-semibold text-text-primary">{step.title}</h3>
                <p className="leading-relaxed text-text-secondary">{step.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-bg-elevated py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="mb-10 text-center text-3xl font-bold text-text-primary">What it does</h2>
          <div className="flex flex-wrap justify-center gap-6">
            {solution.capabilities.map((capability) => (
              <div
                key={capability.area}
                className="w-full rounded-[var(--radius-lg)] border border-border-subtle bg-bg-overlay p-8 md:max-w-sm"
              >
                <h3 className="mb-4 text-lg font-semibold text-text-primary">{capability.area}</h3>
                <ul className="space-y-3">
                  {capability.points.map((point) => (
                    <li key={point} className="flex items-start gap-3 text-sm text-text-secondary">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent-primary" />
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="mb-10 text-center text-3xl font-bold text-text-primary">
            Safeguards built in
          </h2>
          <div className="grid gap-8 md:grid-cols-3">
            {solution.safeguards.map((item) => (
              <div key={item.title}>
                <h3 className="mb-2 font-semibold text-text-primary">{item.title}</h3>
                <p className="text-sm leading-relaxed text-text-secondary">{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-bg-elevated py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <h2 className="mb-8 text-3xl font-bold text-text-primary">Questions</h2>
          <dl className="space-y-6">
            {solution.faqs.map(({ q, a }) => (
              <div key={q}>
                <dt className="font-semibold text-text-primary">{q}</dt>
                <dd className="mt-2 leading-relaxed text-text-secondary">{a}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <CTASection
        title="Need something like this?"
        subtitle="Tell us how your process works today, and we'll talk through what a first version could look like."
        primaryLabel="Talk to our team"
        primaryHref={`/contact?intent=${solution.slug}`}
        secondaryLabel="See all applications"
        secondaryHref="/solutions"
      />
    </>
  );
}
