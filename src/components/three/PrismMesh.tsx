"use client";

import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { MeshTransmissionMaterial } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";

interface PrismMeshProps {
  wireframeOpacityRef: React.MutableRefObject<number>;
  reducedMotion: boolean;
}

export function PrismMesh({ wireframeOpacityRef, reducedMotion }: PrismMeshProps) {
  const outerRef = useRef<THREE.Mesh>(null);
  const innerMatRef = useRef<THREE.MeshBasicMaterial>(null);

  // Sculpted beveled hexagonal architectural monolith
  const geometry = useMemo(() => {
    const shape = new THREE.Shape();
    const radius = 0.92;
    const sides = 6;
    for (let i = 0; i < sides; i++) {
      const angle = (i / sides) * Math.PI * 2;
      const x = Math.cos(angle) * radius;
      const y = Math.sin(angle) * radius * 1.15;
      if (i === 0) shape.moveTo(x, y);
      else shape.lineTo(x, y);
    }
    shape.closePath();

    const geo = new THREE.ExtrudeGeometry(shape, {
      depth: 1.55,
      bevelEnabled: true,
      bevelSegments: 4,
      steps: 1,
      bevelSize: 0.12,
      bevelThickness: 0.14,
    });
    geo.center();
    return geo;
  }, []);

  useEffect(() => {
    return () => {
      geometry.dispose();
    };
  }, [geometry]);

  useFrame((_, delta) => {
    const clampedDelta = Math.min(delta, 0.05);
    const damp = 1 - Math.exp(-6 * clampedDelta);
    if (innerMatRef.current) {
      innerMatRef.current.opacity = THREE.MathUtils.lerp(
        innerMatRef.current.opacity,
        wireframeOpacityRef.current,
        damp
      );
    }
    if (!reducedMotion && outerRef.current) {
      outerRef.current.rotation.z += clampedDelta * 0.04;
    }
  });

  return (
    <group>
      <mesh ref={outerRef} geometry={geometry}>
        <MeshTransmissionMaterial
          color="#0b0d12"
          samples={4}
          resolution={256}
          transmission={0.94}
          thickness={1.4}
          roughness={0.12}
          ior={1.5}
          chromaticAberration={0.03}
          anisotropy={0.2}
          distortion={0.06}
          distortionScale={0.2}
          temporalDistortion={0.04}
          attenuationColor="#38BDF8"
          attenuationDistance={2.8}
        />
      </mesh>

      {/* Subtle inner geometric wireframe core revealed during Systems chapter */}
      <mesh scale={0.56}>
        <icosahedronGeometry args={[1, 1]} />
        <meshBasicMaterial
          ref={innerMatRef}
          color="#38BDF8"
          wireframe
          transparent
          opacity={0.14}
        />
      </mesh>
    </group>
  );
}
