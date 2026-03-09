"use client";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";

export default function CTA() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="cta" className="relative py-28 px-4 sm:px-6 overflow-hidden">
      {/* Gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#4F46E5]/20 via-[#0D0D1A] to-[#7C3AED]/20" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#0D0D1A] via-transparent to-[#0D0D1A]" />

      {/* Glow orbs */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-[#4F46E5]/10 rounded-full blur-3xl" />
      <div className="absolute top-1/2 left-1/3 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[300px] bg-[#7C3AED]/08 rounded-full blur-3xl" />

      <div ref={ref} className="relative max-w-4xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-[#4F46E5]/40 bg-[#4F46E5]/10 text-[#06B6D4] text-xs font-semibold tracking-wide mb-8">
            <span className="w-1.5 h-1.5 rounded-full bg-[#06B6D4] animate-pulse" />
            Free 20-minute audit · No commitment required
          </div>

          <h2
            style={{ fontFamily: "var(--font-jakarta)" }}
            className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight"
          >
            Ready to stop doing what{" "}
            <span className="text-gradient">a system could</span>
            <br className="hidden sm:block" /> do for you?
          </h2>

          <p className="text-[#94A3B8] text-lg max-w-2xl mx-auto mb-10 leading-relaxed">
            Most engagements start with a 20-minute workflow audit. We find the
            highest-impact automation in your business, show you what it looks
            like, and you decide if it&apos;s worth building.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <a
              href="mailto:hello@nova4ai.com?subject=Workflow Audit Request"
              className="w-full sm:w-auto px-10 py-4 rounded-xl bg-[#4F46E5] hover:bg-[#3730A3] text-white font-bold text-base transition-all duration-200 shadow-xl shadow-indigo-500/30 hover:shadow-indigo-500/50 hover:-translate-y-1"
            >
              Book a Free Workflow Audit
            </a>
            <a
              href="mailto:hello@nova4ai.com"
              className="w-full sm:w-auto text-[#64748B] hover:text-white text-sm transition-colors duration-200"
            >
              Or email us at{" "}
              <span className="text-[#06B6D4] hover:text-[#22D3EE]">
                hello@nova4ai.com
              </span>
            </a>
          </div>

          {/* Trust signals */}
          <div className="mt-14 flex flex-wrap justify-center gap-6">
            {[
              "No long-term contracts",
              "Results in 30 days or refund",
              "Your data stays your data",
              "Built by engineers who run on what they sell",
            ].map((signal) => (
              <div key={signal} className="flex items-center gap-2 text-[#64748B] text-sm">
                <svg className="w-4 h-4 text-[#06B6D4] flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                {signal}
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
