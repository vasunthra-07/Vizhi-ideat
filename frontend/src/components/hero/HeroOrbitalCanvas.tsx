import { Component, type ReactNode, useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { usePrefersReducedMotion } from '../../design-system';

class WebGLErrorBoundary extends Component<
  { fallback: ReactNode; children: ReactNode },
  { hasError: boolean }
> {
  constructor(props: { fallback: ReactNode; children: ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) return this.props.fallback;
    return this.props.children;
  }
}

function OrbitalAtmosphere({ reducedMotion }: { reducedMotion: boolean }) {
  const outerRingRef = useRef<THREE.Mesh>(null);
  const innerRingRef = useRef<THREE.Mesh>(null);
  const particlesRef = useRef<THREE.Points>(null);

  const particlePositions = useMemo(() => {
    const count = 96;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i += 1) {
      const angle = (i / count) * Math.PI * 2 * 3;
      const radius = 2.1 + ((i * 37) % 19) * 0.11;
      const y = (((i * 53) % 40) - 20) * 0.11;
      positions[i * 3] = Math.cos(angle) * radius;
      positions[i * 3 + 1] = y;
      positions[i * 3 + 2] = Math.sin(angle) * radius * 0.65 - 0.6;
    }
    return positions;
  }, []);

  useFrame((state, delta) => {
    if (reducedMotion) return;
    const dt = Math.min(delta, 0.05);
    if (outerRingRef.current) {
      outerRingRef.current.rotation.z += dt * 0.08;
      outerRingRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.25) * 0.14;
    }
    if (innerRingRef.current) {
      innerRingRef.current.rotation.z -= dt * 0.11;
      innerRingRef.current.rotation.x = 1.18 + Math.cos(state.clock.elapsedTime * 0.3) * 0.08;
    }
    if (particlesRef.current) {
      particlesRef.current.rotation.y += dt * 0.03;
    }

    const targetX = state.pointer.x * 0.22;
    const targetY = state.pointer.y * 0.12;
    state.camera.position.x = THREE.MathUtils.lerp(state.camera.position.x, targetX, 0.04);
    state.camera.position.y = THREE.MathUtils.lerp(state.camera.position.y, targetY, 0.04);
    state.camera.lookAt(0, 0, 0);
  });

  return (
    <>
      <ambientLight intensity={0.25} color="#F4F1EB" />
      <pointLight position={[-2.6, 1.5, 2.2]} intensity={8} color="#FF9138" distance={10} />
      <pointLight position={[2.4, 2.2, 1.4]} intensity={5.5} color="#7864E8" distance={10} />

      {/* Warm amber primary continuity ring */}
      <mesh ref={outerRingRef} rotation={[1.28, -0.22, 0.15]} position={[0, -0.08, -0.35]}>
        <torusGeometry args={[2.35, 0.008, 16, 140]} />
        <meshBasicMaterial color="#FF9138" transparent opacity={0.48} />
      </mesh>

      {/* Secondary violet verification arc */}
      <mesh ref={innerRingRef} rotation={[1.18, 0.34, -0.25]} position={[0, 0.18, -0.45]}>
        <torusGeometry args={[1.82, 0.006, 16, 120]} />
        <meshBasicMaterial color="#7864E8" transparent opacity={0.42} />
      </mesh>

      {/* Subtle depth particle field */}
      <points ref={particlesRef}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[particlePositions, 3]} />
        </bufferGeometry>
        <pointsMaterial size={0.025} color="#FFAE63" transparent opacity={0.55} sizeAttenuation />
      </points>
    </>
  );
}

export function HeroOrbitalCanvas() {
  const reducedMotion = usePrefersReducedMotion();

  return (
    <WebGLErrorBoundary fallback={null}>
      <div className="pointer-events-none absolute inset-0 z-10" aria-hidden="true">
        <Canvas
          dpr={[1, 1.75]}
          camera={{ position: [0, 0, 5.2], fov: 42 }}
          gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        >
          <OrbitalAtmosphere reducedMotion={reducedMotion} />
        </Canvas>
      </div>
    </WebGLErrorBoundary>
  );
}
