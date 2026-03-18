"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const stats = [
  { value: "200+", label: "repos scanned" },
  { value: "1,847", label: "findings detected" },
  { value: "41%", label: "had exposed secrets" },
];

export default function Testimonials() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="py-24 px-6" ref={ref}>
      <div className="max-w-4xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
        >
          <blockquote className="text-2xl md:text-3xl font-serif text-ink leading-snug">
            &ldquo;I scanned 200 vibe-coded apps.
            <br />
            <span className="text-severity-critical">
              45% had critical vulnerabilities.
            </span>
            &rdquo;
          </blockquote>

          <div className="mt-12 grid grid-cols-3 gap-8">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.4, delay: 0.2 + i * 0.1 }}
                className="flex flex-col items-center"
              >
                <span className="score-font text-3xl md:text-4xl text-ink">
                  {stat.value}
                </span>
                <span className="text-sm text-ink3 mt-1">{stat.label}</span>
              </motion.div>
            ))}
          </div>

          <motion.a
            href="/blog/scanned-100-repos"
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ delay: 0.6 }}
            className="inline-block mt-8 text-sm font-medium text-brand-500 hover:text-brand-600 transition-colors"
          >
            Read the full report →
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}
