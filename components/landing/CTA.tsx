"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Shield } from "lucide-react";
import Button from "@/components/shared/Button";

export default function CTA() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="py-24 px-6" ref={ref}>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.5 }}
        className="max-w-3xl mx-auto text-center"
      >
        <div className="w-16 h-16 rounded-2xl bg-severity-critical/10 flex items-center justify-center mx-auto mb-6">
          <Shield size={32} className="text-severity-critical" />
        </div>

        <h2 className="text-3xl md:text-4xl font-bold text-ink">
          Your code might have secrets
          <br />
          exposed right now.
        </h2>

        <p className="text-lg text-ink2 mt-4 max-w-xl mx-auto">
          Most AI-generated code skips security basics. Find out your score
          before someone else does.
        </p>

        <div className="mt-8">
          <Button size="lg">Scan my repo — free</Button>
        </div>
      </motion.div>
    </section>
  );
}
