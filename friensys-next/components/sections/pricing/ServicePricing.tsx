import Link from "next/link";
import { AuroraButton } from "@/components/ui/AuroraButton";
import { DynIcon } from "@/components/ui/DynIcon";
import { getServicePricing } from "@/lib/content";

export function ServicePricing() {
  return (
    <section className="py-24">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <h1 className="text-4xl font-bold text-text-primary sm:text-5xl">
            Pricing for software, workflow and AI projects
          </h1>
          <p className="mt-4 text-lg text-text-secondary">
            Scope, timeline and price are agreed before we write code. Here is how each type of work
            is priced and what changes the cost.
          </p>
          <p className="mt-4 text-text-secondary">
            Looking for our school software?{" "}
            <a
              href="#school-erp"
              className="font-medium text-accent-primary underline underline-offset-4"
            >
              See School ERP plans
            </a>
          </p>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-2">
          {getServicePricing().map((s) => (
            <article
              key={s.slug}
              className="flex flex-col rounded-[var(--radius-lg)] border border-border-subtle bg-bg-elevated p-6 shadow-sm sm:p-8"
            >
              <div className="flex items-center gap-3">
                <DynIcon name={s.icon} className="h-6 w-6 text-accent-primary" aria-hidden="true" />
                <h2 className="text-xl font-bold text-text-primary">{s.name}</h2>
              </div>
              <p className="mt-3 text-text-secondary">{s.summary}</p>
              <div className="my-6 border-y border-border-subtle py-5">
                {s.startingPrice && (
                  <p className="mb-1 text-2xl font-bold text-text-primary">From {s.startingPrice}</p>
                )}
                <p className="text-lg font-semibold text-text-primary">{s.model}</p>
              </div>
              <dl className="flex-1 space-y-5 text-sm">
                <div>
                  <dt className="font-semibold text-text-primary">Where we start</dt>
                  <dd className="mt-1 text-text-secondary">{s.startWith}</dd>
                </div>
                <div>
                  <dt className="font-semibold text-text-primary">What changes the price</dt>
                  <dd>
                    <ul className="mt-1 list-disc space-y-1 pl-5 text-text-secondary">
                      {s.drivers.map((d) => (
                        <li key={d}>{d}</li>
                      ))}
                    </ul>
                  </dd>
                </div>
              </dl>
              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
                <AuroraButton href={`/contact?intent=pricing-${s.slug}`}>Get a quote</AuroraButton>
                <Link
                  href={s.href}
                  className="text-sm font-medium text-accent-primary underline-offset-4 hover:underline"
                >
                  About this service
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
