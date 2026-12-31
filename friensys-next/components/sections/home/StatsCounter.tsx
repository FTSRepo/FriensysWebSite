"use client";

import { motion } from "framer-motion";
import { LiveCounter } from "@/components/ui/LiveCounter";
import { getStats } from "@/lib/content";
import { fadeUp, stagger } from "@/lib/motion";

const { schools, modules, years, states } = getStats();
const stats = [schools, modules, years, states];

export function StatsCounter() {
  return (
    <section className="py-20 bg-bg-elevated border-y border-border-subtle">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-60px" }}
          className="grid grid-cols-2 gap-8 sm:grid-cols-4"
        >
          {stats.map((s) => (
            <motion.div key={s.label} variants={fadeUp}>
              <LiveCounter value={s.value} label={s.label} />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
