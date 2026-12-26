"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Lightformer, PerformanceMonitor } from "@react-three/drei";
import { PrismMesh } from "./PrismMesh";

const PARTICLE_POSITIONS = (() => {
  const count = 90;
  const arr = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    const s1 = Math.sin(i * 12.9898) * 43758.5453;
    const s2 = Math.sin(i * 78.233) * 43758.5453;
    const s3 = Math.sin(i * 45.164) * 43758.5453;
    const r1 = s1 - Math.floor(s1);
    const r2 = s2 - Math.floor(s2);
    const r3 = s3 - Math.floor(s3);
    arr[i * 3] = (r1 - 0.5) * 14;
    arr[i * 3 + 1] = (r2 - 0.5) * 8;
    arr[i * 3 + 2] = -2 - r3 * 6;
  }
  return arr;
})();

const CHAPTERS = [
  { p: 0.0, x: 0.0, y: 0.0, z: 5.2, rotX: 0.28, wireOp: 0.14, particleOp: 0.04 },
  { p: 0.18, x: 0.65, y: 0.08, z: 4.85, rotX: 0.36, wireOp: 0.15, particleOp: 0.05 },
  { p: 0.38, x: 1.45, y: 0.14, z: 4.6, rotX: 0.5, wireOp: 0.22, particleOp: 0.06 },
  { p: 0.58, x: -1.35, y: -0.08, z: 4.75, rotX: 0.85, wireOp: 0.52, particleOp: 0.08 },
  { p: 0.75, x: 1.2, y: -0.16, z: 5.1, rotX: 0.52, wireOp: 0.22, particleOp: 0.1 },
  { p: 0.88, x: 0.0, y: 0.22, z: 6.2, rotX: 0.22, wireOp: 0.16, particleOp: 0.18 },
  { p: 1.0, x: 0.0, y: 0.55, z: 8.2, rotX: 0.15, wireOp: 0.08, particleOp: 0.36 },
] as const;

function sampleScrollTrack(p: number) {
  const clamped = Math.min(1, Math.max(0, p));
  for (let i = 0; i < CHAPTERS.length - 1; i++) {
    const a = CHAPTERS[i];
    const b = CHAPTERS[i + 1];
    if (clamped <= b.p) {
      const span = b.p - a.p || 1;
      const t = THREE.MathUtils.smoothstep((clamped - a.p) / span, 0, 1);
      return {
        x: THREE.MathUtils.lerp(a.x, b.x, t),
        y: THREE.MathUtils.lerp(a.y, b.y, t),
        z: THREE.MathUtils.lerp(a.z, b.z, t),
        rotX: THREE.MathUtils.lerp(a.rotX, b.rotX, t),
        wireOp: THREE.MathUtils.lerp(a.wireOp, b.wireOp, t),
        particleOp: THREE.MathUtils.lerp(a.particleOp, b.particleOp, t),
      };
    }
  }
  const last = CHAPTERS[CHAPTERS.length - 1];
  return {
    x: last.x,
    y: last.y,
    z: last.z,
    rotX: last.rotX,
    wireOp: last.wireOp,
    particleOp: last.particleOp,
  };
}

function ScrollRig({ reducedMotion }: { reducedMotion: boolean }) {
  const groupRef = useRef<THREE.Group>(null);
  const particlesRef = useRef<THREE.Points>(null);
  const particlesMatRef = useRef<THREE.PointsMaterial>(null);
  const scrollProgress = useRef(0);
  const pointer = useRef({ x: 0, y: 0 });
  const smoothPointer = useRef({ x: 0, y: 0 });
  const wireframeOpacity = useRef(0.14);

  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      scrollProgress.current = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
    };
    const onPointer = (e: PointerEvent) => {
      pointer.current.x = (e.clientX / window.innerWidth - 0.5) * 2;
      pointer.current.y = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("pointermove", onPointer, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("pointermove", onPointer);
    };
  }, []);

  // Subtle ambient micro-particles for footer horizon
  const particlePositions = PARTICLE_POSITIONS;

  useFrame((state, delta) => {
    const clampedDelta = Math.min(delta, 0.05);
    const damp = 1 - Math.exp(-5.5 * clampedDelta);
    const pointerDamp = 1 - Math.exp(-7 * clampedDelta);

    smoothPointer.current.x = THREE.MathUtils.lerp(
      smoothPointer.current.x,
      pointer.current.x,
      pointerDamp
    );
    smoothPointer.current.y = THREE.MathUtils.lerp(
      smoothPointer.current.y,
      pointer.current.y,
      pointerDamp
    );

    const p = reducedMotion ? 0 : scrollProgress.current;
    const pose = sampleScrollTrack(p);
    const heroBlend = 1 - THREE.MathUtils.smoothstep(p, 0, 0.25);

    const targetX = pose.x + smoothPointer.current.x * 0.18 * heroBlend;
    const targetY = pose.y - smoothPointer.current.y * 0.12 * heroBlend;
    const targetZ = pose.z;
    const rotX = pose.rotX + smoothPointer.current.y * 0.12 * heroBlend;
    const rotY =
      (reducedMotion ? 0.4 : state.clock.elapsedTime * 0.13) +
      smoothPointer.current.x * 0.2 * heroBlend;

    wireframeOpacity.current = pose.wireOp;

    state.camera.position.x = THREE.MathUtils.lerp(
      state.camera.position.x,
      targetX * -0.35,
      damp
    );
    state.camera.position.y = THREE.MathUtils.lerp(
      state.camera.position.y,
      targetY * -0.25,
      damp
    );
    state.camera.position.z = THREE.MathUtils.lerp(
      state.camera.position.z,
      targetZ,
      damp
    );

    if (groupRef.current) {
      groupRef.current.position.x = THREE.MathUtils.lerp(
        groupRef.current.position.x,
        targetX,
        damp
      );
      groupRef.current.position.y = THREE.MathUtils.lerp(
        groupRef.current.position.y,
        targetY,
        damp
      );
      if (!reducedMotion) {
        groupRef.current.rotation.x = THREE.MathUtils.lerp(
          groupRef.current.rotation.x,
          rotX,
          damp
        );
        groupRef.current.rotation.y = THREE.MathUtils.lerp(
          groupRef.current.rotation.y,
          rotY,
          damp
        );
      }
    }

    if (particlesMatRef.current) {
      particlesMatRef.current.opacity = THREE.MathUtils.lerp(
        particlesMatRef.current.opacity,
        pose.particleOp,
        damp
      );
    }
    if (particlesRef.current && !reducedMotion) {
      particlesRef.current.rotation.y += clampedDelta * 0.015;
    }
  });

  return (
    <>
      <group ref={groupRef}>
        <PrismMesh wireframeOpacityRef={wireframeOpacity} reducedMotion={reducedMotion} />
      </group>

      <points ref={particlesRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[particlePositions, 3]}
          />
        </bufferGeometry>
        <pointsMaterial
          ref={particlesMatRef}
          color="#E2E8F0"
          size={0.025}
          transparent
          opacity={0.04}
          sizeAttenuation
        />
      </points>
    </>
  );
}

export default function ObsidianPrismScene() {
  const [reducedMotion, setReducedMotion] = useState(false);
  const [dpr, setDpr] = useState<[number, number]>([1, 2]);
  const [tabVisible, setTabVisible] = useState(true);
  const [contextLost, setContextLost] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const t = setTimeout(() => setReducedMotion(mq.matches), 0);
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener("change", onChange);

    const onVisibility = () => {
      setTabVisible(document.visibilityState === "visible");
    };
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      clearTimeout(t);
      mq.removeEventListener("change", onChange);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  if (contextLost) {
    return (
      <div
        className="h-full w-full"
        style={{
          background:
            "radial-gradient(ellipse 65% 55% at 50% 42%, rgba(56, 189, 248, 0.08), rgba(5, 5, 7, 1) 72%)",
        }}
      />
    );
  }

  return (
    <Canvas
      dpr={dpr}
      frameloop={tabVisible && !reducedMotion ? "always" : "demand"}
      camera={{ position: [0, 0, 5.4], fov: 42 }}
      gl={{
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      }}
      onCreated={({ gl }) => {
        gl.outputColorSpace = THREE.SRGBColorSpace;
        gl.toneMapping = THREE.ACESFilmicToneMapping;
        gl.domElement.addEventListener("webglcontextlost", (e) => {
          e.preventDefault();
          setContextLost(true);
        });
      }}
    >
      <PerformanceMonitor
        onDecline={() => setDpr([1, 1.25])}
        onIncline={() => setDpr([1, 2])}
      />
      <color attach="background" args={["#050507"]} />
      <ambientLight intensity={0.25} />
      <directionalLight position={[4, 6, 4]} intensity={0.9} color="#E2E8F0" />
      <directionalLight position={[-4, -2, 3]} intensity={0.85} color="#38BDF8" />

      <Environment resolution={128}>
        <Lightformer
          form="rect"
          intensity={2.4}
          color="#F5F5F7"
          position={[0, 5, 2]}
          rotation={[Math.PI / 2, 0, 0]}
          scale={[8, 2, 1]}
        />
        <Lightformer
          form="rect"
          intensity={2.2}
          color="#38BDF8"
          position={[5, 0, 1]}
          rotation={[0, -Math.PI / 2, 0]}
          scale={[6, 1.5, 1]}
        />
        <Lightformer
          form="rect"
          intensity={1.1}
          color="#E2E8F0"
          position={[-5, -2, 2]}
          rotation={[0, Math.PI / 2, 0]}
          scale={[5, 1.5, 1]}
        />
      </Environment>

      <ScrollRig reducedMotion={reducedMotion} />
    </Canvas>
  );
}
