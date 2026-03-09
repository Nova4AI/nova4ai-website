"use client";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const steps = [
  {
    num: "01",
    title: "Discovery",
    description:
      "20 minutes. You walk us through the workflow. We identify what's automatable, what's not, and where the biggest gains are.",
    icon: "🔍",
  },
  {
    num: "02",
    title: "Build",
    description:
      "We design and build the system — agents, workflows, integrations. Tested before it touches your production environment.",
    icon: "⚙️",
  },
  {
    num: "03",
    title: "Deploy",
    description:
      "We put it in place. Train it on your data. Run it until it's stable. You watch it work.",
    icon: "🚀",
  },
  {
    num: "04",
    title: "Optimize",
    description:
      "We monitor, improve, and maintain. Your system gets smarter over time, not stale.",
    icon: "📈",
  },
];

export default function HowWeWork() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="process" className="relative py-28 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-[#7C3AED]/30 bg-[#7C3AED]/08 text-[#7C3AED] text-xs font-semibold tracking-wide mb-5">
            How We Work
          </div>
          <h2
            style={{ fontFamily: "var(--font-jakarta)" }}
            className="text-4xl sm:text-5xl font-bold text-white mb-4"
          >
            From conversation to{" "}
            <span className="text-gradient-violet">running system</span>
            <br className="hidden sm:block" /> in four steps.
          </h2>
          <p className="text-[#64748B] text-lg max-w-xl mx-auto">
            We keep it simple because complex processes usually mean the builder
            doesn&apos;t understand the problem yet.
          </p>
        </motion.div>

        {/* Desktop timeline */}
        <div className="hidden lg:block relative">
          {/* Connecting line */}
          <div className="absolute top-12 left-[12.5%] right-[12.5%] h-0.5 bg-gradient-to-r from-[#4F46E5] via-[#06B6D4] to-[#7C3AED]" />

          <div className="grid grid-cols-4 gap-8">
            {steps.map((step, i) => (
              <motion.div
                key={step.num}
                initial={{ opacity: 0, y: 40 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: i * 0.15 }}
                className="relative pt-24 text-center"
              >
                {/* Node */}
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-0.5 w-24 h-24 flex flex-col items-center">
                  <div className="w-8 h-8 rounded-full border-2 border-[#4F46E5] bg-[#0D0D1A] flex items-center justify-center z-10">
                    <div className="w-2.5 h-2.5 rounded-full bg-[#4F46E5]" />
                  </div>
                  <div className="mt-3 w-14 h-14 rounded-2xl bg-[#12122a] border border-[#1e1e3a] flex items-center justify-center text-2xl">
                    {step.icon}
                  </div>
                </div>

                <div
                  style={{ fontFamily: "var(--font-jakarta)" }}
                  className="text-[#4F46E5] text-xs font-bold tracking-widest mb-2"
                >
                  {step.num}
                </div>
                <h3
                  style={{ fontFamily: "var(--font-jakarta)" }}
                  className="text-xl font-bold text-white mb-3"
                >
                  {step.title}
                </h3>
                <p className="text-[#64748B] text-sm leading-relaxed">
                  {step.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Mobile timeline */}
        <div className="lg:hidden space-y-6">
          {steps.map((step, i) => (
            <motion.div
              key={step.num}
              initial={{ opacity: 0, x: -30 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="flex gap-5"
            >
              <div className="flex flex-col items-center">
                <div className="w-10 h-10 rounded-full border-2 border-[#4F46E5] bg-[#0D0D1A] flex items-center justify-center flex-shrink-0">
                  <span
                    style={{ fontFamily: "var(--font-jakarta)" }}
                    className="text-[#4F46E5] text-xs font-bold"
                  >
                    {step.num}
                  </span>
                </div>
                {i < steps.length - 1 && (
                  <div className="w-0.5 flex-1 bg-gradient-to-b from-[#4F46E5] to-[#4F46E5]/20 mt-2" />
                )}
              </div>
              <div className="pb-6">
                <div className="flex items-center gap-3 mb-2">
                  <span className="text-xl">{step.icon}</span>
                  <h3
                    style={{ fontFamily: "var(--font-jakarta)" }}
                    className="text-lg font-bold text-white"
                  >
                    {step.title}
                  </h3>
                </div>
                <p className="text-[#64748B] text-sm leading-relaxed">
                  {step.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
