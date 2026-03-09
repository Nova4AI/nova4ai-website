"use client";
import { useRef, Suspense } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Points, PointMaterial } from "@react-three/drei";
import { motion } from "framer-motion";
import * as THREE from "three";

function NeuralParticles() {
  const ref = useRef<THREE.Points>(null!);
  const linesRef = useRef<THREE.LineSegments>(null!);
  const count = 120;

  // Generate stable positions
  const positions = new Float32Array(count * 3);
  const colors = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    positions[i * 3] = (Math.random() - 0.5) * 10;
    positions[i * 3 + 1] = (Math.random() - 0.5) * 8;
    positions[i * 3 + 2] = (Math.random() - 0.5) * 6;
    const isCyan = Math.random() > 0.6;
    colors[i * 3] = isCyan ? 0.02 : 0.31;
    colors[i * 3 + 1] = isCyan ? 0.71 : 0.27;
    colors[i * 3 + 2] = isCyan ? 0.83 : 0.89;
  }

  // Generate line connections between nearby points
  const linePositions: number[] = [];
  for (let i = 0; i < count; i++) {
    for (let j = i + 1; j < count; j++) {
      const dx = positions[i*3] - positions[j*3];
      const dy = positions[i*3+1] - positions[j*3+1];
      const dz = positions[i*3+2] - positions[j*3+2];
      const dist = Math.sqrt(dx*dx + dy*dy + dz*dz);
      if (dist < 2.5) {
        linePositions.push(
          positions[i*3], positions[i*3+1], positions[i*3+2],
          positions[j*3], positions[j*3+1], positions[j*3+2]
        );
      }
    }
  }
  const lineGeo = new THREE.BufferGeometry();
  lineGeo.setAttribute("position", new THREE.Float32BufferAttribute(linePositions, 3));

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (ref.current) {
      ref.current.rotation.y = t * 0.04;
      ref.current.rotation.x = Math.sin(t * 0.02) * 0.1;
    }
    if (linesRef.current) {
      linesRef.current.rotation.y = t * 0.04;
      linesRef.current.rotation.x = Math.sin(t * 0.02) * 0.1;
    }
  });

  return (
    <>
      <Points ref={ref} positions={positions} colors={colors}>
        <PointMaterial vertexColors size={0.06} sizeAttenuation transparent opacity={0.85} />
      </Points>
      <lineSegments ref={linesRef} geometry={lineGeo}>
        <lineBasicMaterial color="#4F46E5" opacity={0.15} transparent />
      </lineSegments>
    </>
  );
}

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number) => ({
    opacity: 1, y: 0,
    transition: { delay: i * 0.15, duration: 0.7, ease: "easeOut" },
  }),
};

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Three.js background */}
      <div className="absolute inset-0 z-0">
        <Canvas camera={{ position: [0, 0, 8], fov: 60 }}>
          <ambientLight intensity={0.3} />
          <Suspense fallback={null}>
            <NeuralParticles />
          </Suspense>
        </Canvas>
      </div>

      {/* Gradient overlay */}
      <div className="absolute inset-0 z-10 bg-gradient-to-b from-[#0D0D1A]/20 via-transparent to-[#0D0D1A]" />
      <div className="absolute inset-0 z-10 bg-gradient-to-r from-[#0D0D1A]/60 via-transparent to-[#0D0D1A]/60" />

      {/* Content */}
      <div className="relative z-20 max-w-5xl mx-auto px-4 sm:px-6 text-center pt-24 pb-16">
        <motion.div
          custom={0}
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-[#4F46E5]/40 bg-[#4F46E5]/10 text-[#06B6D4] text-xs font-semibold tracking-wide mb-8"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-[#06B6D4] animate-pulse" />
          9-agent AI team · Running live daily
        </motion.div>

        <motion.h1
          custom={1}
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          style={{ fontFamily: "var(--font-jakarta)" }}
          className="text-5xl sm:text-6xl lg:text-7xl font-bold text-white leading-tight tracking-tight mb-6"
        >
          Powered by the{" "}
          <span className="text-gradient">team you hire.</span>
        </motion.h1>

        <motion.p
          custom={2}
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className="text-lg sm:text-xl text-[#94A3B8] max-w-2xl mx-auto leading-relaxed mb-10"
        >
          Nova4AI builds AI agents and automation workflows for US businesses —
          and runs our own agency on the same technology we sell.
        </motion.p>

        <motion.div
          custom={3}
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <a
            href="#cta"
            className="px-8 py-4 rounded-xl bg-[#4F46E5] hover:bg-[#3730A3] text-white font-semibold text-base transition-all duration-200 shadow-lg shadow-indigo-500/25 hover:shadow-indigo-500/40 hover:-translate-y-0.5"
          >
            Book a Discovery Call
          </a>
          <a
            href="#process"
            className="px-8 py-4 rounded-xl border border-[#1e1e3a] hover:border-[#4F46E5]/50 text-[#94A3B8] hover:text-white font-semibold text-base transition-all duration-200 hover:-translate-y-0.5"
          >
            See How We Work →
          </a>
        </motion.div>

        {/* Stats strip */}
        <motion.div
          custom={4}
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className="mt-20 grid grid-cols-2 sm:grid-cols-4 gap-6 border-t border-[#1e1e3a] pt-10"
        >
          {[
            { value: "15–20h", label: "Recovered weekly per team" },
            { value: "9", label: "Specialist agents running" },
            { value: "30 days", label: "Typical time to ROI" },
            { value: "3 months", label: "Longest unattended workflow" },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div
                style={{ fontFamily: "var(--font-jakarta)" }}
                className="text-2xl sm:text-3xl font-bold text-gradient mb-1"
              >
                {stat.value}
              </div>
              <div className="text-xs text-[#64748B] leading-tight">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2 text-[#64748B]"
      >
        <span className="text-xs tracking-widest uppercase">Scroll</span>
        <div className="w-0.5 h-8 bg-gradient-to-b from-[#64748B] to-transparent animate-bounce" />
      </motion.div>
    </section>
  );
}
