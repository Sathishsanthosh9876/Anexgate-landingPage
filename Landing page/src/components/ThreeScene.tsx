'use client';

import React, { useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Line, OrbitControls, Html } from '@react-three/drei';
import * as THREE from 'three';

interface NodeMeta {
  pos: [number, number, number];
  label: string;
  role: string;
  color: string;
  size: number;
}

const NETWORK_NODES: NodeMeta[] = [
  { pos: [0, 0, 0], label: 'USG Core Firewall', role: 'HQ Inspection', color: '#0A9CFF', size: 0.34 },
  { pos: [-2.35, 1.05, -0.5], label: 'ACE Branch North', role: 'SD-WAN + LTE', color: '#38BDF8', size: 0.17 },
  { pos: [2.4, 1.15, -0.4], label: 'AnexConnect Cloud', role: 'Central NMS', color: '#8B5CF6', size: 0.18 },
  { pos: [-2.0, -1.25, 0.85], label: 'VPN Concentrator', role: 'Remote Access', color: '#8B5CF6', size: 0.17 },
  { pos: [2.15, -1.1, 0.8], label: 'OT / SCADA Zone', role: 'Isolated Plant', color: '#E11D48', size: 0.17 },
  { pos: [0.15, 2.05, 0.45], label: 'AnexHub ZTD', role: 'Auto Provision', color: '#10B981', size: 0.16 },
  { pos: [0, -1.95, -0.6], label: 'AnexSPOT Wi-Fi', role: 'Captive AAA', color: '#10B981', size: 0.16 },
];

const EDGES: [number, number][] = [
  [0, 1],
  [0, 2],
  [0, 3],
  [0, 4],
  [0, 5],
  [0, 6],
  [1, 5],
  [2, 4],
  [1, 3],
];

function NetworkGraphScene() {
  const groupRef = useRef<THREE.Group>(null);
  const shieldRingA = useRef<THREE.Mesh>(null);
  const shieldRingB = useRef<THREE.Mesh>(null);
  const packetRefs = useRef<(THREE.Mesh | null)[]>([]);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const packets = useMemo(
    () =>
      EDGES.map(([a, b], idx) => ({
        start: new THREE.Vector3(...NETWORK_NODES[a].pos),
        end: new THREE.Vector3(...NETWORK_NODES[b].pos),
        speed: 0.28 + (idx % 3) * 0.11,
        offset: idx * 0.19,
        color: idx % 4 === 0 ? '#10B981' : idx % 3 === 0 ? '#8B5CF6' : idx % 5 === 0 ? '#E11D48' : '#38BDF8',
      })),
    []
  );

  useFrame((state, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.085;
    }
    if (shieldRingA.current) {
      shieldRingA.current.rotation.z += delta * 0.22;
    }
    if (shieldRingB.current) {
      shieldRingB.current.rotation.x -= delta * 0.18;
    }
    const t = state.clock.getElapsedTime();
    packets.forEach((p, i) => {
      const mesh = packetRefs.current[i];
      if (!mesh) return;
      const alpha = (t * p.speed + p.offset) % 1;
      mesh.position.lerpVectors(p.start, p.end, alpha);
    });
  });

  return (
    <group ref={groupRef}>
      {NETWORK_NODES.map((node, idx) => {
        const isHovered = hoveredIndex === idx;
        return (
          <group key={node.label} position={node.pos}>
            <mesh
              onPointerOver={() => setHoveredIndex(idx)}
              onPointerOut={() => setHoveredIndex(null)}
            >
              <icosahedronGeometry args={[isHovered ? node.size * 1.25 : node.size, 1]} />
              <meshStandardMaterial
                color={node.color}
                emissive={node.color}
                emissiveIntensity={isHovered ? 1.8 : idx === 0 ? 1.2 : 0.65}
                roughness={0.25}
                metalness={0.7}
              />
            </mesh>
            {(isHovered || idx === 0) && (
              <Html distanceFactor={8} position={[0, node.size + 0.25, 0]} center>
                <div className="pointer-events-none px-2.5 py-1 rounded-lg bg-[#070B14]/95 border border-white/20 text-[10px] font-mono whitespace-nowrap shadow-xl">
                  <span className="text-white font-bold block">{node.label}</span>
                  <span className="text-[#38BDF8]">{node.role}</span>
                </div>
              </Html>
            )}
          </group>
        );
      })}

      {/* Dual Cybersecurity Firewall Rings */}
      <mesh ref={shieldRingA} rotation={[Math.PI / 2.3, 0.25, 0]}>
        <torusGeometry args={[0.72, 0.018, 12, 64]} />
        <meshStandardMaterial color="#8B5CF6" emissive="#8B5CF6" emissiveIntensity={0.95} />
      </mesh>
      <mesh ref={shieldRingB} rotation={[0.6, Math.PI / 3, 0]}>
        <torusGeometry args={[1.05, 0.012, 12, 64]} />
        <meshStandardMaterial color="#0A9CFF" emissive="#0A9CFF" emissiveIntensity={0.65} />
      </mesh>

      {/* Fiber / VPN Conduits */}
      {EDGES.map(([a, b], idx) => (
        <Line
          key={idx}
          points={[NETWORK_NODES[a].pos, NETWORK_NODES[b].pos]}
          color={idx % 3 === 0 ? '#6D28D9' : '#0A9CFF'}
          lineWidth={1.25}
          transparent
          opacity={0.48}
        />
      ))}

      {/* Live Packet Flows */}
      {packets.map((p, idx) => (
        <mesh
          key={`pkt-${idx}`}
          ref={(el) => {
            packetRefs.current[idx] = el;
          }}
        >
          <sphereGeometry args={[0.055, 10, 10]} />
          <meshBasicMaterial color={p.color} />
        </mesh>
      ))}
    </group>
  );
}

export default function ThreeScene({ className = '' }: { className?: string }) {
  return (
    <div className={`relative w-full h-full ${className}`} aria-label="Interactive 3D AnexGATE network security mesh">
      <Canvas
        camera={{ position: [0, 0.45, 5.9], fov: 44 }}
        dpr={[1, 1.5]}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      >
        <ambientLight intensity={0.6} />
        <pointLight position={[5, 5, 5]} intensity={1.8} color="#38BDF8" />
        <pointLight position={[-5, -4, 4]} intensity={1.1} color="#8B5CF6" />
        <pointLight position={[0, -5, -3]} intensity={0.8} color="#E11D48" />
        <NetworkGraphScene />
        <OrbitControls enableZoom={false} enablePan={false} autoRotate={false} />
      </Canvas>
    </div>
  );
}
