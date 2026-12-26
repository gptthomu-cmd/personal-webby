"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import * as THREE from "three";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Html, Lightformer, Line, OrbitControls } from "@react-three/drei";
import { ArrowUpRight } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { EcosystemGraph } from "@/components/world/EcosystemGraph";

interface UniverseNode {
  id: string;
  label: string;
  category: string;
  status: "Active" | "Building" | "Planned" | "Experimental";
  description: string;
  href: string;
  position: [number, number, number];
  color: string;
}

const UNIVERSE_NODES: UniverseNode[] = [
  {
    id: "core",
    label: "THOMU",
    category: "Central Identity",
    status: "Active",
    description:
      "George S. Thomas — Entrepreneur, Technology Builder, AI Orchestrator & Digital Creator based in Kerala, India.",
    href: "/about",
    position: [0, 0, 0],
    color: "#38BDF8",
  },
  {
    id: "personal",
    label: "Personal Systems",
    category: "Life & Execution",
    status: "Building",
    description: "THOMU Life OS, Apex Creator OS, and My_AI_OS.",
    href: "/projects/thomu-life-os",
    position: [-2.6, 1.1, 0.8],
    color: "#00D9FF",
  },
  {
    id: "ai",
    label: "AI Systems",
    category: "THOMU AI Core",
    status: "Building",
    description: "Specialized agents, THOMU AI CFO, Ollama local AI, and automation.",
    href: "/ai-ecosystem",
    position: [2.5, 1.3, 0.6],
    color: "#38BDF8",
  },
  {
    id: "business",
    label: "Businesses",
    category: "NKT Group",
    status: "Active",
    description:
      "Nedumpurath Group (Thodupuzha): NKT Charge Hub, Nedumpurath Towers, NKT Vessels House, Thomonson Warehouse.",
    href: "/ventures",
    position: [2.4, -1.2, -0.7],
    color: "#D6B36A",
  },
  {
    id: "projects",
    label: "Projects",
    category: "Portfolio",
    status: "Active",
    description: "10 interconnected systems from active daily tools to R&D prototypes.",
    href: "/projects",
    position: [-2.3, -1.3, -0.6],
    color: "#14B8A6",
  },
  {
    id: "creative",
    label: "Creative Studio",
    category: "Media & Design",
    status: "Building",
    description: "Video editing, VFX, visual storytelling, and 3D experiments.",
    href: "/creator",
    position: [0.2, 2.2, -1.1],
    color: "#14B8A6",
  },
  {
    id: "knowledge",
    label: "Knowledge",
    category: "Second Brain",
    status: "Active",
    description: "THOMU Second Brain, Journal, Learning Roadmap, and Resources.",
    href: "/learning",
    position: [-0.4, -2.1, 1.0],
    color: "#00D9FF",
  },
  {
    id: "infra",
    label: "Infrastructure",
    category: "THOMU LAB",
    status: "Experimental",
    description: "24/7 Ubuntu Server homelab, Docker, Tailscale, and 3D printing.",
    href: "/lab",
    position: [0.4, 0.5, -2.5],
    color: "#D6B36A",
  },
  {
    id: "future",
    label: "Future Ambitions",
    category: "Digital Legacy",
    status: "Planned",
    description: "Long-term compounding ventures, intellectual property, and assets.",
    href: "/legacy",
    position: [0.1, -0.4, 2.5],
    color: "#E2E8F0",
  },
];

interface LifeOsDot {
  id: string;
  kind: string;
  color: string;
  position: [number, number, number];
}

interface LifeOsDotsPayload {
  source: string;
  app_url: string;
  counts: Record<string, number>;
  total_dots: number;
  dots: LifeOsDot[];
}

function UniverseScene({
  selectedId,
  onSelect,
  dots,
}: {
  selectedId: string;
  onSelect: (id: string) => void;
  dots: LifeOsDot[];
}) {
  const groupRef = useRef<THREE.Group>(null);
  const core = UNIVERSE_NODES[0];

  useFrame((_, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.04;
    }
  });

  return (
    <group ref={groupRef}>
      {/* Live THOMU Life OS Tasks, Goals, Projects, Habits, Notes & Hobbies as 3D Dots */}
      {dots.map((dot) => (
        <mesh key={dot.id} position={dot.position}>
          <sphereGeometry args={[0.048, 8, 8]} />
          <meshStandardMaterial
            color={dot.color}
            emissive={dot.color}
            emissiveIntensity={0.95}
          />
        </mesh>
      ))}
      {UNIVERSE_NODES.slice(1).map((node) => (
        <Line
          key={`edge-${node.id}`}
          points={[core.position, node.position]}
          color={selectedId === node.id ? "#38BDF8" : "#26313D"}
          lineWidth={selectedId === node.id ? 1.8 : 1}
          transparent
          opacity={selectedId === node.id ? 0.9 : 0.45}
        />
      ))}

      {UNIVERSE_NODES.map((node) => {
        const isSelected = selectedId === node.id;
        const radius = node.id === "core" ? 0.36 : 0.21;
        return (
          <group key={node.id} position={node.position}>
            <mesh onClick={() => onSelect(node.id)}>
              <sphereGeometry args={[radius, 32, 32]} />
              <meshPhysicalMaterial
                color={node.color}
                emissive={node.color}
                emissiveIntensity={isSelected ? 0.78 : 0.28}
                roughness={0.14}
                metalness={0.68}
                clearcoat={0.9}
                clearcoatRoughness={0.1}
              />
            </mesh>
            <Html distanceFactor={8} position={[0, radius + 0.22, 0]} center>
              <button
                type="button"
                onClick={() => onSelect(node.id)}
                className={`whitespace-nowrap rounded-full border px-2.5 py-0.5 font-mono text-[10px] transition ${
                  isSelected
                    ? "border-[#38BDF8] bg-[#050507]/95 text-[#F5F5F7]"
                    : "border-white/15 bg-[#050507]/80 text-[#8E8E93] hover:text-[#F5F5F7]"
                }`}
              >
                {node.label}
              </button>
            </Html>
          </group>
        );
      })}
    </group>
  );
}

export function ThomuUniverse3D() {
  const [selectedId, setSelectedId] = useState("core");
  const [use2DFallback, setUse2DFallback] = useState(false);
  const [lifeOsData, setLifeOsData] = useState<LifeOsDotsPayload | null>(null);

  useEffect(() => {
    fetch("https://lifeos-api-one.vercel.app/api/v1/public/universe-dots")
      .then((res) => (res.ok ? res.json() : null))
      .then((data: LifeOsDotsPayload | null) => {
        if (data && Array.isArray(data.dots)) setLifeOsData(data);
      })
      .catch(() => {
        // Keep static nodes if offline
      });
  }, []);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const canvas = document.createElement("canvas");
    const gl = canvas.getContext("webgl2") || canvas.getContext("webgl");
    if (reduced || !gl) {
      const t = setTimeout(() => setUse2DFallback(true), 0);
      return () => clearTimeout(t);
    }
  }, []);

  const selected = useMemo(
    () => UNIVERSE_NODES.find((n) => n.id === selectedId) || UNIVERSE_NODES[0],
    [selectedId]
  );

  if (use2DFallback) {
    return <EcosystemGraph />;
  }

  return (
    <div className="space-y-6">
      <div className="grid gap-6 lg:grid-cols-12">
        {/* 3D Canvas */}
        <div className="liquid-glass relative h-[440px] overflow-hidden rounded-2xl lg:col-span-8 sm:h-[520px]">
          <Canvas camera={{ position: [0, 0.8, 7.2], fov: 45 }} dpr={[1, 1.5]}>
            <color attach="background" args={["#050507"]} />
            <ambientLight intensity={0.35} />
            <pointLight position={[6, 6, 6]} intensity={1.4} color="#38BDF8" />
            <pointLight position={[-6, -4, 4]} intensity={0.9} color="#D6B36A" />
            <Environment resolution={256} frames={1}>
              <Lightformer
                form="ring"
                intensity={1.8}
                color="#38BDF8"
                scale={[6, 6, 1]}
                position={[0, 4, -5]}
              />
            </Environment>
            <UniverseScene
              selectedId={selectedId}
              onSelect={setSelectedId}
              dots={lifeOsData?.dots ?? []}
            />
            <OrbitControls enableDamping dampingFactor={0.06} minDistance={4} maxDistance={11} />
          </Canvas>
          <div className="pointer-events-none absolute bottom-3 left-3 flex flex-wrap items-center gap-2 rounded-lg border border-white/10 bg-[#050507]/80 px-3 py-1 font-mono text-[10px] text-[#8E8E93] backdrop-blur-md">
            <span>Drag to orbit · Scroll to zoom · Click any node</span>
            {lifeOsData ? (
              <span className="text-[#22D3EE]">
                · {lifeOsData.dots.length} Live Life OS 3D Dots
              </span>
            ) : null}
          </div>
          <button
            type="button"
            onClick={() => setUse2DFallback(true)}
            className="absolute right-3 top-3 rounded-full border border-white/15 bg-[#050507]/80 px-3 py-1 font-mono text-[10px] text-[#8E8E93] transition hover:text-[#F5F5F7]"
          >
            Switch to 2D View
          </button>
        </div>

        {/* Selected Node Info Panel */}
        <div className="liquid-glass flex flex-col justify-between rounded-2xl p-6 lg:col-span-4">
          <div className="space-y-4">
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-[11px] uppercase tracking-wider text-[#38BDF8]">
                {selected.category}
              </span>
              <Badge
                variant={
                  selected.status === "Active"
                    ? "teal"
                    : selected.status === "Building"
                    ? "cyan"
                    : selected.status === "Experimental"
                    ? "gold"
                    : "neutral"
                }
              >
                {selected.status}
              </Badge>
            </div>
            <h2 className="text-2xl font-semibold text-[#F5F5F7]">
              {selected.label}
            </h2>
            <p className="text-sm leading-relaxed text-[#8E8E93]">
              {selected.description}
            </p>

            <div className="border-t border-white/[0.06] pt-4">
              <p className="font-mono text-[10px] uppercase tracking-wider text-[#52525B]">
                Quick Node Jump
              </p>
              <div className="mt-2.5 flex flex-wrap gap-1.5">
                {UNIVERSE_NODES.map((n) => (
                  <button
                    key={n.id}
                    type="button"
                    onClick={() => setSelectedId(n.id)}
                    className={`rounded-full border px-2.5 py-1 font-mono text-[10px] transition ${
                      selectedId === n.id
                        ? "border-[#38BDF8] bg-[#38BDF8]/15 text-[#F5F5F7]"
                        : "border-white/10 bg-white/[0.02] text-[#8E8E93] hover:text-[#F5F5F7]"
                    }`}
                  >
                    {n.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-6 space-y-2.5 border-t border-white/[0.06] pt-4">
            {lifeOsData ? (
              <div className="rounded-xl border border-[#22D3EE]/25 bg-[#22D3EE]/5 p-3">
                <p className="font-mono text-[10px] uppercase tracking-wider text-[#22D3EE]">
                  Live THOMU Life OS Dots
                </p>
                <div className="mt-1.5 flex flex-wrap gap-1.5 font-mono text-[10px] text-[#8E8E93]">
                  <span>Tasks: {lifeOsData.counts.tasks ?? 0}</span>
                  <span>· Goals: {lifeOsData.counts.goals ?? 0}</span>
                  <span>· Projects: {lifeOsData.counts.projects ?? 0}</span>
                  <span>· Habits: {lifeOsData.counts.habits ?? 0}</span>
                </div>
              </div>
            ) : null}
            <Link
              href={selected.href}
              className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#38BDF8]/40 bg-[#38BDF8]/12 px-4 py-2.5 text-xs font-medium text-[#F5F5F7] transition hover:border-[#38BDF8]"
            >
              Open {selected.label}
              <ArrowUpRight className="h-3.5 w-3.5 text-[#38BDF8]" />
            </Link>
            <a
              href="https://lifeos-ebon-delta.vercel.app/universe"
              target="_blank"
              rel="noreferrer"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-[11px] font-medium text-[#8E8E93] transition hover:border-[#22D3EE]/40 hover:text-[#F5F5F7]"
            >
              Open THOMU Life OS 3D
              <ArrowUpRight className="h-3.5 w-3.5 text-[#22D3EE]" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
