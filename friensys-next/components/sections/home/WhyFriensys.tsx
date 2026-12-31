"use client";

import { motion } from "framer-motion";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { BentoCard } from "@/components/ui/BentoCard";
import { fadeUp, stagger } from "@/lib/motion";

const reasons = [
  {
    icon: "🇮🇳",
    title: "Built for Indian schools",
    body: "CBSE, ICSE, state boards. DPDPA-aligned, with data hosted in India. GST-ready fee receipts. Aadhaar-linked student IDs.",
    span: "col-span-2",
  },
  {
    icon: "🤖",
    title: "AI for administrators",
    body: "Attendance alerts, fee default prediction and report card drafts are on our roadmap. We only call a feature live once schools can use it.",
    span: "col-span-1",
  },
  {
    icon: "⚡",
    title: "Guided onboarding",
    body: "We migrate your data, train your staff and run alongside your old system. Go live in 4–8 weeks.",
    span: "col-span-1",
  },
  {
    icon: "🔒",
    title: "Enterprise security",
    body: "Encryption at rest and in transit, role-based access, audit logs and daily backups, hosted on AWS Mumbai. ISO 27001 certification is in progress.",
    span: "col-span-2",
  },
  {
    icon: "💸",
    title: "Modular pricing",
    body: "Pay for the modules you need and add more later. You get a tailored quote within 48 hours of a call.",
    span: "col-span-1",
  },
  {
    icon: "🤝",
    title: "Dedicated success manager",
    body: "Every school gets a named CSM for onboarding, training, and ongoing support — not a ticket queue.",
    span: "col-span-1",
  },
];

export function WhyFriensys() {
  return (
    <section className="py-24 bg-bg-base">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          label="Why Friensys"
          title="Purpose-built for the way Indian schools actually work"
          subtitle="Not a generic ERP bolted onto education. Every feature exists because a school principal asked for it."
          align="center"
        />

        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-3"
        >
          {reasons.map((r) => (
            <motion.div key={r.title} variants={fadeUp} className={r.span}>
              <BentoCard className="h-full p-6">
                <span className="text-3xl">{r.icon}</span>
                <h3 className="mt-4 text-base font-semibold text-text-primary">{r.title}</h3>
                <p className="mt-2 text-sm text-text-secondary leading-relaxed">{r.body}</p>
              </BentoCard>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
