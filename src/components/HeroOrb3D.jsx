import React, { Component, useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Sparkles } from '@react-three/drei';
import * as THREE from 'three';

class WebGLErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

function createCrescentGeometry(innerR, outerR, startAngle, endAngle, crestBoost = 0, depth = 0.28) {
  const shape = new THREE.Shape();
  const steps = 64;

  // Outer arc
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const angle = startAngle + (endAngle - startAngle) * t;
    // Taper smoothly toward tips, add aerodynamic crest near start
    const taper = Math.sin(Math.pow(t, 0.72) * Math.PI);
    const fin = crestBoost > 0 && t < 0.22 ? Math.sin((t / 0.22) * Math.PI) * crestBoost : 0;
    const r = innerR + (outerR - innerR) * (0.18 + 0.82 * taper) + fin;
    const x = Math.cos(angle) * r;
    const y = Math.sin(angle) * r;
    if (i === 0) shape.moveTo(x, y);
    else shape.lineTo(x, y);
  }

  // Inner arc returning
  for (let i = steps; i >= 0; i--) {
    const t = i / steps;
    const angle = startAngle + (endAngle - startAngle) * t;
    const offset = 0.08 * Math.sin(t * Math.PI);
    const r = innerR - offset;
    const x = Math.cos(angle) * r;
    const y = Math.sin(angle) * r;
    shape.lineTo(x, y);
  }
  shape.closePath();

  const extrudeSettings = {
    depth,
    bevelEnabled: true,
    bevelSegments: 6,
    steps: 2,
    bevelSize: 0.045,
    bevelThickness: 0.055,
    curveSegments: 48,
  };

  const geo = new THREE.ExtrudeGeometry(shape, extrudeSettings);
  geo.center();
  return geo;
}

function Narola3DVortex({ pointerRef }) {
  const rootRef = useRef();
  const innerCrestRef = useRef();
  const outerWaveRef = useRef();
  const ring1Ref = useRef();
  const ring2Ref = useRef();
  const coreRef = useRef();

  const innerCrestGeo = useMemo(
    () => createCrescentGeometry(0.76, 1.52, Math.PI * 0.62, Math.PI * 1.92, 0.22, 0.34),
    []
  );
  const outerWaveGeo = useMemo(
    () => createCrescentGeometry(0.92, 1.66, -Math.PI * 0.42, Math.PI * 0.86, 0.0, 0.24),
    []
  );

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    const px = pointerRef.current.x;
    const py = pointerRef.current.y;

    if (rootRef.current) {
      // Smooth mouse-follow tilt & parallax
      const targetRotY = px * 0.48 + Math.sin(t * 0.35) * 0.14;
      const targetRotX = -py * 0.35 + Math.cos(t * 0.28) * 0.08;
      rootRef.current.rotation.y = THREE.MathUtils.lerp(rootRef.current.rotation.y, targetRotY, 0.055);
      rootRef.current.rotation.x = THREE.MathUtils.lerp(rootRef.current.rotation.x, targetRotX, 0.055);
      rootRef.current.position.x = THREE.MathUtils.lerp(rootRef.current.position.x, px * 0.28, 0.04);
      rootRef.current.position.y = THREE.MathUtils.lerp(rootRef.current.position.y, py * 0.2, 0.04);
    }

    if (innerCrestRef.current) {
      innerCrestRef.current.rotation.z -= delta * 0.22;
    }
    if (outerWaveRef.current) {
      outerWaveRef.current.rotation.z -= delta * 0.16;
    }
    if (ring1Ref.current) {
      ring1Ref.current.rotation.z += delta * 0.35;
      ring1Ref.current.rotation.x = Math.PI * 0.38 + Math.sin(t * 0.5) * 0.08;
    }
    if (ring2Ref.current) {
      ring2Ref.current.rotation.z -= delta * 0.28;
      ring2Ref.current.rotation.y = Math.PI * 0.3 + Math.cos(t * 0.45) * 0.08;
    }
    if (coreRef.current) {
      coreRef.current.rotation.y += delta * 0.45;
      coreRef.current.rotation.x += delta * 0.2;
      const pulse = 1 + Math.sin(t * 2.2) * 0.035;
      coreRef.current.scale.setScalar(pulse);
    }
  });

  return (
    <Float speed={1.8} rotationIntensity={0.22} floatIntensity={0.45}>
      <group ref={rootRef}>
        {/* Primary Electric-Blue Sweeping Crescent (Logo Crest) */}
        <mesh ref={innerCrestRef} geometry={innerCrestGeo} position={[-0.12, 0.06, 0.08]}>
          <meshPhysicalMaterial
            color="#087CF0"
            emissive="#0A58CA"
            emissiveIntensity={0.65}
            metalness={0.45}
            roughness={0.18}
            clearcoat={1}
            clearcoatRoughness={0.1}
          />
        </mesh>

        {/* Secondary Luminous Sky-Blue Outer Crescent (Logo Wave) */}
        <mesh ref={outerWaveRef} geometry={outerWaveGeo} position={[0.14, -0.06, -0.08]}>
          <meshPhysicalMaterial
            color="#B8E2FF"
            emissive="#168BFF"
            emissiveIntensity={0.55}
            metalness={0.25}
            roughness={0.15}
            transparent
            opacity={0.94}
            clearcoat={1}
          />
        </mesh>

        {/* Glowing Inner Vortex Ring matching the logo's crisp center circle */}
        <mesh position={[0, 0, 0]}>
          <torusGeometry args={[0.64, 0.03, 24, 96]} />
          <meshStandardMaterial
            color="#FFFFFF"
            emissive="#B8E2FF"
            emissiveIntensity={1.6}
            toneMapped={false}
          />
        </mesh>

        {/* Translucent Faceted Core */}
        <mesh ref={coreRef}>
          <icosahedronGeometry args={[0.42, 2]} />
          <meshPhysicalMaterial
            color="#B8E2FF"
            emissive="#168BFF"
            emissiveIntensity={0.6}
            metalness={0.15}
            roughness={0.08}
            wireframe={false}
            transparent
            opacity={0.75}
            clearcoat={1}
          />
        </mesh>

        {/* Wireframe Quantum Cage around Core */}
        <mesh scale={1.18}>
          <icosahedronGeometry args={[0.45, 1]} />
          <meshBasicMaterial color="#B8E2FF" wireframe transparent opacity={0.28} />
        </mesh>

        {/* Tilted Orbital Ring 1 + Satellite Node */}
        <group ref={ring1Ref} rotation={[Math.PI * 0.38, 0.25, 0]}>
          <mesh>
            <torusGeometry args={[2.08, 0.016, 16, 128]} />
            <meshStandardMaterial
              color="#168BFF"
              emissive="#168BFF"
              emissiveIntensity={1.4}
              transparent
              opacity={0.8}
            />
          </mesh>
          <mesh position={[2.08, 0, 0]}>
            <sphereGeometry args={[0.07, 16, 16]} />
            <meshStandardMaterial color="#FFFFFF" emissive="#B8E2FF" emissiveIntensity={2.4} />
          </mesh>
        </group>

        {/* Tilted Orbital Ring 2 + Satellite Node */}
        <group ref={ring2Ref} rotation={[-Math.PI * 0.32, Math.PI * 0.3, 0.5]}>
          <mesh>
            <torusGeometry args={[2.42, 0.012, 16, 128]} />
            <meshStandardMaterial
              color="#B8E2FF"
              emissive="#087CF0"
              emissiveIntensity={1.1}
              transparent
              opacity={0.55}
            />
          </mesh>
          <mesh position={[-2.42, 0, 0]}>
            <sphereGeometry args={[0.055, 16, 16]} />
            <meshStandardMaterial color="#B8E2FF" emissive="#168BFF" emissiveIntensity={2.2} />
          </mesh>
        </group>
      </group>
    </Float>
  );
}

function ParticleHalo({ pointerRef }) {
  const pointsRef = useRef();
  const count = 240;

  const { positions, colors } = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    const c1 = new THREE.Color('#087CF0');
    const c2 = new THREE.Color('#B8E2FF');
    const c3 = new THREE.Color('#FFFFFF');

    for (let i = 0; i < count; i++) {
      const r = 2.4 + Math.random() * 2.8;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      pos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      pos[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      pos[i * 3 + 2] = r * Math.cos(phi) * 0.65;

      const mix = i % 3 === 0 ? c1 : i % 3 === 1 ? c2 : c3;
      col[i * 3] = mix.r;
      col[i * 3 + 1] = mix.g;
      col[i * 3 + 2] = mix.b;
    }
    return { positions: pos, colors: col };
  }, []);

  useFrame((state, delta) => {
    if (!pointsRef.current) return;
    pointsRef.current.rotation.y += delta * 0.045;
    pointsRef.current.rotation.x = THREE.MathUtils.lerp(
      pointsRef.current.rotation.x,
      pointerRef.current.y * 0.14,
      0.03
    );
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-color" args={[colors, 3]} />
      </bufferGeometry>
      <pointsMaterial size={0.038} vertexColors transparent opacity={0.8} sizeAttenuation />
    </points>
  );
}

function FallbackOrb() {
  return (
    <div className="relative w-full h-full flex items-center justify-center">
      <div className="relative w-72 h-72 sm:w-96 sm:h-96 flex items-center justify-center">
        <div className="absolute inset-0 rounded-full border border-[#168BFF]/40 animate-pulse-ring" />
        <div className="absolute inset-6 rounded-full border border-[#B8E2FF]/30 animate-spin" style={{ animationDuration: '24s' }} />
        <div className="relative w-48 h-48 sm:w-60 sm:h-60 rounded-full bg-gradient-to-br from-[#087CF0]/30 to-[#061B3A]/90 backdrop-blur-xl border border-[#B8E2FF]/30 flex items-center justify-center shadow-[0_0_80px_rgba(22,139,255,0.45)]">
          <img
            src="/narola-logo.png"
            alt="Narola Infotech 3D Emblem"
            className="w-36 h-36 sm:w-44 sm:h-44 rounded-full object-contain drop-shadow-[0_0_24px_rgba(22,139,255,0.65)]"
          />
        </div>
      </div>
    </div>
  );
}

export function HeroOrb3D() {
  const pointerRef = useRef({ x: 0, y: 0 });

  const handlePointerMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const y = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
    pointerRef.current = { x, y };
  };

  const handlePointerLeave = () => {
    pointerRef.current = { x: 0, y: 0 };
  };

  return (
    <div
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative isolate w-full h-[380px] sm:h-[480px] lg:h-[580px] cursor-grab active:cursor-grabbing"
      aria-label="Interactive 3D Narola Infotech Orbital Logo"
    >
      {/* Ambient Radial Aura */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-8 rounded-full bg-radial from-[#168BFF]/30 via-[#087CF0]/12 to-transparent blur-3xl"
      />

      <WebGLErrorBoundary fallback={<FallbackOrb />}>
        <Canvas
          camera={{ position: [0, 0, 6.1], fov: 42 }}
          dpr={[1, 2]}
          gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        >
          <ambientLight intensity={1.1} color="#B8E2FF" />
          <hemisphereLight args={['#FFFFFF', '#061B3A', 1.2]} />
          <directionalLight position={[5, 6, 5]} intensity={2.8} color="#FFFFFF" />
          <directionalLight position={[-5, -4, 3]} intensity={1.4} color="#168BFF" />
          <pointLight position={[-4, -3, 4]} intensity={2.5} color="#168BFF" />
          <pointLight position={[3, 2, -3]} intensity={2.0} color="#B8E2FF" />

          <Narola3DVortex pointerRef={pointerRef} />
          <ParticleHalo pointerRef={pointerRef} />
          <Sparkles count={45} scale={5.5} size={2.2} speed={0.35} color="#B8E2FF" opacity={0.65} />
        </Canvas>
      </WebGLErrorBoundary>
    </div>
  );
}
