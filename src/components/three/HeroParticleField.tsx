import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

// ---------------------------------------------------------------------------
// Constants
// ---------------------------------------------------------------------------

const PARTICLE_COLOR = new THREE.Color(0xe6170f);
const LINE_COLOR = new THREE.Color(230 / 255, 23 / 255, 15 / 255);
const LINE_OPACITY = 0.08;

const DESKTOP_COUNT = 2000;
const MOBILE_COUNT = 500;

const SPREAD_X = 15;
const SPREAD_Y = 8;
const SPREAD_Z = 15;

const CONNECTION_DISTANCE = 2.8;
const MAX_CONNECTIONS = 600; // cap line segments per frame for perf

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

function isMobile() {
  return typeof window !== "undefined" && window.innerWidth < 768;
}

function prefersReducedMotion() {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

// ---------------------------------------------------------------------------
// ParticleSystem – rendered inside <Canvas>
// ---------------------------------------------------------------------------

function ParticleSystem({ count }: { count: number }) {
  const pointsRef = useRef<THREE.Points>(null);
  const linesRef = useRef<THREE.LineSegments>(null);
  const mouseRef = useRef({ x: 0, y: 0 });
  const { camera } = useThree();

  // ---- Initial positions & velocities (memoised) ----
  const { positions, velocities } = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const vel = new Float32Array(count * 3); // small per-particle phase / speed variance
    for (let i = 0; i < count; i++) {
      const i3 = i * 3;
      pos[i3] = (Math.random() - 0.5) * SPREAD_X * 2;
      pos[i3 + 1] = (Math.random() - 0.5) * SPREAD_Y * 2;
      pos[i3 + 2] = (Math.random() - 0.5) * SPREAD_Z * 2;
      // velocity stores phase offsets & amplitude multipliers
      vel[i3] = Math.random() * Math.PI * 2; // phase x
      vel[i3 + 1] = Math.random() * Math.PI * 2; // phase y
      vel[i3 + 2] = 0.3 + Math.random() * 0.5; // amplitude multiplier
    }
    return { positions: pos, velocities: vel };
  }, [count]);

  // ---- Geometry for points ----
  const pointsGeometry = useMemo(() => {
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(positions.slice(), 3));
    return geo;
  }, [positions]);

  // ---- Geometry for connection lines (pre-allocate) ----
  const linesGeometry = useMemo(() => {
    const geo = new THREE.BufferGeometry();
    // 2 vertices per segment, 3 floats per vertex
    const buf = new Float32Array(MAX_CONNECTIONS * 2 * 3);
    geo.setAttribute("position", new THREE.BufferAttribute(buf, 3));
    geo.setDrawRange(0, 0);
    return geo;
  }, []);

  const linesMaterial = useMemo(
    () =>
      new THREE.LineBasicMaterial({
        color: LINE_COLOR,
        transparent: true,
        opacity: LINE_OPACITY,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      }),
    [],
  );

  // ---- Mouse tracking for parallax ----
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      mouseRef.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouseRef.current.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };
    window.addEventListener("mousemove", handler, { passive: true });
    return () => window.removeEventListener("mousemove", handler);
  }, []);

  // ---- Store base positions for sine drift ----
  const basePositions = useMemo(() => positions.slice(), [positions]);

  // ---- Animation loop ----
  useFrame((_, delta) => {
    if (!pointsRef.current || !linesRef.current) return;

    const posAttr = pointsRef.current.geometry.getAttribute(
      "position",
    ) as THREE.BufferAttribute;
    const arr = posAttr.array as Float32Array;
    const time = performance.now() * 0.001;

    // -- Animate particles with sine drift --
    for (let i = 0; i < count; i++) {
      const i3 = i * 3;
      const phaseX = velocities[i3];
      const phaseY = velocities[i3 + 1];
      const amp = velocities[i3 + 2];

      arr[i3] =
        basePositions[i3] + Math.sin(time * 0.15 + phaseX) * amp * 0.6;
      arr[i3 + 1] =
        basePositions[i3 + 1] + Math.sin(time * 0.2 + phaseY) * amp * 0.4;
      arr[i3 + 2] =
        basePositions[i3 + 2] +
        Math.cos(time * 0.12 + phaseX + phaseY) * amp * 0.5;
    }
    posAttr.needsUpdate = true;

    // -- Connection lines (check a subset for perf) --
    const linePosAttr = linesRef.current.geometry.getAttribute(
      "position",
    ) as THREE.BufferAttribute;
    const lineArr = linePosAttr.array as Float32Array;
    let segIdx = 0;

    // stride through particles; on mobile check fewer pairs
    const step = count > 1000 ? 3 : 1;
    const distSq = CONNECTION_DISTANCE * CONNECTION_DISTANCE;

    outer: for (let i = 0; i < count; i += step) {
      const ax = arr[i * 3];
      const ay = arr[i * 3 + 1];
      const az = arr[i * 3 + 2];
      for (let j = i + 1; j < count; j += step) {
        const dx = ax - arr[j * 3];
        const dy = ay - arr[j * 3 + 1];
        const dz = az - arr[j * 3 + 2];
        const d = dx * dx + dy * dy + dz * dz;
        if (d < distSq) {
          const off = segIdx * 6; // 2 verts * 3 floats
          lineArr[off] = ax;
          lineArr[off + 1] = ay;
          lineArr[off + 2] = az;
          lineArr[off + 3] = arr[j * 3];
          lineArr[off + 4] = arr[j * 3 + 1];
          lineArr[off + 5] = arr[j * 3 + 2];
          segIdx++;
          if (segIdx >= MAX_CONNECTIONS) break outer;
        }
      }
    }

    linePosAttr.needsUpdate = true;
    linesRef.current.geometry.setDrawRange(0, segIdx * 2);

    // -- Subtle mouse parallax on camera --
    const targetX = mouseRef.current.x * 0.6;
    const targetY = mouseRef.current.y * 0.4;
    camera.position.x += (targetX - camera.position.x) * 0.02;
    camera.position.y += (targetY - camera.position.y) * 0.02;
    camera.lookAt(0, 0, 0);
  });

  // ---- Point material (tiny dots, red, 30 % opacity) ----
  const pointsMaterial = useMemo(
    () =>
      new THREE.PointsMaterial({
        color: PARTICLE_COLOR,
        size: isMobile() ? 1 : 1.5,
        sizeAttenuation: false,
        transparent: true,
        opacity: 0.3,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      }),
    [],
  );

  return (
    <>
      <points ref={pointsRef} geometry={pointsGeometry} material={pointsMaterial} />
      <lineSegments ref={linesRef} geometry={linesGeometry} material={linesMaterial} />
    </>
  );
}

// ---------------------------------------------------------------------------
// HeroParticleField – public component
// ---------------------------------------------------------------------------

export default function HeroParticleField() {
  const [reducedMotion, setReducedMotion] = useState(false);
  const [mobile, setMobile] = useState(false);

  useEffect(() => {
    setReducedMotion(prefersReducedMotion());
    setMobile(isMobile());

    const mql = window.matchMedia("(prefers-reduced-motion: reduce)");
    const handler = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mql.addEventListener("change", handler);
    return () => mql.removeEventListener("change", handler);
  }, []);

  if (reducedMotion) {
    return (
      <div
        style={{
          position: "absolute",
          inset: 0,
          zIndex: 0,
          background:
            "radial-gradient(ellipse at 50% 40%, rgba(230,23,15,0.06) 0%, transparent 70%)",
        }}
      />
    );
  }

  return (
    <div style={{ position: "absolute", inset: 0, zIndex: 0 }}>
      <Canvas
        gl={{ alpha: true, antialias: false, powerPreference: "high-performance" }}
        dpr={mobile ? 0.75 : 1}
        camera={{ position: [0, 0, 12], fov: 60 }}
        style={{ background: "transparent" }}
        frameloop="always"
      >
        <ParticleSystem count={mobile ? MOBILE_COUNT : DESKTOP_COUNT} />
      </Canvas>
    </div>
  );
}
