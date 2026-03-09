"use client";
import { useRef, Suspense } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { motion, useInView } from "framer-motion";
import * as THREE from "three";

const agents = [
  { name: "Navi", color: "#4F46E5", angle: 0 },
  { name: "Kenzo", color: "#06B6D4", angle: 40 },
  { name: "Muse", color: "#7C3AED", angle: 80 },
  { name: "Cypher", color: "#06B6D4", angle: 120 },
  { name: "Pixel", color: "#4F46E5", angle: 160 },
  { name: "Scout", color: "#7C3AED", angle: 200 },
  { name: "Relay", color: "#06B6D4", angle: 240 },
  { name: "Vault", color: "#4F46E5", angle: 280 },
  { name: "Sage", color: "#7C3AED", angle: 320 },
];

function AgentOrbit() {
  const groupRef = useRef<THREE.Group>(null!);

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = state.clock.elapsedTime * 0.3;
      groupRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.1) * 0.1;
    }
  });

  return (
    <group ref={groupRef}>
      {/* Center sphere */}
      <mesh>
        <sphereGeometry args={[0.35, 32, 32]} />
        <meshStandardMaterial color="#4F46E5" emissive="#4F46E5" emissiveIntensity={0.4} />
      </mesh>

      {/* Orbit ring */}
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <ringGeometry args={[2.2, 2.25, 64]} />
        <meshBasicMaterial color="#4F46E5" opacity={0.2} transparent side={THREE.DoubleSide} />
      </mesh>

      {/* Agent nodes */}
      {agents.map((agent) => {
        const rad = (agent.angle * Math.PI) / 180;
        const x = Math.cos(rad) * 2.3;
        const z = Math.sin(rad) * 2.3;
        return (
          <mesh key={agent.name} position={[x, 0, z]}>
            <sphereGeometry args={[0.14, 16, 16]} />
            <meshStandardMaterial
              color={agent.color}
              emissive={agent.color}
              emissiveIntensity={0.6}
            />
          </mesh>
        );
      })}

      {/* Connection lines to center */}
      {agents.map((agent) => {
        const rad = (agent.angle * Math.PI) / 180;
        const x = Math.cos(rad) * 2.3;
        const z = Math.sin(rad) * 2.3;
        const points = [new THREE.Vector3(0, 0, 0), new THREE.Vector3(x, 0, z)];
        const geo = new THREE.BufferGeometry().setFromPoints(points);
        return (
          <lineSegments key={`line-${agent.name}`} geometry={geo}>
            <lineBasicMaterial color={agent.color} opacity={0.2} transparent />
          </lineSegments>
        );
      })}
    </group>
  );
}

export default function About() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="about" className="relative py-28 px-4 sm:px-6 bg-[#0a0a1a]">
      <div className="max-w-7xl mx-auto">
        <div ref={ref} className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Text */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7 }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-[#06B6D4]/30 bg-[#06B6D4]/08 text-[#06B6D4] text-xs font-semibold tracking-wide mb-6">
              Who We Are
            </div>
            <h2
              style={{ fontFamily: "var(--font-jakarta)" }}
              className="text-4xl sm:text-5xl font-bold text-white mb-6 leading-tight"
            >
              The agency that runs on{" "}
              <span className="text-gradient">what it builds.</span>
            </h2>
            <div className="space-y-4 text-[#94A3B8] leading-relaxed">
              <p>
                Yoni started Nova4AI in Addis Ababa with a premise most agencies
                would find strange: what if the agency itself ran on AI?
              </p>
              <p>
                Not AI-assisted. Not AI-powered.{" "}
                <span className="text-white font-medium">On.</span>
              </p>
              <p>
                Nine specialist agents — Navi, Kenzo, Muse, Cypher, Pixel,
                Scout, Relay, Vault, and Sage — handle the daily operations of
                this agency. Research, content, code, design, prospecting,
                communications. Every day.
              </p>
              <p className="text-white font-medium">
                If you want proof that AI agents can run a real business, you
                are looking at it.
              </p>
            </div>

            <div className="mt-8 p-5 rounded-xl border border-[#1e1e3a] bg-[#12122a]">
              <p
                className="text-[#94A3B8] text-sm leading-relaxed code-quote"
              >
                <span className="text-[#06B6D4]">// Nova4AI elevator pitch</span>
                <br />
                <span className="text-[#64748B]">&quot;Nova4AI builds AI automation systems for US businesses</span>
                <br />
                <span className="text-white ml-3">and runs our own agency on the same technology we sell.&quot;</span>
              </p>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              {["Addis Ababa, Ethiopia", "US SMB clients", "9 AI agents", "Running since 2024"].map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1.5 rounded-full bg-[#12122a] border border-[#1e1e3a] text-[#64748B] text-xs"
                >
                  {tag}
                </span>
              ))}
            </div>
          </motion.div>

          {/* Three.js orbital */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative h-[420px] w-full"
          >
            <Canvas camera={{ position: [0, 2, 6], fov: 50 }}>
              <ambientLight intensity={0.5} />
              <pointLight position={[5, 5, 5]} intensity={1} color="#4F46E5" />
              <pointLight position={[-5, -5, -5]} intensity={0.5} color="#06B6D4" />
              <Suspense fallback={null}>
                <AgentOrbit />
              </Suspense>
            </Canvas>

            {/* Agent name labels overlay */}
            <div className="absolute inset-0 pointer-events-none flex items-center justify-center">
              <div className="w-full h-full relative">
                {agents.map((agent, i) => {
                  const angle = (agent.angle * Math.PI) / 180;
                  const r = 46; // % from center
                  const x = 50 + Math.cos(angle) * r;
                  const y = 50 + Math.sin(angle) * r * 0.5;
                  return (
                    <div
                      key={agent.name}
                      className="absolute text-[10px] font-semibold tracking-wide"
                      style={{
                        left: `${x}%`,
                        top: `${y}%`,
                        transform: "translate(-50%, -50%)",
                        color: agent.color,
                        opacity: 0.85,
                      }}
                    >
                      {agent.name}
                    </div>
                  );
                })}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
