"use client";

import React, { Component, Suspense, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Lightformer } from "@react-three/drei";
import { Physics, RigidBody, type RapierRigidBody } from "@react-three/rapier";
import * as THREE from "three";

class WebGLErrorBoundary extends Component<
  { children: React.ReactNode; fallback?: React.ReactNode },
  { hasError: boolean }
> {
  constructor(props: { children: React.ReactNode; fallback?: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) return this.props.fallback ?? null;
    return this.props.children;
  }
}

const NODE_SEEDS: Array<[number, number, number]> = [
  [-1.1, 0.55, 0.2],
  [1.05, 0.45, -0.25],
  [-0.85, -0.65, -0.15],
  [0.95, -0.55, 0.3],
  [0.0, 1.05, -0.2],
  [-0.2, -1.0, 0.25],
  [0.45, 0.85, 0.4],
];

function PhysicsNodes() {
  const coreRef = useRef<RapierRigidBody>(null);
  const pointerRef = useRef<RapierRigidBody>(null);
  const bodiesRef = useRef<Array<RapierRigidBody | null>>([]);

  const tmpQuat = useRef(new THREE.Quaternion());
  const tmpEuler = useRef(new THREE.Euler());

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    const dt = Math.min(delta, 0.05);

    if (coreRef.current) {
      tmpEuler.current.set(t * 0.22, t * 0.35, t * 0.12);
      tmpQuat.current.setFromEuler(tmpEuler.current);
      coreRef.current.setNextKinematicRotation(tmpQuat.current);
    }

    if (pointerRef.current) {
      const px = state.pointer.x * 1.8;
      const py = state.pointer.y * 1.3;
      pointerRef.current.setNextKinematicTranslation({ x: px, y: py, z: 0.15 });
    }

    for (let i = 0; i < bodiesRef.current.length; i++) {
      const body = bodiesRef.current[i];
      if (!body) continue;
      const tPos = body.translation();

      const dist = Math.hypot(tPos.x, tPos.y, tPos.z) || 0.001;
      const targetRadius = 1.12;
      const radialFactor = (-(dist - targetRadius) * 0.65 * dt) / dist;

      const ix = tPos.x * radialFactor - tPos.y * 0.22 * dt;
      const iy = tPos.y * radialFactor + tPos.x * 0.22 * dt;
      const iz = tPos.z * radialFactor - tPos.z * 0.45 * dt;

      body.applyImpulse({ x: ix, y: iy, z: iz }, true);
    }
  });

  return (
    <>
      {/* Central kinematic obsidian core */}
      <RigidBody
        ref={coreRef}
        type="kinematicPosition"
        colliders="hull"
        position={[0, 0, 0]}
      >
        <mesh>
          <octahedronGeometry args={[0.46, 0]} />
          <meshStandardMaterial
            color="#0c1018"
            metalness={0.85}
            roughness={0.18}
            envMapIntensity={1.6}
          />
        </mesh>
      </RigidBody>

      {/* Invisible pointer collider for interactive physics */}
      <RigidBody
        ref={pointerRef}
        type="kinematicPosition"
        colliders="ball"
        position={[0, 0, 5]}
      >
        <mesh visible={false}>
          <sphereGeometry args={[0.38, 12, 12]} />
          <meshBasicMaterial />
        </mesh>
      </RigidBody>

      {/* Dynamic orbiting polyhedra */}
      {NODE_SEEDS.map((pos, idx) => (
        <RigidBody
          key={idx}
          ref={(el) => {
            bodiesRef.current[idx] = el;
          }}
          position={pos}
          colliders="hull"
          linearDamping={2.4}
          angularDamping={1.2}
          restitution={0.6}
        >
          <mesh>
            <icosahedronGeometry args={[idx % 2 === 0 ? 0.14 : 0.11, 0]} />
            <meshStandardMaterial
              color={idx % 3 === 0 ? "#38BDF8" : "#1a202c"}
              metalness={0.9}
              roughness={0.15}
              emissive={idx % 3 === 0 ? "#0c4a6e" : "#000000"}
              emissiveIntensity={idx % 3 === 0 ? 0.5 : 0}
            />
          </mesh>
        </RigidBody>
      ))}
    </>
  );
}

export function RapierHeaderCanvas() {
  return (
    <WebGLErrorBoundary>
      <div className="h-full w-full">
        <Canvas
          dpr={[1, 2]}
          camera={{ position: [0, 0, 4.6], fov: 38 }}
          gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        >
          <ambientLight intensity={0.35} />
          <directionalLight position={[3, 4, 4]} intensity={1.2} color="#E2E8F0" />
          <pointLight position={[-3, -2, 2]} intensity={0.9} color="#38BDF8" />
          <Environment resolution={128}>
            <Lightformer
              form="rect"
              intensity={2.2}
              color="#E2E8F0"
              position={[0, 4, 2]}
              scale={[6, 2, 1]}
            />
            <Lightformer
              form="rect"
              intensity={1.5}
              color="#38BDF8"
              position={[-4, 0, 2]}
              scale={[2, 6, 1]}
            />
          </Environment>
          <Suspense fallback={null}>
            <Physics gravity={[0, 0, 0]}>
              <PhysicsNodes />
            </Physics>
          </Suspense>
        </Canvas>
      </div>
    </WebGLErrorBoundary>
  );
}
