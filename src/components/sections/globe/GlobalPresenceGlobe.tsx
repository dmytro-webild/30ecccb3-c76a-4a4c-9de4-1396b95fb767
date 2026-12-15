"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import BlurReveal from "@/components/kit/BlurReveal";
import StarButton from "@/components/kit/StarButton";
import { mountShaderStage } from "@/components/kit/shaderStage";
import { resolveColor } from "@/components/geo/resolveColor";
import landMask from "@/components/geo/landMask.json";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type GlobeLocationItem = {
  id: string;
  city: string;
  country: string;
  role: "HEADQUARTERS" | "EXTENDED TEAM";
  lat: number;
  lng: number;
  specialty: string;
  description: string;
  timezone: string;
  isHq?: boolean;
};

const LOCATIONS: GlobeLocationItem[] = [
  {
    id: "manchester",
    city: "Manchester",
    country: "United Kingdom",
    role: "HEADQUARTERS",
    lat: 53.4808,
    lng: -2.2426,
    specialty: "Executive Leadership, Creative Direction & Film PR",
    description: "Our main production & brand studio, leading global client strategy, film publicity, and campaign direction.",
    timezone: "GMT / BST",
    isHq: true,
  },
  {
    id: "paris",
    city: "Paris",
    country: "France",
    role: "EXTENDED TEAM",
    lat: 48.8566,
    lng: 2.3522,
    specialty: "European Fashion, Art Direction & Luxury PR",
    description: "Extended creative team delivering European luxury brand narratives, high-fashion editorial, and media outreach.",
    timezone: "CET (UTC+1)",
  },
  {
    id: "lahore",
    city: "Lahore",
    country: "Pakistan",
    role: "EXTENDED TEAM",
    lat: 31.5204,
    lng: 74.3587,
    specialty: "VFX, 3D Animation & Post-Production",
    description: "Specialized post-production squad crafting high-end 3D graphics, visual effects, and color grading for cinematic projects.",
    timezone: "PKT (UTC+5)",
  },
  {
    id: "new-york",
    city: "New York",
    country: "United States",
    role: "EXTENDED TEAM",
    lat: 40.7128,
    lng: -74.006,
    specialty: "Americas Client Relations & Commercial Films",
    description: "Strategic Americas team servicing North American brand rollouts, press launches, and commercial film campaigns.",
    timezone: "EST (UTC-5)",
  },
];

const RAD = Math.PI / 180;
const CELL = 180 / landMask.length;
const GOLDEN = Math.PI * (3 - Math.sqrt(5));

const isLand = (lat: number, lng: number) => {
  const row = Math.min(landMask.length - 1, Math.max(0, Math.floor((90 - lat) / CELL)));
  const column = Math.floor((((lng + 180) % 360) + 360) % 360 / CELL);
  const rowStr = landMask[row];
  if (!rowStr) return false;
  const hex = parseInt(rowStr[column >> 2], 16);
  return (hex & (8 >> (column & 3))) > 0;
};

const toPoint = (lat: number, lng: number, radius = 1) => [
  radius * Math.cos(lat * RAD) * Math.sin((lng + 180) * RAD),
  radius * Math.sin(lat * RAD),
  radius * Math.cos(lat * RAD) * Math.cos((lng + 180) * RAD),
];

type GlobalPresenceGlobeProps = {
  tag?: string;
  title?: string;
  description?: string;
  ariaLabel?: string;
  className?: string;
};

export default function GlobalPresenceGlobe({
  tag = "GLOBAL PRESENCE",
  title = "HEADQUARTERS & EXTENDED TEAMS",
  description = "Mad Parrot is headquartered in Manchester with specialized extended teams in Paris, Lahore, and New York — powering global film PR and creative campaigns.",
  ariaLabel,
  className = "",
}: GlobalPresenceGlobeProps) {
  const globeRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const targetRotation = useRef({ x: 0.3, y: 0.5 });
  const currentRotation = useRef({ x: 0.3, y: 0.5 });
  const isDragging = useRef(false);
  const dragStart = useRef({ x: 0, y: 0 });

  const activeLoc = LOCATIONS[activeIndex];

  useEffect(() => {
    const loc = LOCATIONS[activeIndex];
    const targetY = -((loc.lng + 180) * RAD);
    const targetX = loc.lat * RAD * 0.4;
    targetRotation.current = { x: targetX, y: targetY };
  }, [activeIndex]);

  useEffect(() => {
    const host = globeRef.current;
    if (!host) return;

    let cleanup = () => {};
    const turnMatrix = new THREE.Matrix3();
    const euler = new THREE.Euler(0, 0, 0, "YXZ");
    const rotMatrix = new THREE.Matrix4();

    const position: number[] = [];
    const kind: number[] = [];

    const scatter = (total: number, keep: (lat: number, lng: number) => boolean, val: number) => {
      const step = Math.sqrt((4 * Math.PI) / total) * 0.9;
      const noise = (n: number) => (((Math.sin(n) * 43758.5453) % 1) + 1) % 1 - 0.5;
      for (let i = 0; i < total; i++) {
        const lat = THREE.MathUtils.clamp(Math.asin(1 - (2 * (i + 0.5)) / total) + noise(i * 12.9898) * step, -1.55, 1.55);
        const lng = (i * GOLDEN + (noise(i * 78.233) * step) / Math.cos(lat)) % (Math.PI * 2);
        const latDeg = lat / RAD;
        const lngDeg = lng / RAD - 180;
        if (!keep(latDeg, lngDeg)) continue;
        position.push(...toPoint(latDeg, lngDeg, 1));
        kind.push(val);
      }
    };

    scatter(5000, () => true, 0.4);
    scatter(38000, (lat, lng) => isLand(lat, lng), 1.2);

    const dotGeo = new THREE.BufferGeometry();
    dotGeo.setAttribute("position", new THREE.Float32BufferAttribute(position, 3));
    dotGeo.setAttribute("aKind", new THREE.Float32BufferAttribute(kind, 1));

    const [pr, pg, pb] = resolveColor(host, "var(--primary-cta, #DB95D2)");
    const [fr, fg, fb] = resolveColor(host, "var(--foreground, #FFFFFF)");

    const dotMat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      uniforms: {
        uTurn: { value: turnMatrix },
        uSize: { value: new THREE.Vector2(1, 1) },
        uRadius: { value: 1 },
        uRatio: { value: 1 },
        uPrimary: { value: new THREE.Vector3(pr, pg, pb) },
        uInk: { value: new THREE.Vector3(fr, fg, fb) },
      },
      vertexShader: `
        attribute float aKind;
        uniform mat3 uTurn;
        uniform vec2 uSize;
        uniform float uRadius, uRatio;
        varying float vAlpha;
        varying float vKind;
        void main() {
          vec3 p = uTurn * position;
          vKind = aKind;
          float edge = smoothstep(-0.2, 0.45, p.z);
          vAlpha = edge * (aKind > 0.8 ? 0.85 : 0.2);
          vec2 at = vec2(uSize.x * 0.5 + p.x * uRadius, uSize.y * 0.5 - p.y * uRadius);
          gl_PointSize = (aKind > 0.8 ? 2.2 : 1.2) * uRatio;
          gl_Position = p.z > -0.2 ? vec4(at.x / uSize.x * 2.0 - 1.0, 1.0 - at.y / uSize.y * 2.0, 0.0, 1.0) : vec4(2.0, 2.0, 2.0, 1.0);
        }
      `,
      fragmentShader: `
        uniform vec3 uPrimary, uInk;
        varying float vAlpha;
        varying float vKind;
        void main() {
          float dist = length(gl_PointCoord - 0.5);
          float round = 1.0 - smoothstep(0.35, 0.5, dist);
          float alpha = vAlpha * round;
          if (alpha < 0.005) discard;
          vec3 col = mix(uInk, uPrimary, vKind > 0.8 ? 0.35 : 0.0);
          gl_FragColor = vec4(col * alpha, alpha);
        }
      `,
    });

    const dotsMesh = new THREE.Points(dotGeo, dotMat);

    const cityCoords = LOCATIONS.map((loc) => toPoint(loc.lat, loc.lng, 1.01));
    const cityPositions = cityCoords.flatMap((c) => c);
    const cityFlags = LOCATIONS.map((loc) => (loc.isHq ? 2.0 : 1.0));

    const cityGeo = new THREE.BufferGeometry();
    cityGeo.setAttribute("position", new THREE.Float32BufferAttribute(cityPositions, 3));
    cityGeo.setAttribute("aFlag", new THREE.Float32BufferAttribute(cityFlags, 1));

    const cityMat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      uniforms: {
        uTurn: { value: turnMatrix },
        uSize: { value: new THREE.Vector2(1, 1) },
        uRadius: { value: 1 },
        uRatio: { value: 1 },
        uTime: { value: 0 },
        uPrimary: { value: new THREE.Vector3(pr, pg, pb) },
      },
      vertexShader: `
        attribute float aFlag;
        uniform mat3 uTurn;
        uniform vec2 uSize;
        uniform float uRadius, uRatio;
        varying float vFlag;
        varying float vEdge;
        void main() {
          vec3 p = uTurn * position;
          vFlag = aFlag;
          vEdge = smoothstep(0.0, 0.3, p.z);
          vec2 at = vec2(uSize.x * 0.5 + p.x * uRadius, uSize.y * 0.5 - p.y * uRadius);
          gl_PointSize = (aFlag > 1.5 ? 18.0 : 12.0) * uRatio;
          gl_Position = p.z > 0.0 ? vec4(at.x / uSize.x * 2.0 - 1.0, 1.0 - at.y / uSize.y * 2.0, 0.0, 1.0) : vec4(2.0, 2.0, 2.0, 1.0);
        }
      `,
      fragmentShader: `
        uniform vec3 uPrimary;
        uniform float uTime;
        varying float vFlag;
        varying float vEdge;
        void main() {
          float d = length(gl_PointCoord - 0.5);
          float core = 1.0 - smoothstep(0.12, 0.22, d);
          float pulse = fract(uTime * 0.5);
          float ringRadius = mix(0.2, 0.48, pulse);
          float ring = (1.0 - smoothstep(0.02, 0.08, abs(d - ringRadius))) * (1.0 - pulse) * (vFlag > 1.5 ? 0.9 : 0.5);
          float alpha = vEdge * max(core, ring);
          if (alpha < 0.005) discard;
          vec3 col = vFlag > 1.5 ? uPrimary : vec3(1.0);
          gl_FragColor = vec4(col * alpha, alpha);
        }
      `,
    });

    const cityMesh = new THREE.Points(cityGeo, cityMat);

    const hqPos = new THREE.Vector3(...cityCoords[0]);
    const arcPositions: number[] = [];
    const arcProgress: number[] = [];
    const stepsPerArc = 48;

    LOCATIONS.slice(1).forEach((targetLoc) => {
      const targetPos = new THREE.Vector3(...toPoint(targetLoc.lat, targetLoc.lng, 1.01));
      for (let i = 0; i < stepsPerArc; i++) {
        const t1 = i / stepsPerArc;
        const t2 = (i + 1) / stepsPerArc;

        const lift1 = 1 + Math.sin(Math.PI * t1) * 0.18;
        const p1 = hqPos.clone().lerp(targetPos, t1).normalize().multiplyScalar(1.01 * lift1);

        const lift2 = 1 + Math.sin(Math.PI * t2) * 0.18;
        const p2 = hqPos.clone().lerp(targetPos, t2).normalize().multiplyScalar(1.01 * lift2);

        arcPositions.push(...p1.toArray(), ...p2.toArray());
        arcProgress.push(t1, t2);
      }
    });

    const arcGeo = new THREE.BufferGeometry();
    arcGeo.setAttribute("position", new THREE.Float32BufferAttribute(arcPositions, 3));
    arcGeo.setAttribute("aProgress", new THREE.Float32BufferAttribute(arcProgress, 1));

    const arcMat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      uniforms: {
        uTurn: { value: turnMatrix },
        uSize: { value: new THREE.Vector2(1, 1) },
        uRadius: { value: 1 },
        uTime: { value: 0 },
        uPrimary: { value: new THREE.Vector3(pr, pg, pb) },
      },
      vertexShader: `
        attribute float aProgress;
        uniform mat3 uTurn;
        uniform vec2 uSize;
        uniform float uRadius;
        varying float vProgress;
        varying float vEdge;
        void main() {
          vec3 p = uTurn * position;
          vProgress = aProgress;
          vEdge = smoothstep(0.0, 0.3, p.z);
          vec2 at = vec2(uSize.x * 0.5 + p.x * uRadius, uSize.y * 0.5 - p.y * uRadius);
          gl_Position = p.z > 0.0 ? vec4(at.x / uSize.x * 2.0 - 1.0, 1.0 - at.y / uSize.y * 2.0, 0.0, 1.0) : vec4(2.0, 2.0, 2.0, 1.0);
        }
      `,
      fragmentShader: `
        uniform vec3 uPrimary;
        uniform float uTime;
        varying float vProgress;
        varying float vEdge;
        void main() {
          float pulse = fract(uTime * 0.4);
          float head = smoothstep(0.0, 0.08, 0.08 - abs(vProgress - pulse));
          float baseAlpha = 0.25;
          float alpha = vEdge * (baseAlpha + head * 0.75);
          if (alpha < 0.005) discard;
          gl_FragColor = vec4(uPrimary * alpha, alpha);
        }
      `,
    });

    const arcMesh = new THREE.LineSegments(arcGeo, arcMat);

    const group = new THREE.Group();
    group.add(dotsMesh, cityMesh, arcMesh);

    const stopStage = mountShaderStage(host, group, 2, ({ time, delta, width, height, ratio }) => {
      if (!isDragging.current) {
        targetRotation.current.y += delta * 0.12;
      }

      const ease = 1 - Math.exp(-delta * 6);
      currentRotation.current.x += (targetRotation.current.x - currentRotation.current.x) * ease;
      currentRotation.current.y += (targetRotation.current.y - currentRotation.current.y) * ease;

      euler.set(currentRotation.current.x, currentRotation.current.y, 0, "YXZ");
      rotMatrix.makeRotationFromEuler(euler);
      turnMatrix.setFromMatrix4(rotMatrix);

      const rad = Math.min(width, height) * 0.42;

      dotMat.uniforms.uSize.value.set(width, height);
      dotMat.uniforms.uRadius.value = rad;
      dotMat.uniforms.uRatio.value = ratio;

      cityMat.uniforms.uSize.value.set(width, height);
      cityMat.uniforms.uRadius.value = rad;
      cityMat.uniforms.uRatio.value = ratio;
      cityMat.uniforms.uTime.value = time;

      arcMat.uniforms.uSize.value.set(width, height);
      arcMat.uniforms.uRadius.value = rad;
      arcMat.uniforms.uTime.value = time;
    });

    if (stopStage) cleanup = stopStage;

    const onPointerDown = (e: PointerEvent) => {
      isDragging.current = true;
      dragStart.current = { x: e.clientX, y: e.clientY };
    };

    const onPointerMove = (e: PointerEvent) => {
      if (!isDragging.current) return;
      const dx = e.clientX - dragStart.current.x;
      const dy = e.clientY - dragStart.current.y;
      dragStart.current = { x: e.clientX, y: e.clientY };

      targetRotation.current.y += dx * 0.005;
      targetRotation.current.x = THREE.MathUtils.clamp(targetRotation.current.x + dy * 0.005, -1.0, 1.0);
    };

    const onPointerUp = () => {
      isDragging.current = false;
    };

    host.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("pointermove", onPointerMove);
    window.addEventListener("pointerup", onPointerUp);

    return () => {
      cleanup();
      host.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);
      dotGeo.dispose();
      dotMat.dispose();
      cityGeo.dispose();
      cityMat.dispose();
      arcGeo.dispose();
      arcMat.dispose();
    };
  }, []);

  return (
    <section
      id="globe"
      data-drift="signal"
      aria-label={ariaLabel ?? title}
      className={cn("relative py-[var(--section-space)] text-foreground overflow-x-clip", className)}
    >
      <div className="mx-auto flex w-[var(--container)] flex-col gap-[clamp(1.5rem,3vw,3rem)]">
        {/* Main Header Glass Panel */}
        <div className="flex flex-col gap-4 border border-border bg-[color-mix(in_srgb,var(--background)_85%,transparent)] p-[1.375rem] backdrop-blur-[14px] lg:p-8">
          {tag && (
            <BlurReveal as="p" className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground">
              {tag}
            </BlurReveal>
          )}
          <BlurReveal as="h2" words={title} delay={0.05} className="max-w-[20ch] text-balance text-[length:var(--text-h1)] font-light leading-[1.1] uppercase" />
          {description && (
            <BlurReveal as="p" delay={0.15} className="max-w-[34rem] text-balance text-[length:var(--text-body-lg)] leading-[1.5] text-muted-foreground">
              {description}
            </BlurReveal>
          )}
        </div>

        {/* Location Tabs */}
        <div className="flex flex-wrap items-center gap-2 font-mono text-[length:var(--text-small)]">
          {LOCATIONS.map((loc, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={loc.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                className={cn(
                  "border px-3.5 py-1.5 uppercase transition-colors cursor-pointer",
                  isActive
                    ? "border-foreground bg-foreground text-background"
                    : "border-border bg-[color-mix(in_srgb,var(--background)_85%,transparent)] text-muted-foreground hover:text-foreground"
                )}
              >
                <span>{loc.city}</span>
                {loc.isHq && <span className="ml-1.5 opacity-70">[HQ]</span>}
              </button>
            );
          })}
        </div>

        {/* 3D Globe & Location Card Grid */}
        <div className="grid grid-cols-1 items-stretch gap-4 lg:grid-cols-12">
          {/* Globe Canvas Panel */}
          <div className="relative aspect-square w-full border border-border bg-[color-mix(in_srgb,var(--background)_85%,transparent)] p-4 backdrop-blur-[14px] lg:col-span-7">
            <div
              ref={globeRef}
              className="relative size-full cursor-grab active:cursor-grabbing touch-none"
              aria-label="Interactive 3D Globe showing Mad Parrot headquarters and extended teams"
            />
            <div className="pointer-events-none absolute bottom-4 left-4 font-mono text-[length:var(--text-label)] uppercase tracking-[0.1em] text-muted-foreground">
              Drag to rotate globe
            </div>
          </div>

          {/* Location Info Card Glass Panel */}
          <div className="flex flex-col justify-between gap-6 border border-border bg-[color-mix(in_srgb,var(--background)_85%,transparent)] p-[1.375rem] backdrop-blur-[14px] lg:col-span-5 lg:p-8">
            <div className="flex flex-col gap-4">
              <div className="flex items-center justify-between border-b border-border pb-4">
                <span className="font-mono text-[length:var(--text-label)] uppercase text-muted-foreground">
                  {activeLoc.role} · {activeLoc.timezone}
                </span>
                {activeLoc.isHq && <span className="font-mono text-[length:var(--text-label)] text-accent">[MAIN STUDIO]</span>}
              </div>

              <h3 className="text-balance text-[length:var(--text-h2)] font-light uppercase">
                {activeLoc.city}, <span className="text-muted-foreground">{activeLoc.country}</span>
              </h3>

              <p className="font-mono text-[length:var(--text-small)] uppercase text-muted-foreground">
                {activeLoc.specialty}
              </p>

              <p className="text-balance text-[length:var(--text-body-lg)] leading-[1.5] text-muted-foreground">
                {activeLoc.description}
              </p>
            </div>

            <div className="pt-4">
              <StarButton text="START A BRIEF WITH US" href="#contact" className="w-full" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
