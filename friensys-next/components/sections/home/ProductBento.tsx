"use client";

import { motion } from "framer-motion";
import Image from "next/image";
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
          <motion.div variants={fadeUp} className="sm:col-span-2 lg:col-span-4">
            <Link
              href="/products/messaging"
              className="group grid overflow-hidden rounded-[var(--radius-xl)] bg-gradient-to-br from-[#4646E0] to-[#26269A] text-white lg:grid-cols-2"
            >
              <div className="p-8 sm:p-10">
                <div className="flex items-center gap-3">
                  <Image src="/messaging/icon.svg" alt="" width={40} height={40} className="rounded-[10px] ring-1 ring-white/40" />
                  <span className="font-semibold">Friensys Messaging</span>
                  <span className="rounded-full bg-[#5EEAD4] px-2.5 py-0.5 text-xs font-semibold text-[#0F172A]">New</span>
                </div>
                <h3 className="mt-6 text-2xl font-bold sm:text-3xl">Every message, from sent to read.</h3>
                <p className="mt-3 max-w-md leading-relaxed text-indigo-100">
                  Send WhatsApp campaigns and updates from a portal or your ERP, and see what
                  happened to each one.
                </p>
                <span className="mt-6 inline-block font-medium text-[#5EEAD4] group-hover:underline">
                  See how it works →
                </span>
              </div>
              <div className="relative hidden lg:block">
                <Image
                  src="/messaging/analytics.webp"
                  alt="Friensys Messaging analytics page with messages by day, sample data"
                  width={1600}
                  height={1000}
                  className="absolute left-4 top-10 w-[720px] max-w-none rounded-tl-[var(--radius-lg)] shadow-2xl"
                />
              </div>
            </Link>
          </motion.div>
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
