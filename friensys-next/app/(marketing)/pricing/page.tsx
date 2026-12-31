import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { getFaqs } from "@/lib/content";
import { ServicePricing } from "@/components/sections/pricing/ServicePricing";
import { PricingTiers } from "@/components/sections/pricing/PricingTiers";
import { CTASection } from "@/components/sections/shared/CTASection";
import { FAQSchema } from "@/components/seo/FAQSchema";

export const metadata: Metadata = buildMetadata({
  title: "Pricing: Software, AI & School ERP",
  description:
    "How Friensys prices custom software, enterprise solutions, workflow automation and AI integration, plus School ERP plans. Price agreed before we build.",
  path: "/pricing",
});

export default function PricingPage() {
  const faqs = getFaqs("pricing");
  return (
    <>
      <FAQSchema faqs={faqs} />
      <ServicePricing />
      <PricingTiers />
      <section className="py-16">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-text-primary mb-8 text-center">
            Frequently asked questions
          </h2>
          <dl className="space-y-6">
            {faqs.map(({ q, a }) => (
              <div key={q}>
                <dt className="font-semibold text-text-primary">{q}</dt>
                <dd className="mt-2 text-sm text-text-secondary">{a}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
      <CTASection
        title="Get a price for your project."
        subtitle="Tell us the problem you want solved. We'll agree the scope, timeline and price with you before any code is written."
        primaryLabel="Ask for a quote"
        primaryHref="/contact?intent=pricing"
      />
    </>
  );
}
