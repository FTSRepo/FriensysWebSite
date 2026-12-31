import Link from "next/link";
import {
  Activity,
  Code2,
  Compass,
  Eye,
  FlaskConical,
  GitBranch,
  GitPullRequest,
  Lock,
  Package,
  Rocket,
  ShieldCheck,
  Siren,
} from "lucide-react";
import { JsonLd } from "@/components/seo/JsonLd";
import { CTASection } from "@/components/sections/shared/CTASection";
import { AuroraButton } from "@/components/ui/AuroraButton";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { buildBreadcrumbSchema } from "@/lib/schema";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "How We Build: Development, DevOps & Security",
  description:
    "How Friensys builds software: a seven-stage development life cycle, automated DevOps releases and security checks from first design to daily running.",
  path: "/how-we-build",
});

const stages = [
  { name: "Discover", work: "Study the process, the users and the data. Agree the result to improve.", result: "Problem statement and success measure" },
  { name: "Plan", work: "Break the work into small releases and list the risks.", result: "Written scope, timeline and price" },
  { name: "Design", work: "Shape the screens, data model, integrations and access rules.", result: "Clickable screens and architecture plan" },
  { name: "Build", work: "Develop in weekly cycles, with every change reviewed.", result: "A working demo every week" },
  { name: "Test", work: "Check functions, integrations, speed and security. Your team tries it on real cases.", result: "Test results and your sign-off" },
  { name: "Release", work: "Go live in steps, with a way back if something goes wrong.", result: "Live system, training and documentation" },
  { name: "Improve", work: "Watch how it performs, fix issues and plan the next release.", result: "Support, updates and a measured result" },
];

const pipeline = [
  { icon: GitBranch, name: "Code", note: "Version control" },
  { icon: GitPullRequest, name: "Review", note: "Second pair of eyes" },
  { icon: FlaskConical, name: "Test", note: "Automated checks" },
  { icon: Package, name: "Build", note: "One container image" },
  { icon: Rocket, name: "Release", note: "Staged, reversible" },
  { icon: Activity, name: "Monitor", note: "Alerts and logs" },
];

const practices = [
  { name: "Automated pipeline", body: "Code checks, tests and builds run on every change. A failed check stops the release." },
  { name: "Infrastructure as code", body: "Servers and settings are defined in files with Terraform, so an environment can be rebuilt the same way." },
  { name: "Containers", body: "Docker packages the application once, so what we test is what goes live." },
  { name: "Separate environments", body: "Development, staging and production are kept apart. New work is tried in staging first." },
  { name: "Safe migration", body: "Old and new systems run side by side until the new one is proven." },
  { name: "Monitoring and recovery", body: "Health checks, logs and alerts, with backups and a tested way to restore them." },
  { name: "Cost control", body: "Cloud and AI usage are tracked, so you can see what drives the monthly bill." },
];

const security = [
  { icon: Compass, name: "Design", body: "List what could go wrong, decide who can see what, and collect only the data the system needs." },
  { icon: Code2, name: "Build", body: "Follow OWASP guidance, review every change, and keep passwords and keys out of the code." },
  { icon: ShieldCheck, name: "Test", body: "Check access rules, inputs and third-party packages for known weaknesses before release." },
  { icon: Lock, name: "Release", body: "Encrypt data in transit and at rest, and give each person and service only the access it needs." },
  { icon: Eye, name: "Run", body: "Apply security updates, keep audit logs of sensitive actions, and take regular backups." },
  { icon: Siren, name: "Respond", body: "Contain the problem, tell the people affected, fix the cause and record what changed." },
];

const aiSafeguards = [
  "Permissions for each tool an AI agent can use",
  "Human approval for money and customer actions",
  "Personal details removed where the AI doesn't need them",
  "A record of what was sent and what came back",
];

const container = "mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8";

export default function HowWeBuildPage() {
  return (
    <>
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", url: "/" },
          { name: "How we build", url: "/how-we-build" },
        ])}
      />

      <section className="py-20 sm:py-24">
        <div className={container}>
          <h1 className="max-w-3xl text-4xl font-bold leading-tight text-text-primary sm:text-5xl">
            How we build, release and protect your software
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-text-secondary">
            We work in short cycles, automate the path to your live system and treat security as part
            of every stage.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <AuroraButton href="/contact?intent=consultation" size="lg">
              Book a free consultation
            </AuroraButton>
            <AuroraButton href="/services" variant="outline" size="lg">
              See our services
            </AuroraButton>
          </div>
        </div>
      </section>

      <section id="life-cycle" className="scroll-mt-16 border-y border-border-subtle bg-bg-elevated py-20">
        <div className={container}>
          <SectionHeading
            title="Our development life cycle"
            subtitle="You see working software every week, and you know what you'll get at each stage."
            align="left"
          />
          <ol className="mt-12">
            {stages.map((s, i) => (
              <li
                key={s.name}
                className="relative grid gap-x-8 gap-y-2 pb-9 pl-14 last:pb-0 md:grid-cols-[9rem_1fr_18rem]"
              >
                {i < stages.length - 1 && (
                  <span aria-hidden="true" className="absolute bottom-0 left-[17px] top-9 w-0.5 bg-accent-primary/20" />
                )}
                <span
                  aria-hidden="true"
                  className="absolute left-0 top-0 flex h-9 w-9 items-center justify-center rounded-full bg-accent-primary text-sm font-semibold text-white"
                >
                  {i + 1}
                </span>
                <h3 className="pt-1 text-lg font-semibold text-text-primary">{s.name}</h3>
                <p className="text-text-secondary md:pt-1.5">{s.work}</p>
                <p className="text-sm text-text-primary md:pt-2">
                  <span className="text-text-secondary">You get: </span>
                  {s.result}
                </p>
              </li>
            ))}
          </ol>
          <p className="mt-12 max-w-3xl rounded-[var(--radius-lg)] bg-accent-primary/5 p-6 text-text-secondary">
            <strong className="text-text-primary">When AI is involved,</strong> we test its answers
            against real examples before release, then track quality and cost per request.
          </p>
        </div>
      </section>

      <section id="devops" className="scroll-mt-16 py-20">
        <div className={container}>
          <SectionHeading
            title="DevOps: small, safe, repeatable releases"
            subtitle="Every change follows the same automated path from a developer's laptop to your live system."
            align="left"
          />
          <ol className="mt-12 grid grid-cols-2 gap-x-4 gap-y-8 rounded-[var(--radius-xl)] bg-bg-dark px-4 py-8 sm:grid-cols-3 lg:grid-cols-6">
            {pipeline.map(({ icon: Icon, name, note }) => (
              <li key={name} className="text-center">
                <Icon className="mx-auto h-7 w-7 text-teal-300" aria-hidden="true" />
                <h3 className="mt-3 font-semibold text-white">{name}</h3>
                <p className="mt-1 text-sm text-slate-300">{note}</p>
              </li>
            ))}
          </ol>
          <dl className="mt-12 divide-y divide-border-subtle border-y border-border-subtle">
            {practices.map((p) => (
              <div key={p.name} className="grid gap-x-8 gap-y-1 py-5 md:grid-cols-[16rem_1fr]">
                <dt className="font-semibold text-text-primary">{p.name}</dt>
                <dd className="text-text-secondary">{p.body}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section id="security" className="scroll-mt-16 border-t border-border-subtle bg-bg-elevated py-20">
        <div className={container}>
          <SectionHeading
            title="Security at every stage"
            subtitle="It starts with the first design discussion and continues for as long as we run the system."
            align="left"
          />
          <div className="mt-12 grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {security.map(({ icon: Icon, name, body }) => (
              <div key={name}>
                <Icon className="h-6 w-6 text-accent-primary" aria-hidden="true" />
                <h3 className="mt-3 text-lg font-semibold text-text-primary">{name}</h3>
                <p className="mt-1 text-text-secondary">{body}</p>
              </div>
            ))}
          </div>
          <div className="mt-14 border-t border-border-subtle pt-10">
            <h3 className="text-lg font-semibold text-text-primary">Extra safeguards for AI</h3>
            <ul className="mt-4 grid list-disc gap-x-10 gap-y-2 pl-5 text-text-secondary sm:grid-cols-2">
              {aiSafeguards.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
            <p className="mt-8 text-text-secondary">
              Using our school software?{" "}
              <Link
                href="/security"
                className="font-medium text-accent-primary underline underline-offset-4"
              >
                See how we protect school data
              </Link>
            </p>
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
