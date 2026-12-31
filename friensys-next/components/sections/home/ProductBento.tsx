"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Gift, GraduationCap, LifeBuoy, Users } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { BentoCard } from "@/components/ui/BentoCard";
import { Badge } from "@/components/ui/Badge";
import { fadeUp, stagger } from "@/lib/motion";

const featured = [
  {
    slug: "school-erp",
    name: "School ERP",
    tagline: "Admissions, fees, exams and parent communication for 100+ institutions",
    icon: GraduationCap,
    badge: "live" as const,
  },
  {
    slug: "education-crm",
    name: "Education CRM",
    tagline: "Admission leads from every source, followed up in time",
    icon: Users,
    badge: null,
  },
  {
    slug: "customer-loyalty",
    name: "Customer Loyalty",
    tagline: "Points, tiers, coupons and campaigns for retail",
    icon: Gift,
    badge: null,
  },
  {
    slug: "escalation",
    name: "Escalation System",
    tagline: "Ticket routing with SLA tracking",
    icon: LifeBuoy,
    badge: null,
  },
];

export function ProductBento() {
  return (
    <section className="py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          label="Our products"
          title="We don't just build for clients — we run our own software at scale"
          subtitle="Ready-to-deploy platforms you can start with today, then extend with custom features and AI."
          align="left"
        />

        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
        >
          {featured.map((p) => (
            <motion.div key={p.slug} variants={fadeUp}>
              <Link href={`/products/${p.slug}`} className="group block h-full">
                <BentoCard className="h-full" glow>
                  <div className="mb-5 flex items-start justify-between gap-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-[var(--radius-md)] bg-accent-primary/10 text-accent-primary">
                      <p.icon className="h-6 w-6" aria-hidden="true" />
                    </div>
                    {p.badge && <Badge variant={p.badge}>Live</Badge>}
                  </div>
                  <h3 className="text-lg font-semibold text-text-primary transition-colors group-hover:text-accent-primary">
                    {p.name}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-text-secondary">{p.tagline}</p>
                </BentoCard>
              </Link>
            </motion.div>
          ))}
        </motion.div>

        <div className="mt-8">
          <Link
            href="/products"
            className="text-sm font-medium text-accent-primary hover:underline"
          >
            View all products →
          </Link>
        </div>
      </div>
    </section>
  );
}
