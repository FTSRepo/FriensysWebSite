"use client";

import { motion } from "framer-motion";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { BentoCard } from "@/components/ui/BentoCard";
import { Badge } from "@/components/ui/Badge";
import { AuroraButton } from "@/components/ui/AuroraButton";
import { fadeUp, stagger } from "@/lib/motion";

const roadmapFeatures = [
  {
    title: "Attendance anomaly alerts",
    desc: "Will flag students with a sudden drop-off before it becomes chronic absenteeism.",
  },
  {
    title: "Fee default prediction",
    desc: "Will identify likely late payers 3–4 weeks before month-end.",
  },
  {
    title: "Report card narratives",
    desc: "Will draft personalised comments from grade data for teachers to review.",
  },
];

export function AITeaser() {
  return (
    <section className="relative overflow-hidden py-24 bg-bg-base">
      <div className="absolute inset-0 bg-gradient-to-br from-accent-primary/5 via-transparent to-accent-cyan/5" />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          label="School AI roadmap"
          title="AI we are building for school administrators"
          subtitle="Less time on spreadsheets, more on students. These features are in development, and staff will stay in control of every decision."
          align="center"
        />

        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-3"
        >
          {roadmapFeatures.map((f) => (
            <motion.div key={f.title} variants={fadeUp}>
              <BentoCard className="h-full p-6" glow>
                <Badge variant="roadmap">Roadmap</Badge>
                <h3 className="mt-4 font-semibold text-text-primary">{f.title}</h3>
                <p className="mt-2 text-sm text-text-secondary leading-relaxed">{f.desc}</p>
              </BentoCard>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="mt-10 text-center"
        >
          <AuroraButton href="/ai" variant="outline" size="md">
            See the AI roadmap
          </AuroraButton>
        </motion.div>
      </div>
    </section>
  );
}
