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

function ScrollRig({ reducedMotion }: { reducedMotion: boolean }) {
  const groupRef = useRef<THREE.Group>(null);
  const particlesRef = useRef<THREE.Points>(null);
  const particlesMatRef = useRef<THREE.PointsMaterial>(null);
  const scrollProgress = useRef(0);
  const pointer = useRef({ x: 0, y: 0 });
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
    const p = reducedMotion ? 0 : scrollProgress.current;
    const dt = Math.min(1, delta * 3.2);

    // 6-Chapter Scroll Choreography
    let targetX = 0;
    let targetY = 0;
    let targetZ = 5.4;
    let rotX = 0.25;
    let rotY = state.clock.elapsedTime * 0.12;
    let wireOp = 0.14;
    let particleOp = 0.04;

    if (p < 0.18) {
      // 1. Hero: centered, crisp silhouette + pointer parallax
      targetX = pointer.current.x * 0.18;
      targetY = -pointer.current.y * 0.12;
      targetZ = 5.2;
      rotX = 0.28 + pointer.current.y * 0.12;
      rotY = (reducedMotion ? 0.4 : state.clock.elapsedTime * 0.14) + pointer.current.x * 0.2;
    } else if (p < 0.38) {
      // 2. Ventures: camera glides closer, prism shifts gently aside
      targetX = 1.65;
      targetY = 0.15;
      targetZ = 4.55;
      rotX = 0.45;
      wireOp = 0.16;
    } else if (p < 0.58) {
      // 3. Systems: prism rotates to reveal internal architectural wireframe core
      targetX = -1.5;
      targetY = -0.1;
      targetZ = 4.7;
      rotX = 0.9;
      wireOp = 0.52;
    } else if (p < 0.75) {
      // 4. Creative Lab, Now & Setup: calm side-profile orbit
      targetX = 1.4;
      targetY = -0.2;
      targetZ = 5.0;
      rotX = 0.55;
      wireOp = 0.22;
    } else if (p < 0.88) {
      // 5. Timeline & Principles: wide minimalist framing
      targetX = 0;
      targetY = 0.25;
      targetZ = 6.2;
      rotX = 0.2;
      wireOp = 0.18;
    } else {
      // 6. Contact & Footer: prism recedes into deep obsidian, micro-particles fade in
      targetX = 0;
      targetY = 0.6;
      targetZ = 8.4;
      rotX = 0.15;
      wireOp = 0.08;
      particleOp = 0.36;
    }

    wireframeOpacity.current = wireOp;

    state.camera.position.x = THREE.MathUtils.lerp(state.camera.position.x, targetX * -0.35, dt);
    state.camera.position.y = THREE.MathUtils.lerp(state.camera.position.y, targetY * -0.25, dt);
    state.camera.position.z = THREE.MathUtils.lerp(state.camera.position.z, targetZ, dt);

    if (groupRef.current) {
      groupRef.current.position.x = THREE.MathUtils.lerp(groupRef.current.position.x, targetX, dt);
      groupRef.current.position.y = THREE.MathUtils.lerp(groupRef.current.position.y, targetY, dt);
      if (!reducedMotion) {
        groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, rotX, dt);
        groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, rotY, dt);
      }
    }

    if (particlesMatRef.current) {
      particlesMatRef.current.opacity = THREE.MathUtils.lerp(
        particlesMatRef.current.opacity,
        particleOp,
        dt
      );
    }
    if (particlesRef.current && !reducedMotion) {
      particlesRef.current.rotation.y += delta * 0.015;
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

      <Environment resolution={256}>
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
