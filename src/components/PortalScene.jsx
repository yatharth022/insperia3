import { Component, useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Sparkles } from "@react-three/drei";
import * as THREE from "three";

class CanvasErrorBoundary extends Component {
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

const PORTAL_VERTEX_SHADER = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const PORTAL_FRAGMENT_SHADER = `
  uniform float uTime;
  varying vec2 vUv;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash(i + vec2(0.0, 0.0)), hash(i + vec2(1.0, 0.0)), u.x),
      mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
      u.y
    );
  }

  float fbm(vec2 p) {
    float v = 0.0;
    float a = 0.5;
    for (int i = 0; i < 4; i++) {
      v += a * noise(p);
      p *= 2.05;
      a *= 0.5;
    }
    return v;
  }

  void main() {
    vec2 centered = (vUv - 0.5) * 2.0;
    float r = length(centered);
    float angle = atan(centered.y, centered.x);

    // Swirling dimensional distortion
    float swirl = angle + (1.4 - r) * 3.4 - uTime * 0.55;
    vec2 warpUv = vec2(cos(swirl), sin(swirl)) * r * 2.2;
    float n1 = fbm(warpUv + vec2(uTime * 0.18, -uTime * 0.12));
    float n2 = fbm(warpUv * 1.8 - vec2(uTime * 0.24, uTime * 0.16));
    float energy = smoothstep(0.28, 0.88, n1 * 0.65 + n2 * 0.55);

    // Concentric event-horizon rings
    float horizon = smoothstep(0.55, 0.86, r) * smoothstep(1.0, 0.78, r);
    float innerAbyss = smoothstep(0.08, 0.58, r);
    float outerFade = 1.0 - smoothstep(0.76, 1.0, r);

    vec3 obsidian = vec3(0.02, 0.027, 0.027);
    vec3 darkEmerald = vec3(0.008, 0.145, 0.122);
    vec3 deepEmerald = vec3(0.024, 0.239, 0.196);
    vec3 emeraldGlow = vec3(0.0, 0.722, 0.580);
    vec3 antiqueGold = vec3(0.773, 0.643, 0.353);

    vec3 col = mix(obsidian, darkEmerald, innerAbyss);
    col = mix(col, deepEmerald, energy * innerAbyss * 0.9);
    col += emeraldGlow * pow(energy, 2.2) * horizon * 1.45;
    col += antiqueGold * pow(n2, 3.0) * horizon * 0.62;

    // Fine radiant filament near portal lip
    float rimPulse = exp(-abs(r - 0.82) * 24.0) * (0.7 + 0.3 * sin(angle * 6.0 + uTime * 1.6));
    col += emeraldGlow * rimPulse * 0.9;
    col += antiqueGold * exp(-abs(r - 0.86) * 32.0) * 0.55;

    float alpha = clamp((innerAbyss * 0.9 + horizon * 0.95) * outerFade, 0.0, 0.95);
    gl_FragColor = vec4(col, alpha);
  }
`;

function PortalVortex() {
  const materialRef = useRef(null);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
    }),
    []
  );

  useFrame((_, delta) => {
    if (materialRef.current) {
      materialRef.current.uniforms.uTime.value += delta;
    }
  });

  return (
    <mesh position={[0, 0, -0.35]}>
      <circleGeometry args={[2.38, 96]} />
      <shaderMaterial
        ref={materialRef}
        vertexShader={PORTAL_VERTEX_SHADER}
        fragmentShader={PORTAL_FRAGMENT_SHADER}
        uniforms={uniforms}
        transparent
        depthWrite={false}
        blending={THREE.NormalBlending}
      />
    </mesh>
  );
}

function RadialNotches({ count = 24, radius = 2.75, size = [0.05, 0.14, 0.06], color = "#C5A45A" }) {
  const items = useMemo(() => {
    return Array.from({ length: count }, (_, idx) => {
      const angle = (idx / count) * Math.PI * 2;
      return {
        position: [Math.cos(angle) * radius, Math.sin(angle) * radius, 0],
        rotation: [0, 0, angle + Math.PI / 2],
      };
    });
  }, [count, radius]);

  return (
    <group>
      {items.map((item, idx) => (
        <mesh key={idx} position={item.position} rotation={item.rotation}>
          <boxGeometry args={size} />
          <meshStandardMaterial
            color={color}
            metalness={0.92}
            roughness={0.22}
            emissive={idx % 3 === 0 ? "#00B894" : "#000000"}
            emissiveIntensity={idx % 3 === 0 ? 0.35 : 0}
          />
        </mesh>
      ))}
    </group>
  );
}

function MechanicalRings({ isMobile }) {
  const outerRef = useRef(null);
  const goldRef = useRef(null);
  const silverRef = useRef(null);
  const conduitRef = useRef(null);
  const haloRef = useRef(null);

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    if (outerRef.current) {
      outerRef.current.rotation.z += delta * 0.08;
      outerRef.current.rotation.x = Math.sin(t * 0.25) * 0.06;
    }
    if (goldRef.current) {
      goldRef.current.rotation.z -= delta * 0.16;
      goldRef.current.rotation.y = Math.sin(t * 0.35) * 0.22;
      goldRef.current.rotation.x = 0.24 + Math.cos(t * 0.28) * 0.08;
    }
    if (silverRef.current) {
      silverRef.current.rotation.z += delta * 0.22;
      silverRef.current.rotation.y = -0.26 + Math.cos(t * 0.3) * 0.14;
      silverRef.current.rotation.x = -0.18;
    }
    if (conduitRef.current) {
      conduitRef.current.rotation.z -= delta * 0.34;
    }
    if (haloRef.current) {
      haloRef.current.rotation.z += delta * 0.04;
    }
  });

  const seg = isMobile ? 64 : 112;

  return (
    <group>
      {/* Outer Sovereign Emerald-Obsidian Monolith Ring */}
      <group ref={outerRef}>
        <mesh>
          <torusGeometry args={[2.76, 0.068, 18, seg]} />
          <meshStandardMaterial
            color="#063D32"
            metalness={0.86}
            roughness={0.26}
            emissive="#02251F"
            emissiveIntensity={0.45}
          />
        </mesh>
        <RadialNotches count={isMobile ? 16 : 24} radius={2.76} size={[0.045, 0.16, 0.09]} color="#C5A45A" />
      </group>

      {/* Antique Gold Gyroscopic Astrolabe Ring */}
      <group ref={goldRef}>
        <mesh>
          <torusGeometry args={[2.42, 0.032, 16, seg]} />
          <meshStandardMaterial color="#C5A45A" metalness={0.94} roughness={0.2} />
        </mesh>
        <RadialNotches count={isMobile ? 8 : 12} radius={2.42} size={[0.035, 0.1, 0.05]} color="#00B894" />
      </group>

      {/* Metallic Silver Chronometer Ring */}
      <group ref={silverRef}>
        <mesh>
          <torusGeometry args={[2.1, 0.022, 14, seg]} />
          <meshStandardMaterial color="#AEB7B5" metalness={0.96} roughness={0.16} />
        </mesh>
      </group>

      {/* Inner Glowing Emerald Energy Conduit Arcs */}
      <group ref={conduitRef} position={[0, 0, 0.08]}>
        {[0, 1, 2].map((idx) => (
          <mesh key={idx} rotation={[0, 0, (idx * Math.PI * 2) / 3]}>
            <torusGeometry args={[1.82, 0.016, 12, 48, Math.PI * 0.42]} />
            <meshStandardMaterial
              color="#00B894"
              emissive="#00B894"
              emissiveIntensity={1.9}
              metalness={0.3}
              roughness={0.2}
            />
          </mesh>
        ))}
      </group>

      {/* Outer Architectural Halo */}
      <group ref={haloRef} position={[0, 0, -0.22]}>
        <mesh>
          <torusGeometry args={[3.18, 0.012, 10, seg]} />
          <meshStandardMaterial color="#C5A45A" metalness={0.9} roughness={0.25} opacity={0.75} transparent />
        </mesh>
      </group>
    </group>
  );
}

function OrbitingMonoliths({ isMobile }) {
  const shards = useMemo(() => {
    const all = [
      { pos: [-3.5, 1.5, -0.8], scale: 0.18, gold: true },
      { pos: [3.6, -1.2, -0.6], scale: 0.21, gold: false },
      { pos: [-3.1, -1.7, 0.3], scale: 0.14, gold: false },
      { pos: [3.1, 1.75, 0.2], scale: 0.16, gold: true },
      { pos: [-2.1, 2.65, -1.1], scale: 0.13, gold: false },
      { pos: [2.25, -2.55, -0.9], scale: 0.15, gold: true },
      { pos: [-4.1, 0.15, -1.3], scale: 0.19, gold: false },
      { pos: [4.2, 0.25, -1.1], scale: 0.17, gold: true },
    ];
    return isMobile ? all.slice(0, 4) : all;
  }, [isMobile]);

  return (
    <group>
      {shards.map((shard, idx) => (
        <Float key={idx} speed={1.2 + idx * 0.15} rotationIntensity={1.1} floatIntensity={0.9}>
          <mesh position={shard.pos} scale={[shard.scale, shard.scale * 1.9, shard.scale]}>
            <octahedronGeometry args={[1, 0]} />
            <meshStandardMaterial
              color={shard.gold ? "#C5A45A" : "#063D32"}
              metalness={0.88}
              roughness={0.24}
              emissive={shard.gold ? "#C5A45A" : "#00B894"}
              emissiveIntensity={0.22}
            />
          </mesh>
        </Float>
      ))}
    </group>
  );
}

function PortalRig({ isMobile, reducedMotion }) {
  const groupRef = useRef(null);

  useFrame((state, delta) => {
    if (reducedMotion || isMobile || !groupRef.current) return;
    const targetX = state.pointer.x * 0.22;
    const targetY = state.pointer.y * 0.16;
    groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, targetX, delta * 2.5);
    groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, -targetY, delta * 2.5);
  });

  return (
    <group ref={groupRef} scale={isMobile ? 0.68 : 1.02} position={[0, isMobile ? 0.12 : 0.05, 0]}>
      <PortalVortex />
      <MechanicalRings isMobile={isMobile} />
      <OrbitingMonoliths isMobile={isMobile} />
      <Sparkles
        count={isMobile ? 45 : 110}
        scale={isMobile ? 6.2 : 8.5}
        size={isMobile ? 1.8 : 2.3}
        speed={0.35}
        opacity={0.7}
        color="#00B894"
      />
      <Sparkles
        count={isMobile ? 20 : 48}
        scale={isMobile ? 5.5 : 7.5}
        size={1.6}
        speed={0.22}
        opacity={0.55}
        color="#C5A45A"
      />
    </group>
  );
}

function FallbackPortal() {
  return (
    <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
      <div
        className="w-[300px] h-[300px] sm:w-[440px] sm:h-[440px] md:w-[560px] md:h-[560px] rounded-full opacity-80"
        style={{
          background:
            "radial-gradient(circle, rgba(5,7,7,0.95) 28%, rgba(2,37,31,0.75) 52%, rgba(0,184,148,0.28) 68%, rgba(197,164,90,0.18) 76%, transparent 82%)",
          boxShadow: "0 0 90px rgba(0, 184, 148, 0.25), inset 0 0 60px rgba(6, 61, 50, 0.6)",
          border: "1px solid rgba(197, 164, 90, 0.35)",
        }}
      />
    </div>
  );
}

export const PortalScene = ({ isMobile, reducedMotion }) => {
  if (reducedMotion) {
    return <FallbackPortal />;
  }

  return (
    <div className="absolute inset-0 pointer-events-none z-0">
      <CanvasErrorBoundary fallback={<FallbackPortal />}>
        <Canvas
          dpr={isMobile ? [1, 1.35] : [1, 1.8]}
          camera={{ position: [0, 0, 7.2], fov: 46 }}
          gl={{ antialias: !isMobile, alpha: true, powerPreference: "high-performance" }}
        >
          <fog attach="fog" args={["#050707", 7.5, 16]} />
          <ambientLight intensity={0.45} color="#AEB7B5" />
          <pointLight position={[0, 0, 3.2]} intensity={3.4} distance={12} color="#00B894" />
          <pointLight position={[-3.5, 2.8, 3.5]} intensity={1.9} distance={12} color="#C5A45A" />
          <directionalLight position={[4, -2, 5]} intensity={1.1} color="#AEB7B5" />
          <PortalRig isMobile={isMobile} reducedMotion={reducedMotion} />
        </Canvas>
      </CanvasErrorBoundary>
    </div>
  );
};
