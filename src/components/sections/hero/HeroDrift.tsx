"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { MeshoptDecoder } from "three/examples/jsm/libs/meshopt_decoder.module.js";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { FACET_SHAPES, type FacetShapeDef } from "@/components/kit/facetShapes";
import { introSignal } from "@/components/kit/introSignal";
import Media from "@/components/kit/Media";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type Cta = { text: string; href?: string };

type HeroDriftProps = {
  title?: string;
  subtitle?: string;
  description?: string;
  primaryButton?: Cta;
  introDelay?: number;
  shapeDef?: FacetShapeDef;
  finish?: "glass" | "metal";
  className?: string;
};

type Cubie = {
  g: THREE.Object3D;
  cell: THREE.Vector3;
  q: THREE.Quaternion;
  jitter: THREE.Vector3;
  tumble: THREE.Quaternion;
  axis: THREE.Vector3;
  order: number;
  e: number;
  v: number;
  k: number;
  delay: number;
};

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const glbCache = new Map<string, Promise<ArrayBuffer>>();
const fetchGlb = (url: string) => {
  let job = glbCache.get(url);
  if (!job) {
    job = fetch(url).then((r) => {
      if (!r.ok) throw new Error(`${r.status} ${url}`);
      return r.arrayBuffer();
    });
    job.catch(() => glbCache.delete(url));
    glbCache.set(url, job);
  }
  return job;
};

export default function HeroDrift({
  title = "MADE TO BE SEEN",
  subtitle = "360° CREATIVE DIRECTION & PRODUCTION",
  description = "Mad Parrot is a high-impact creative agency, devoted to the craft of visual storytelling. From brand films and film PR to short-form contents, we create visuals that feel considered, composed, and authentic — cinema-grade production, shaped with precision and delivered with intent.",
  primaryButton = { text: "START A BRIEF", href: "#contact" },
  introDelay = 0.2,
  shapeDef,
  finish = "glass",
  className = "",
}: HeroDriftProps) {
  const reduce = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const def = shapeDef ?? FACET_SHAPES.cube;
  const [shown, setShown] = useState(() => typeof window === "undefined" || !introSignal.isClaimed() || introSignal.isRevealed());

  useEffect(() => introSignal.onReveal(() => setShown(true)), []);

  useEffect(() => {
    const section = sectionRef.current;
    const canvas = canvasRef.current;
    const stage = stageRef.current;
    if (!section || !canvas || !stage) return;

    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const touch = matchMedia("(hover: none)").matches;
    const isGlass = finish !== "metal";
    const born = performance.now();
    const span = Math.max(0.7, introDelay - 0.1);
    const introAt = () => (performance.now() - born) / 1000;
    const gather = (order: number) => {
      const x = Math.min(1, Math.max(0, (introAt() - 0.1 - order * span * 0.3) / (span * 0.7)));
      return Math.pow(1 - x, 4);
    };

    const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
    const dpr = Math.min(devicePixelRatio, 1.5);
    renderer.setPixelRatio(dpr);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = isGlass ? 1 : 0.92;
    const scene = new THREE.Scene();
    const pmrem = new THREE.PMREMGenerator(renderer);
    const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 100);

    const room = isGlass ? null : new RoomEnvironment();
    let envTarget: THREE.WebGLRenderTarget | null = room ? pmrem.fromScene(room, 0.04) : null;
    if (envTarget) scene.environment = envTarget.texture;

    const studio = new THREE.Scene();
    studio.background = new THREE.Color(0x020202);
    const formers: THREE.Mesh<THREE.PlaneGeometry, THREE.MeshBasicMaterial>[] = [];
    const former = (w: number, h: number, at: [number, number, number], strength: number) => {
      const mesh = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ side: THREE.DoubleSide, toneMapped: false }));
      mesh.position.set(...at);
      mesh.lookAt(0, 0, 0);
      mesh.userData.strength = strength;
      mesh.material.color.setScalar(strength);
      studio.add(mesh);
      formers.push(mesh);
      return mesh;
    };
    former(7, 7, [0, 7, 0.5], 0.9);
    former(1.1, 9, [-6, 1, 2.5], 6);
    former(0.7, 7, [6, 0.5, 1.5], 3.5);
    former(12, 1, [0, 2.5, -6], 2.2);
    former(4, 2, [2.5, 3, 6], 0.7);
    former(12, 4, [0, -6, 1.5], 2.4);

    const hemi = new THREE.HemisphereLight(0x1a0101, 0xff8a2c, isGlass ? 0.5 : 1.1);
    const key = new THREE.DirectionalLight(0xffffff, isGlass ? 1.2 : 1.6);
    key.position.set(-4, 6, 5);
    const under = new THREE.PointLight(0xff8a2c, isGlass ? 20 : 45, 14, 1.6);
    under.position.set(0, -4.5, 2.5);
    scene.add(hemi, key, under);

    const glassMat = new THREE.MeshPhysicalMaterial(
      isGlass
        ? {
            color: 0xffffff,
            metalness: 0,
            roughness: 0.16,
            transmission: 1,
            thickness: 1.5,
            ior: 1.45,
            dispersion: 1.2,
            attenuationColor: 0xff8a2c,
            attenuationDistance: 2.4,
            specularIntensity: 1,
            clearcoat: 1,
            clearcoatRoughness: 0.04,
            envMapIntensity: 1.5,
          }
        : {
            color: 0xa8100a,
            roughness: 0.32,
            metalness: 1,
            clearcoat: 0.5,
            clearcoatRoughness: 0.12,
            envMapIntensity: 1.1,
          },
    );
    const coreMat = new THREE.MeshPhysicalMaterial({ color: 0xff8a2c, emissive: 0xff8a2c, emissiveIntensity: 0.55, roughness: 0.3, metalness: 0.2, clearcoat: 1 });

    const rebuildStudio = () => {
      if (!isGlass) return;
      const next = pmrem.fromScene(studio, 0.03);
      envTarget?.dispose();
      envTarget = next;
      scene.environment = next.texture;
    };
    rebuildStudio();

    let seed = 7;
    const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    const cube = new THREE.Group();
    const units = new THREE.Group();
    cube.add(units);
    scene.add(cube);
    const cubies: Cubie[] = [];
    let pitch = 1;
    let appear = 0;
    let ready = false;
    let disposed = false;

    if (def.model) {
      const loader = new GLTFLoader().setMeshoptDecoder(MeshoptDecoder);
      fetchGlb(def.model)
        .then((buf) => loader.parseAsync(buf.slice(0), ""))
        .then((gltf) => {
          if (disposed) return;
          const centres = new Map<string, THREE.Vector3>();
          for (const part of [...gltf.scene.children]) {
            const m = part.name.match(/^part-x(\d)y(\d)z(\d)$/);
            if (!m) continue;
            const centre = new THREE.Box3().setFromObject(part).getCenter(new THREE.Vector3());
            for (const child of part.children) child.position.sub(centre);
            part.position.copy(centre);
            centres.set(m.slice(1).join(""), centre);
            part.traverse((o) => {
              const mesh = o as THREE.Mesh;
              if (!mesh.isMesh) return;
              mesh.material = glassMat;
            });
            units.add(part);
            const cell = new THREE.Vector3(+m[1] - 1, +m[2] - 1, +m[3] - 1);
            cubies.push({
              g: part,
              cell,
              q: new THREE.Quaternion(),
              jitter: new THREE.Vector3((rnd() - 0.5) * 0.35, (rnd() - 0.5) * 1.2, (rnd() - 0.5) * 1.2),
              tumble: new THREE.Quaternion().setFromEuler(new THREE.Euler((rnd() - 0.5) * 1.5, (rnd() - 0.5) * 1.6, (rnd() - 0.5) * 0.8)),
              axis: new THREE.Vector3(rnd() - 0.5, rnd() - 0.5, rnd() - 0.5).normalize(),
              order: (cell.length() / Math.sqrt(3)) * 0.75 + rnd() * 0.25,
              e: 0,
              v: 0,
              k: 150 + rnd() * 110,
              delay: 0,
            });
          }
          const a = centres.get("211");
          const b = centres.get("111");
          if (a && b) pitch = a.x - b.x;
          units.scale.setScalar(1 / pitch);
          ready = cubies.length > 0;
          kick();
        })
        .catch(() => undefined);
    }

    const ndc = new THREE.Vector2(0, 0);
    const tilt = new THREE.Vector2(0, 0);
    const ray = new THREE.Raycaster();
    const hit = new THREE.Sphere(new THREE.Vector3(), 2.3);
    let open = false;
    let pointerIn = false;

    const aim = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      ndc.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
    };
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      pointerIn = true;
      aim(e);
    };
    const onLeave = () => {
      pointerIn = false;
    };
    section.addEventListener("pointermove", onMove);
    section.addEventListener("pointerleave", onLeave);

    const hovering = () => {
      if (!pointerIn) return false;
      ray.setFromCamera(ndc, camera);
      hit.center.copy(cube.position);
      hit.radius = 2.5 * fit;
      return ray.ray.intersectsSphere(hit);
    };

    let fit = 1;
    const restX = 0;
    const restY = 0;
    const resize = () => {
      const w = section.clientWidth;
      const h = section.clientHeight;
      if (!w || !h) return;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.fov = w < 880 ? 40 : 30;
      camera.position.set(0, 0, 13.5);
      camera.lookAt(0, 0, 0);
      camera.updateProjectionMatrix();
      const unit = (2 * 13.5 * Math.tan((camera.fov * Math.PI) / 360)) / h;
      fit = (Math.min(w * 0.45, h * 0.4) * unit) / 4.2;
      kick();
    };
    const sizeWatch = new ResizeObserver(resize);
    sizeWatch.observe(section);
    sizeWatch.observe(stage);

    let yaw = -0.62;
    let last = performance.now();
    let raf = 0;
    let onScreen = true;

    const frame = (now: number) => {
      raf = 0;
      const dt = Math.min((now - last) / 1000, 1 / 30);
      last = now;
      const want = hovering();
      if (want !== open) {
        open = want;
        for (const c of cubies) c.delay = (open ? c.cell.length() : 2 - c.cell.length()) * 0.035;
      }

      for (const c of cubies) {
        if (c.delay > 0) c.delay -= dt;
        else {
          const k = reduced ? 60 : c.k;
          const d = reduced ? 2 * Math.sqrt(60) : 2 * Math.sqrt(c.k) * 0.55;
          c.v += (k * ((open ? 1 : 0) - c.e) - d * c.v) * dt;
          c.e += c.v * dt;
        }
        const s = gather(c.order);
        const e = c.e + s * 3.2;
        c.g.position.copy(c.cell).multiplyScalar(1 + e).multiplyScalar(pitch);
      }

      if (!reduced) yaw += dt * (open ? 0.05 : 0.16);
      const px = pointerIn && !touch ? ndc.x : 0;
      const py = pointerIn && !touch ? ndc.y : 0;
      tilt.x += (py * 0.28 - tilt.x) * Math.min(1, dt * 4);
      tilt.y += (px * 0.45 - tilt.y) * Math.min(1, dt * 4);
      cube.rotation.set(0.52 - tilt.x, yaw + tilt.y, 0.06);
      if (ready) appear += (1 - appear) * Math.min(1, dt * 2.6);
      cube.scale.setScalar(fit * (0.7 + 0.3 * appear));
      cube.position.set(restX, restY, 0);
      units.visible = ready;

      renderer.render(scene, camera);
      if (onScreen && !document.hidden) raf = requestAnimationFrame(frame);
    };

    function kick() {
      if (raf || disposed || !onScreen || document.hidden) return;
      last = performance.now();
      raf = requestAnimationFrame(frame);
    }

    const viewWatch = new IntersectionObserver(([entry]) => {
      onScreen = entry.isIntersecting;
      if (onScreen) kick();
      else if (raf) {
        cancelAnimationFrame(raf);
        raf = 0;
      }
    });
    viewWatch.observe(stage);
    resize();

    return () => {
      disposed = true;
      if (raf) cancelAnimationFrame(raf);
      section.removeEventListener("pointermove", onMove);
      section.removeEventListener("pointerleave", onLeave);
      sizeWatch.disconnect();
      viewWatch.disconnect();
      glassMat.dispose();
      coreMat.dispose();
      for (const f of formers) {
        f.geometry.dispose();
        f.material.dispose();
      }
      envTarget?.dispose();
      pmrem.dispose();
      renderer.dispose();
    };
  }, [def, finish, introDelay]);

  const fade = (i: number) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 16 },
          animate: shown ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 },
          transition: { duration: 0.8, delay: introDelay + i * 0.1, ease: EASE },
        };

  return (
    <section
      ref={sectionRef}
      id="home"
      aria-label={title}
      className={cn("relative isolate flex flex-col overflow-x-clip pt-24 lg:pt-32 pb-[var(--section-space)] text-foreground", className)}
    >
      <canvas ref={canvasRef} aria-hidden="true" className="pointer-events-none absolute inset-0 z-[2] block size-full opacity-60" />

      <div className="relative z-[5] mx-auto flex w-[var(--container)] flex-col gap-12">
        <div className="grid grid-cols-1 items-center gap-y-8 lg:grid-cols-12 lg:gap-x-[var(--gap)]">
          <div className="flex flex-col gap-6 lg:col-span-7">
            <motion.div {...fade(0)} className="flex items-center gap-2.5 w-fit rounded-full border border-[color-mix(in_srgb,var(--foreground)_18%,transparent)] bg-card px-4 py-1.5 text-[length:var(--text-label)] font-medium text-foreground shadow-xs">
              <span className="size-1.5 rounded-full bg-accent" />
              <span>[ 01 / CREATIVE STUDIO ]</span>
              <span className="text-muted-foreground">•</span>
              <span className="text-muted-foreground uppercase">{subtitle}</span>
            </motion.div>

            <motion.h1 {...fade(1)} className="text-balance text-[length:var(--text-display)] font-normal leading-[0.96] tracking-[-0.035em] uppercase text-foreground">
              {title}
            </motion.h1>

            {description && (
              <motion.p {...fade(2)} className="max-w-[38rem] text-balance text-[length:var(--text-body-lg)] leading-relaxed text-muted-foreground">
                {description}
              </motion.p>
            )}

            {primaryButton && (
              <motion.div {...fade(3)} className="mt-2 flex flex-wrap items-center gap-4">
                <a href={primaryButton.href ?? "#contact"} className="btn-arrow pointer-events-auto">
                  <span>{primaryButton.text}</span>
                  <div aria-hidden="true" className="btn-arrow-dot">
                    <svg viewBox="0 0 14 14" className="size-3.5">
                      <path d="M1 13L13 1M13 1H3M13 1V11" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
                </a>
              </motion.div>
            )}
          </div>

          <div ref={stageRef} className="relative hidden min-h-[20rem] lg:col-span-5 lg:block lg:min-h-[24rem]" />
        </div>

        {/* Showcase Reel Frame */}
        <motion.div
          {...(reduce
            ? {}
            : {
                initial: { opacity: 0, y: 24 },
                animate: { opacity: 1, y: 0 },
                transition: { duration: 0.9, delay: introDelay + 0.35, ease: EASE },
              })}
          className="w-full"
        >
          <div className="kit-card relative aspect-[16/9] md:aspect-[21/9] max-h-[58vh] w-full overflow-hidden rounded-[var(--radius-card)] p-1.5 shadow-sm">
            <div className="relative h-full w-full overflow-hidden rounded-[calc(var(--radius-card)-2px)] bg-neutral-900">
              <Media
                src="https://videos.pexels.com/video-files/6561920/6561920-hd_1280_720_25fps.mp4"
                alt="Mad Parrot Studio Reel"
                className="h-full w-full object-cover object-center"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
              <div className="pointer-events-none absolute bottom-4 left-5 right-5 flex items-center justify-between text-[length:var(--text-label)] font-medium uppercase tracking-wider text-white/90">
                <div className="flex items-center gap-2">
                  <span className="size-2 rounded-full bg-amber-400 animate-pulse" />
                  <span>MAD PARROT SHOWREEL</span>
                </div>
                <span>2026 EDITION — 4K</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
