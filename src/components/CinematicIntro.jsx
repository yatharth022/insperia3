import { useEffect, useRef, useState, useCallback } from "react";
import * as THREE from "three";
import { EffectComposer } from "three/examples/jsm/postprocessing/EffectComposer.js";
import { RenderPass } from "three/examples/jsm/postprocessing/RenderPass.js";
import { UnrealBloomPass } from "three/examples/jsm/postprocessing/UnrealBloomPass.js";
import { ShaderPass } from "three/examples/jsm/postprocessing/ShaderPass.js";
import gsap from "gsap";
import { Volume2, VolumeX, FastForward } from "lucide-react";
import { CinematicAudioEngine, getCaptionAtTime } from "@/audio/cinematicAudioEngine";

const LENS_SHADER = {
  uniforms: {
    tDiffuse: { value: null },
    uAberration: { value: 0.0015 },
    uRadialBlur: { value: 0.0 },
  },
  vertexShader: `
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,
  fragmentShader: `
    uniform sampler2D tDiffuse;
    uniform float uAberration;
    uniform float uRadialBlur;
    varying vec2 vUv;

    void main() {
      vec2 dir = vUv - vec2(0.5);
      float dist = length(dir);
      vec2 offset = dir * uAberration * (0.4 + dist * 1.4);

      vec4 col = vec4(0.0);
      if (uRadialBlur > 0.001) {
        for (int i = 0; i < 6; i++) {
          float scale = 1.0 - uRadialBlur * (float(i) / 6.0) * dist;
          vec2 sampleUv = vec2(0.5) + dir * scale;
          float r = texture2D(tDiffuse, sampleUv + offset).r;
          float g = texture2D(tDiffuse, sampleUv).g;
          float b = texture2D(tDiffuse, sampleUv - offset).b;
          col += vec4(r, g, b, 1.0);
        }
        col /= 6.0;
      } else {
        float r = texture2D(tDiffuse, vUv + offset).r;
        float g = texture2D(tDiffuse, vUv).g;
        float b = texture2D(tDiffuse, vUv - offset).b;
        col = vec4(r, g, b, 1.0);
      }

      gl_FragColor = col;
    }
  `,
};

const COSMIC_PORTAL_VERTEX = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const COSMIC_PORTAL_FRAGMENT = `
  uniform float uTime;
  uniform float uOpen;
  uniform float uExplosion;
  varying vec2 vUv;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x),
      mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
      u.y
    );
  }

  float fbm(vec2 p) {
    float v = 0.0;
    float a = 0.5;
    for (int i = 0; i < 4; i++) {
      v += a * noise(p);
      p *= 2.1;
      a *= 0.5;
    }
    return v;
  }

  void main() {
    vec2 c = (vUv - 0.5) * 2.0;
    float r = length(c);
    float angle = atan(c.y, c.x);

    float swirl = angle + (1.3 - r) * 4.2 - uTime * 0.9;
    vec2 wUv = vec2(cos(swirl), sin(swirl)) * r * 2.4;
    float n1 = fbm(wUv + vec2(uTime * 0.25, -uTime * 0.18));
    float n2 = fbm(wUv * 1.9 - vec2(uTime * 0.3, uTime * 0.2));
    float energy = smoothstep(0.24, 0.9, n1 * 0.6 + n2 * 0.55);

    vec3 obsidian = vec3(0.015, 0.02, 0.03);
    vec3 navy = vec3(0.03, 0.07, 0.18);
    vec3 emerald = vec3(0.0, 0.72, 0.58);
    vec3 violet = vec3(0.45, 0.20, 0.85);
    vec3 gold = vec3(0.78, 0.64, 0.35);

    float horizon = smoothstep(0.46, 0.84, r) * smoothstep(1.0, 0.74, r);
    float innerAbyss = smoothstep(0.06, 0.56, r);
    float outerFade = 1.0 - smoothstep(0.74, 1.0, r);

    vec3 col = mix(obsidian, navy * 0.6, innerAbyss * 0.7);
    col += emerald * pow(energy, 2.0) * horizon * 1.55;
    col += violet * pow(n2, 2.6) * horizon * (0.5 + uExplosion * 0.8);
    col += gold * exp(-abs(r - 0.83) * 26.0) * 0.75;

    float rim = exp(-abs(r - 0.79) * 22.0) * (0.75 + 0.25 * sin(angle * 8.0 + uTime * 2.2));
    col += emerald * rim * 1.1;

    float alpha = clamp((innerAbyss * 0.88 + horizon) * outerFade * uOpen, 0.0, 0.98);
    gl_FragColor = vec4(col, alpha);
  }
`;

const LOGO_PARTICLE_VERTEX = `
  attribute vec3 aTarget;
  attribute vec3 aColor;
  attribute float aSize;
  uniform float uAssemble;
  uniform float uTime;
  uniform float uOpacity;
  varying vec3 vColor;
  varying float vAlpha;

  void main() {
    vColor = aColor;
    vAlpha = uOpacity;

    // Swirl offset while converging
    float arc = (1.0 - uAssemble) * 3.4;
    float s = sin(arc + position.x * 0.15);
    float c = cos(arc + position.y * 0.15);
    vec3 startSwirled = vec3(
      position.x * c - position.z * s,
      position.y + sin(uTime * 1.8 + position.x) * 0.25 * (1.0 - uAssemble),
      position.x * s + position.z * c
    );

    vec3 pos = mix(startSwirled, aTarget, smoothstep(0.0, 1.0, uAssemble));
    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    gl_PointSize = aSize * (280.0 / max(1.0, -mvPosition.z));
    gl_Position = projectionMatrix * mvPosition;
  }
`;

const LOGO_PARTICLE_FRAGMENT = `
  varying vec3 vColor;
  varying float vAlpha;
  void main() {
    vec2 d = gl_PointCoord - vec2(0.5);
    float dist = length(d);
    if (dist > 0.5) discard;
    float glow = pow(1.0 - dist * 2.0, 1.8);
    gl_FragColor = vec4(vColor * (0.9 + glow * 0.6), glow * vAlpha);
  }
`;

function sampleLogoParticleTargets(isMobile) {
  const canvas = document.createElement("canvas");
  canvas.width = 960;
  canvas.height = 240;
  const ctx = canvas.getContext("2d");

  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = "#ffffff";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.font = '700 116px "Cormorant Garamond", Georgia, serif';
  ctx.fillText("INSPIRIA 6.0", canvas.width / 2, canvas.height / 2);

  const imgData = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
  const step = isMobile ? 6 : 4;
  const scaleX = isMobile ? 0.0052 : 0.0086;
  const scaleY = isMobile ? 0.0052 : 0.0086;

  const targets = [];
  const starts = [];
  const colors = [];
  const sizes = [];

  const emerald = new THREE.Color("#00B894");
  const gold = new THREE.Color("#C5A45A");
  const silver = new THREE.Color("#D5DCDA");

  for (let y = 0; y < canvas.height; y += step) {
    for (let x = 0; x < canvas.width; x += step) {
      const alpha = imgData[(y * canvas.width + x) * 4 + 3];
      if (alpha > 110) {
        const tx = (x - canvas.width / 2) * scaleX;
        const ty = -(y - canvas.height / 2) * scaleY + 0.15;
        const tz = (Math.random() - 0.5) * 0.16;

        targets.push(tx, ty, tz);

        const angle = Math.random() * Math.PI * 2;
        const radius = 3.5 + Math.random() * 8.5;
        starts.push(
          Math.cos(angle) * radius,
          (Math.random() - 0.5) * 7.5,
          Math.sin(angle) * radius - 2.0
        );

        // Color "6.0" region predominantly gold, "INSPIRIA" emerald + silver
        const isVersionRegion = x > canvas.width * 0.68;
        const c = isVersionRegion
          ? gold.clone().lerp(silver, Math.random() * 0.3)
          : Math.random() > 0.35
            ? emerald.clone().lerp(silver, Math.random() * 0.35)
            : gold;
        colors.push(c.r, c.g, c.b);
        sizes.push(isMobile ? 0.11 + Math.random() * 0.08 : 0.09 + Math.random() * 0.07);
      }
    }
  }

  return {
    count: targets.length / 3,
    starts: new Float32Array(starts),
    targets: new Float32Array(targets),
    colors: new Float32Array(colors),
    sizes: new Float32Array(sizes),
  };
}

export const CinematicIntro = ({ onComplete }) => {
  const mountRef = useRef(null);
  const overlayRef = useRef(null);
  const fractureRef = useRef(null);
  const logoOverlayRef = useRef(null);
  const taglineRef = useRef(null);
  const progressRef = useRef(null);

  const masterTlRef = useRef(null);
  const audioRef = useRef(null);
  const completedRef = useRef(false);

  const [soundEnabled, setSoundEnabled] = useState(false);
  const [caption, setCaption] = useState("");
  const [isExiting, setIsExiting] = useState(false);

  const finishIntro = useCallback(() => {
    if (completedRef.current) return;
    completedRef.current = true;
    setIsExiting(true);

    if (audioRef.current) {
      audioRef.current.disable();
    }

    setTimeout(() => {
      onComplete?.();
    }, 380);
  }, [onComplete]);

  const handleToggleSound = () => {
    const engine = audioRef.current;
    if (!engine) return;

    if (soundEnabled) {
      engine.disable();
      setSoundEnabled(false);
    } else {
      const currentTime = masterTlRef.current ? masterTlRef.current.time() : 0;
      const ok = engine.enable(currentTime);
      setSoundEnabled(ok);
    }
  };

  const handleSkip = () => {
    if (masterTlRef.current) {
      masterTlRef.current.kill();
    }
    finishIntro();
  };

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const isMobile = window.innerWidth < 768;
    const engine = new CinematicAudioEngine();
    audioRef.current = engine;

    // Shared animated state mutated by the single 10s GSAP Master Timeline
    const animState = {
      camZ: 23.0,
      camShake: 0,
      sparkScale: 0.02,
      sparkOpacity: 0,
      explosion: 0,
      fractureOpacity: 0,
      lightningOpacity: 0,
      portalOpen: 0,
      portalScale: 0.4,
      vortexSpeed: 1.0,
      vortexOpacity: 0,
      logoAssemble: 0,
      logoParticlesOpacity: 0,
      logoTextOpacity: 0,
      storyOpacity: 0,
      aberration: 0.001,
      radialBlur: 0,
      bloomStrength: 0.8,
      masterOpacity: 1,
    };

    let renderer;
    let composer;
    let rafId = null;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color("#020306");
    scene.fog = new THREE.FogExp2("#03060a", 0.035);

    const camera = new THREE.PerspectiveCamera(
      54,
      container.clientWidth / Math.max(1, container.clientHeight),
      0.1,
      120
    );
    camera.position.set(0, 0, animState.camZ);

    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isMobile,
        powerPreference: "high-performance",
        alpha: false,
      });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isMobile ? 1.35 : 1.75));
      renderer.setSize(container.clientWidth, container.clientHeight);
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.15;
      container.appendChild(renderer.domElement);

      composer = new EffectComposer(renderer);
      composer.addPass(new RenderPass(scene, camera));

      const bloomPass = new UnrealBloomPass(
        new THREE.Vector2(
          isMobile ? container.clientWidth * 0.5 : container.clientWidth,
          isMobile ? container.clientHeight * 0.5 : container.clientHeight
        ),
        0.85,
        0.55,
        0.2
      );
      composer.addPass(bloomPass);

      const lensPass = new ShaderPass(LENS_SHADER);
      composer.addPass(lensPass);

      // Lighting
      const ambient = new THREE.AmbientLight("#AEB7B5", 0.45);
      const emeraldLight = new THREE.PointLight("#00B894", 5, 35);
      emeraldLight.position.set(0, 0, 4);
      const violetLight = new THREE.PointLight("#7C3AED", 3.5, 32);
      violetLight.position.set(-5, 3, 2);
      const goldLight = new THREE.PointLight("#C5A45A", 3.5, 32);
      goldLight.position.set(5, -2.5, 3);
      scene.add(ambient, emeraldLight, violetLight, goldLight);

      // 1. Act I Tiny Emerald Singularity Spark
      const sparkGroup = new THREE.Group();
      const sparkCore = new THREE.Mesh(
        new THREE.SphereGeometry(0.18, 24, 24),
        new THREE.MeshBasicMaterial({ color: "#00B894", transparent: true, opacity: 0 })
      );
      const sparkHalo = new THREE.Mesh(
        new THREE.SphereGeometry(0.55, 24, 24),
        new THREE.MeshBasicMaterial({
          color: "#C5A45A",
          transparent: true,
          opacity: 0,
          blending: THREE.AdditiveBlending,
        })
      );
      sparkGroup.add(sparkCore, sparkHalo);
      scene.add(sparkGroup);

      // 2. Act II Colliding Dimensional Shockwave Rings (Emerald, Violet, Gold)
      const shockwaves = [
        { color: "#00B894", radius: 1.6, rot: [0.4, 0.3, 0] },
        { color: "#7C3AED", radius: 2.1, rot: [-0.5, 0.4, 0.2] },
        { color: "#C5A45A", radius: 2.6, rot: [0.2, -0.6, 0.4] },
      ].map((cfg) => {
        const mesh = new THREE.Mesh(
          new THREE.TorusGeometry(cfg.radius, 0.032, 12, isMobile ? 48 : 84),
          new THREE.MeshBasicMaterial({
            color: cfg.color,
            transparent: true,
            opacity: 0,
            blending: THREE.AdditiveBlending,
          })
        );
        mesh.rotation.set(...cfg.rot);
        scene.add(mesh);
        return mesh;
      });

      // 3. Act III Gigantic 3D Cosmic Portal & Metallic Rings
      const portalGroup = new THREE.Group();
      const portalUniforms = {
        uTime: { value: 0 },
        uOpen: { value: 0 },
        uExplosion: { value: 0 },
      };
      const portalDisk = new THREE.Mesh(
        new THREE.CircleGeometry(3.2, isMobile ? 64 : 96),
        new THREE.ShaderMaterial({
          vertexShader: COSMIC_PORTAL_VERTEX,
          fragmentShader: COSMIC_PORTAL_FRAGMENT,
          uniforms: portalUniforms,
          transparent: true,
          depthWrite: false,
        })
      );
      portalGroup.add(portalDisk);

      const ringConfigs = [
        { r: 3.35, tube: 0.07, color: "#063D32", emissive: "#00B894", speed: 0.35 },
        { r: 2.95, tube: 0.035, color: "#C5A45A", emissive: "#C5A45A", speed: -0.55 },
        { r: 2.55, tube: 0.025, color: "#AEB7B5", emissive: "#7C3AED", speed: 0.72 },
      ];
      const portalRings = ringConfigs.map((rc) => {
        const ring = new THREE.Mesh(
          new THREE.TorusGeometry(rc.r, rc.tube, 14, isMobile ? 64 : 100),
          new THREE.MeshStandardMaterial({
            color: rc.color,
            emissive: rc.emissive,
            emissiveIntensity: 0.65,
            metalness: 0.9,
            roughness: 0.22,
            transparent: true,
            opacity: 0,
          })
        );
        ring.userData.speed = rc.speed;
        portalGroup.add(ring);
        return ring;
      });
      scene.add(portalGroup);

      // 4. Thousands of Spiraling Cosmic Vortex Particles
      const vortexCount = isMobile ? 1400 : 3600;
      const vortexPositions = new Float32Array(vortexCount * 3);
      const vortexColors = new Float32Array(vortexCount * 3);
      const palette = [
        new THREE.Color("#00B894"),
        new THREE.Color("#7C3AED"),
        new THREE.Color("#C5A45A"),
        new THREE.Color("#AEB7B5"),
      ];

      for (let i = 0; i < vortexCount; i++) {
        const angle = Math.random() * Math.PI * 2;
        const radius = 1.2 + Math.random() * 11.5;
        const z = (Math.random() - 0.5) * 28;
        vortexPositions[i * 3] = Math.cos(angle) * radius;
        vortexPositions[i * 3 + 1] = Math.sin(angle) * radius;
        vortexPositions[i * 3 + 2] = z;

        const c = palette[i % palette.length];
        vortexColors[i * 3] = c.r;
        vortexColors[i * 3 + 1] = c.g;
        vortexColors[i * 3 + 2] = c.b;
      }

      const vortexGeom = new THREE.BufferGeometry();
      vortexGeom.setAttribute("position", new THREE.BufferAttribute(vortexPositions, 3));
      vortexGeom.setAttribute("color", new THREE.BufferAttribute(vortexColors, 3));

      const vortexMat = new THREE.PointsMaterial({
        size: isMobile ? 0.085 : 0.065,
        vertexColors: true,
        transparent: true,
        opacity: 0,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });
      const vortexPoints = new THREE.Points(vortexGeom, vortexMat);
      scene.add(vortexPoints);

      // 5. Act IV Particle-Assembled INSPIRIA 6.0 Logo
      const logoData = sampleLogoParticleTargets(isMobile);
      const logoGeom = new THREE.BufferGeometry();
      logoGeom.setAttribute("position", new THREE.BufferAttribute(logoData.starts, 3));
      logoGeom.setAttribute("aTarget", new THREE.BufferAttribute(logoData.targets, 3));
      logoGeom.setAttribute("aColor", new THREE.BufferAttribute(logoData.colors, 3));
      logoGeom.setAttribute("aSize", new THREE.BufferAttribute(logoData.sizes, 1));

      const logoUniforms = {
        uAssemble: { value: 0 },
        uTime: { value: 0 },
        uOpacity: { value: 0 },
      };
      const logoMat = new THREE.ShaderMaterial({
        vertexShader: LOGO_PARTICLE_VERTEX,
        fragmentShader: LOGO_PARTICLE_FRAGMENT,
        uniforms: logoUniforms,
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      });
      const logoPoints = new THREE.Points(logoGeom, logoMat);
      logoPoints.position.set(0, 0, 1.4);
      // Shrink the particle name so it fits on narrow phone screens
      const fitLogo = () => logoPoints.scale.setScalar(Math.min(1, camera.aspect * (isMobile ? 1.2 : 0.75)));
      fitLogo();
      scene.add(logoPoints);

      // Single Synchronized 10-Second Master GSAP Timeline (strict <= 10.0s)
      const tl = gsap.timeline({
        onUpdate: () => {
          const t = tl.time();
          setCaption(getCaptionAtTime(t));
          if (progressRef.current) {
            progressRef.current.style.transform = `scaleX(${Math.min(1, t / 10)})`;
          }
          if (overlayRef.current) {
            overlayRef.current.style.opacity = String(animState.masterOpacity);
          }
          if (fractureRef.current) {
            fractureRef.current.style.opacity = String(animState.fractureOpacity);
          }
          if (logoOverlayRef.current) {
            logoOverlayRef.current.style.opacity = String(animState.logoTextOpacity);
          }
          if (taglineRef.current) {
            taglineRef.current.style.opacity = String(animState.storyOpacity);
          }
        },
        onComplete: finishIntro,
      });
      masterTlRef.current = tl;

      // 0 - 2s: Void, Heartbeat, Tiny Emerald Spark, Camera Approach
      tl.to(animState, { sparkOpacity: 1, sparkScale: 0.45, camZ: 17.5, duration: 2.0, ease: "power1.inOut" }, 0);

      // 2 - 4s: Sudden Dimensional Explosion, Reality Fractures, Lightning, Camera Rush
      tl.to(animState, {
        explosion: 1,
        fractureOpacity: 0.95,
        lightningOpacity: 1,
        vortexOpacity: 0.9,
        vortexSpeed: 4.5,
        aberration: 0.011,
        radialBlur: 0.14,
        camShake: 0.22,
        bloomStrength: 1.45,
        camZ: 9.2,
        duration: 1.1,
        ease: "power3.out",
      }, 2.0)
        .to(animState, {
          fractureOpacity: 0.25,
          lightningOpacity: 0.15,
          aberration: 0.004,
          radialBlur: 0.06,
          camShake: 0.06,
          duration: 0.9,
          ease: "power2.out",
        }, 3.1);

      // 4 - 6s: Gigantic 3D Cosmic Portal Opens + Bass Impact + Particle Vortex
      tl.to(animState, {
        sparkOpacity: 0,
        portalOpen: 1,
        portalScale: 1.05,
        vortexSpeed: 3.2,
        bloomStrength: 1.25,
        camShake: 0.16,
        camZ: 6.8,
        duration: 1.2,
        ease: "power3.out",
      }, 4.0)
        .to(animState, {
          camShake: 0,
          aberration: 0.002,
          radialBlur: 0.02,
          bloomStrength: 0.95,
          duration: 0.8,
          ease: "power2.out",
        }, 5.2);

      // 6 - 8.5s: Particle-Assembled INSPIRIA 6.0 Reveal
      tl.to(animState, {
        logoParticlesOpacity: 1,
        logoAssemble: 1,
        vortexSpeed: 1.4,
        duration: 1.45,
        ease: "power3.inOut",
      }, 6.0)
        .to(animState, {
          logoTextOpacity: 1,
          logoParticlesOpacity: 0.28,
          bloomStrength: 1.15,
          duration: 0.85,
          ease: "power2.out",
        }, 7.35);

      // 8.5 - 10.0s: "YOUR STORY BEGINS HERE." + Portal Expands into Homepage Hero
      tl.to(animState, {
        storyOpacity: 1,
        duration: 0.55,
        ease: "power2.out",
      }, 8.5)
        .to(animState, {
          portalScale: 2.8,
          camZ: 1.8,
          radialBlur: 0.12,
          aberration: 0.008,
          logoTextOpacity: 0,
          logoParticlesOpacity: 0,
          storyOpacity: 0,
          masterOpacity: 0,
          duration: 0.95,
          ease: "power3.in",
        }, 9.05);

      const clock = new THREE.Clock();
      const animate = () => {
        rafId = requestAnimationFrame(animate);
        const dt = Math.min(clock.getDelta(), 0.05);
        const elapsed = clock.getElapsedTime();

        // Spark pulse
        const beat = 1 + Math.sin(elapsed * 6.2) * 0.15;
        sparkGroup.scale.setScalar(animState.sparkScale * beat);
        sparkCore.material.opacity = animState.sparkOpacity;
        sparkHalo.material.opacity = animState.sparkOpacity * 0.45;

        // Colliding shockwave rings
        shockwaves.forEach((sw, idx) => {
          const s = 0.4 + animState.explosion * (2.2 + idx * 1.1);
          sw.scale.setScalar(s);
          sw.rotation.z += dt * (0.8 + idx * 0.3);
          sw.material.opacity =
            animState.explosion * Math.max(0, 1 - animState.portalOpen * 0.75) * 0.72;
        });

        // Portal & Metallic Rings
        portalUniforms.uTime.value = elapsed;
        portalUniforms.uOpen.value = animState.portalOpen;
        portalUniforms.uExplosion.value = animState.explosion;
        portalGroup.scale.setScalar(
          animState.portalScale * (isMobile ? 0.68 : 1.0)
        );

        portalRings.forEach((ring, idx) => {
          ring.material.opacity = animState.portalOpen * 0.9;
          ring.rotation.z += dt * ring.userData.speed;
          ring.rotation.x = Math.sin(elapsed * 0.4 + idx) * 0.18;
          ring.rotation.y = Math.cos(elapsed * 0.35 + idx) * 0.2;
        });

        // Cosmic Vortex Particles
        vortexMat.opacity = animState.vortexOpacity;
        vortexPoints.rotation.z += dt * 0.18 * animState.vortexSpeed;
        const posArr = vortexGeom.attributes.position.array;
        for (let i = 2; i < posArr.length; i += 3) {
          posArr[i] += dt * 3.5 * animState.vortexSpeed;
          if (posArr[i] > 14) posArr[i] = -14;
        }
        vortexGeom.attributes.position.needsUpdate = true;

        // Logo Particle Assembly
        logoUniforms.uAssemble.value = animState.logoAssemble;
        logoUniforms.uTime.value = elapsed;
        logoUniforms.uOpacity.value = animState.logoParticlesOpacity;

        // Camera position + subtle controlled shake
        const shakeX = (Math.random() - 0.5) * animState.camShake;
        const shakeY = (Math.random() - 0.5) * animState.camShake;
        camera.position.set(shakeX, shakeY, animState.camZ);

        // Post-processing uniforms
        bloomPass.strength = animState.bloomStrength;
        lensPass.uniforms.uAberration.value = animState.aberration;
        lensPass.uniforms.uRadialBlur.value = animState.radialBlur;

        composer.render();
      };

      animate();

      const handleResize = () => {
        if (!container || !renderer || !composer) return;
        const w = container.clientWidth;
        const h = Math.max(1, container.clientHeight);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
        composer.setSize(w, h);
        fitLogo();
      };
      window.addEventListener("resize", handleResize);

      return () => {
        window.removeEventListener("resize", handleResize);
        if (rafId) cancelAnimationFrame(rafId);
        tl.kill();
        engine.dispose();
        vortexGeom.dispose();
        vortexMat.dispose();
        logoGeom.dispose();
        logoMat.dispose();
        composer.dispose();
        renderer.dispose();
        if (renderer.domElement.parentNode === container) {
          container.removeChild(renderer.domElement);
        }
      };
    } catch {
      // Graceful fallback timeline if WebGL is unavailable
      const fallbackTl = gsap.timeline({
        onUpdate: () => setCaption(getCaptionAtTime(fallbackTl.time())),
        onComplete: finishIntro,
      });
      masterTlRef.current = fallbackTl;
      fallbackTl
        .to(logoOverlayRef.current, { opacity: 1, duration: 1.5 }, 6.0)
        .to(taglineRef.current, { opacity: 1, duration: 0.7 }, 8.5)
        .to(overlayRef.current, { opacity: 0, duration: 0.7 }, 9.3);

      return () => {
        fallbackTl.kill();
        engine.dispose();
      };
    }
  }, [finishIntro]);
  // Play sound straight away if allowed, otherwise on the first tap
useEffect(() => {
  const overlay = overlayRef.current;
  const startSound = () => {
    const time = masterTlRef.current?.time() ?? 0;
    setSoundEnabled(audioRef.current?.enable(time) ?? false);
  };

  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  const probe = AudioCtx ? new AudioCtx() : null;
  const allowed = probe?.state === "running";
  probe?.close();

  if (allowed) startSound();
  else overlay.addEventListener("click", startSound, { once: true });
  return () => overlay.removeEventListener("click", startSound);
}, []);

  return (
    <div
      ref={overlayRef}
      className={`fixed inset-0 z-[100] bg-[#020306] overflow-hidden select-none transition-opacity duration-300 ${
        isExiting ? "opacity-0 pointer-events-none" : "opacity-100"
      }`}
      aria-label="INSPIRIA 6.0 Opening Sequence"
    >
      {/* 3D WebGL Cosmic Canvas */}
      <div ref={mountRef} className="absolute inset-0 w-full h-full" />

      {/* Reality Fractures & Multiverse Lightning SVG Layer (Act II) */}
      <div
        ref={fractureRef}
        className="absolute inset-0 pointer-events-none opacity-0 mix-blend-screen"
      >
        <svg viewBox="0 0 1440 900" className="w-full h-full" preserveAspectRatio="none">
          <defs>
            <linearGradient id="boltEmerald" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#00B894" stopOpacity="0" />
              <stop offset="50%" stopColor="#00B894" stopOpacity="0.95" />
              <stop offset="100%" stopColor="#C5A45A" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="boltViolet" x1="100%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#7C3AED" stopOpacity="0" />
              <stop offset="50%" stopColor="#A78BFA" stopOpacity="0.9" />
              <stop offset="100%" stopColor="#00B894" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path
            d="M 140 80 L 420 260 L 380 310 L 720 450 L 670 500 L 1060 720 L 1310 830"
            fill="none"
            stroke="url(#boltEmerald)"
            strokeWidth="2.5"
          />
          <path
            d="M 1290 90 L 960 280 L 1010 340 L 720 450 L 770 510 L 410 730 L 170 860"
            fill="none"
            stroke="url(#boltViolet)"
            strokeWidth="2.2"
          />
          <path
            d="M 720 0 L 700 220 L 745 270 L 720 450 L 690 640 L 735 710 L 720 900"
            fill="none"
            stroke="#C5A45A"
            strokeOpacity="0.55"
            strokeWidth="1.6"
          />
        </svg>
      </div>

      {/* Act IV: Metallic INSPIRIA 6.0 Lockup (Revealed over assembled particles) */}
      <div
        ref={logoOverlayRef}
        className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none opacity-0 px-4 text-center"
      >
        <p className="text-[10px] sm:text-xs uppercase tracking-[0.42em] text-[#00B894] font-semibold mb-3 drop-shadow-[0_0_16px_rgba(0,184,148,0.8)]">
          TPC-PCE Presents
        </p>
        <h1 className="font-display font-bold whitespace-nowrap text-[clamp(2.1rem,11vw,6.8rem)] leading-none tracking-[0.06em] text-silver-gradient drop-shadow-[0_0_40px_rgba(0,184,148,0.45)]">
          INSPIRIA{" "}
          <span className="text-gold-gradient drop-shadow-[0_0_32px_rgba(197,164,90,0.6)]">
            6.0
          </span>
        </h1>
      </div>

      {/* Act V: "YOUR STORY BEGINS HERE." */}
      <div
        ref={taglineRef}
        className="absolute inset-x-0 bottom-[26%] sm:bottom-[24%] flex justify-center pointer-events-none opacity-0 px-4 text-center"
      >
        <p className="text-xs sm:text-sm md:text-base uppercase tracking-[0.44em] text-[#F2E2B6] font-semibold drop-shadow-[0_0_24px_rgba(197,164,90,0.65)]">
          YOUR STORY BEGINS HERE.
        </p>
      </div>

      {/* Top Audio & Skip Controls */}
      <div className="absolute top-4 sm:top-6 left-4 sm:left-6 right-4 sm:right-6 z-20 flex items-center justify-between gap-3">
        
        {soundEnabled ? (
  <button
    type="button"
    onClick={handleToggleSound}
    className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#00B894] bg-[#063D32]/85 text-xs text-white"
  >
    <Volume2 className="w-3.5 h-3.5" />
    Mute
  </button>
) : (
  <span className="inline-flex items-center gap-2 text-xs text-[#F2E2B6]">
    <VolumeX className="w-3.5 h-3.5" />
    Tap anywhere for sound
  </span>
)}

        <button
          type="button"
          onClick={handleSkip}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#050707]/80 hover:bg-[#02251F]/90 border border-[#AEB7B5]/35 hover:border-[#C5A45A]/70 text-[#D5DCDA] hover:text-white text-[11px] uppercase tracking-[0.18em] font-semibold transition-all duration-300 backdrop-blur-md"
        >
          <span>Skip Intro</span>
          <FastForward className="w-3.5 h-3.5 text-[#C5A45A]" />
        </button>
      </div>

      {/* Synchronized Cinematic Captions */}
      <div className="absolute bottom-8 sm:bottom-10 inset-x-0 px-4 flex justify-center pointer-events-none z-20">
        {caption && (
          <div className="px-5 py-2.5 rounded-full bg-[#050707]/80 border border-[#C5A45A]/25 backdrop-blur-md max-w-xl text-center">
            <p className="text-xs sm:text-sm tracking-[0.08em] text-[#D5DCDA] font-medium">
              {caption}
            </p>
          </div>
        )}
      </div>

      {/* 10s Timeline Progress Hairline */}
      <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-white/10 z-20">
        <div
          ref={progressRef}
          className="h-full origin-left scale-x-0 bg-gradient-to-r from-[#00B894] via-[#C5A45A] to-[#00B894]"
        />
      </div>
    </div>
  );
};
