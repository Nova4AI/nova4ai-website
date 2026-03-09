"use client";
import { useRef } from "react";
import { motion, useInView, useMotionValue, useTransform, animate } from "framer-motion";
import { useEffect } from "react";

function CountUp({ to, suffix = "" }: { to: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const count = useMotionValue(0);
  const rounded = useTransform(count, (v) => `${Math.round(v)}${suffix}`);

  useEffect(() => {
    if (inView) {
      animate(count, to, { duration: 2, ease: "easeOut" });
    }
  }, [inView, count, to]);

  return <motion.span ref={ref}>{rounded}</motion.span>;
}

const metrics = [
  { value: 15, suffix: "–20h", label: "Average team hours recovered per week", color: "#4F46E5" },
  { value: 30, suffix: " days", label: "Typical time to ROI on automation builds", color: "#06B6D4" },
  { value: 9, suffix: "", label: "Specialist AI agents running Nova4AI daily", color: "#7C3AED" },
  { value: 3, suffix: " months", label: "Longest workflow running without intervention", color: "#4F46E5" },
];

export default function Results() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="results" className="relative py-28 px-4 sm:px-6 bg-[#0a0a1a] overflow-hidden">
      {/* Pattern */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.04]"
        style={{
          backgroundImage: "url('/assets/bg-pattern-tile.svg')",
          backgroundRepeat: "repeat",
          backgroundSize: "80px 80px",
        }}
      />

      <div className="relative max-w-7xl mx-auto">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-[#06B6D4]/30 bg-[#06B6D4]/08 text-[#06B6D4] text-xs font-semibold tracking-wide mb-5">
            Real Numbers
          </div>
          <h2
            style={{ fontFamily: "var(--font-jakarta)" }}
            className="text-4xl sm:text-5xl font-bold text-white mb-4"
          >
            We track what actually matters.
          </h2>
          <p className="text-[#64748B] text-lg max-w-xl mx-auto">
            Not impressions. Not engagement rates. Hours recovered, time to ROI,
            and systems that keep running.
          </p>
        </motion.div>

        {/* Metrics grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {metrics.map((m, i) => (
            <motion.div
              key={m.label}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="p-6 rounded-2xl bg-[#12122a] border border-[#1e1e3a] text-center"
            >
              <div
                style={{ fontFamily: "var(--font-jakarta)", color: m.color }}
                className="text-4xl sm:text-5xl font-bold mb-3"
              >
                <CountUp to={m.value} suffix={m.suffix} />
              </div>
              <p className="text-[#64748B] text-xs leading-relaxed">{m.label}</p>
            </motion.div>
          ))}
        </div>

        {/* Quote */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="max-w-3xl mx-auto"
        >
          <div className="p-8 rounded-2xl bg-[#12122a] border border-[#1e1e3a] relative">
            {/* Code-style decoration */}
            <div className="flex items-center gap-2 mb-4">
              <div className="w-3 h-3 rounded-full bg-[#ff5f57]" />
              <div className="w-3 h-3 rounded-full bg-[#febc2e]" />
              <div className="w-3 h-3 rounded-full bg-[#28c840]" />
              <span
                style={{ fontFamily: "var(--font-mono)" }}
                className="ml-2 text-[#64748B] text-xs"
              >
                client-result.log
              </span>
            </div>

            <div
              style={{ fontFamily: "var(--font-mono)" }}
              className="text-sm leading-relaxed"
            >
              <span className="text-[#64748B]">// Client: B2B Sales Team, 12 people</span>
              <br />
              <span className="text-[#64748B]">// Workflow: Lead qualification + research</span>
              <br />
              <br />
              <span className="text-[#06B6D4]">before</span>
              <span className="text-[#94A3B8]">: 4 hours/day of manual research per rep</span>
              <br />
              <span className="text-[#4F46E5]">after</span>
              <span className="text-[#94A3B8]">:  20 minutes of review per rep</span>
              <br />
              <span className="text-[#7C3AED]">uptime</span>
              <span className="text-[#94A3B8]">: 3 months, zero interventions</span>
              <br />
              <br />
              <span className="text-white">
                &quot;We built a lead qualification workflow that cut a client&apos;s sales team
                research time from 4 hours a day to 20 minutes. It has run without
                intervention for three months.&quot;
              </span>
            </div>

            <div className="mt-5 flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-[#4F46E5]/30 flex items-center justify-center text-xs text-[#4F46E5] font-bold">
                N4
              </div>
              <div>
                <div className="text-white text-sm font-semibold">Nova4AI Client</div>
                <div className="text-[#64748B] text-xs">US B2B Sales Team</div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
