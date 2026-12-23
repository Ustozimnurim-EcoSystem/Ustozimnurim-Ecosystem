"use client";

import { useEffect, useRef } from "react";
import {
  AdditiveBlending,
  BufferAttribute,
  BufferGeometry,
  PerspectiveCamera,
  Points,
  Scene,
  ShaderMaterial,
  WebGLRenderer,
} from "three";
import { gsap } from "@/lib/gsap/registerPlugins";

const VERTEX = /* glsl */ `
attribute vec4 aSeed;
uniform float uTime;
uniform float uSpread;
uniform float uSize;
uniform vec2 uPointer;
varying float vAlpha;
void main() {
  float life = fract(aSeed.x + uTime * (0.018 + aSeed.y * 0.045));
  float angle = aSeed.z * 6.2831853;
  float radius = (0.12 + aSeed.w * 1.5) * (0.22 + life * (0.9 + uSpread * 1.7));
  vec3 p = vec3(
    cos(angle) * radius * 1.25,
    -0.75 + life * 2.7 * (0.45 + aSeed.y) + sin(angle * 3.0 + uTime * 0.4) * 0.05,
    sin(angle) * radius - aSeed.w * 1.4
  );
  p.xy += uPointer * (0.08 + aSeed.w * 0.26);
  vec4 mv = modelViewMatrix * vec4(p, 1.0);
  gl_Position = projectionMatrix * mv;
  gl_PointSize = uSize * (1.0 + aSeed.y * 3.2) / -mv.z;
  vAlpha = sin(life * 3.14159) * (0.22 + aSeed.y * 0.78) * (1.0 - uSpread * 0.55);
}`;

const FRAGMENT = /* glsl */ `
precision mediump float;
varying float vAlpha;
void main() {
  float d = length(gl_PointCoord - 0.5);
  float a = smoothstep(0.5, 0.0, d) * vAlpha;
  gl_FragColor = vec4(vec3(1.0, 0.86, 0.55) * a, a);
}`;

const SONI = 1100;

/**
 * Kitobdan ko‘tarilayotgan nur zarralari (Three.js). Sahifadagi yagona WebGL sahna:
 * chuqurlikni faqat shu beradi, shuning uchun faqat kompyuterda va dinamik yuklanadi.
 * WebGL ochilmasa, hech narsa chizilmaydi va CSS nuri qoladi. Ko‘rinmay qolsa, to‘xtaydi.
 */
export default function HeroDust({ progress }: { progress: { current: number } }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const parent = canvas?.parentElement;
    if (!canvas || !parent) return;

    // WebGL bormi, avval alohida tekshiriladi: three o‘zi konsolga xato yozmasin.
    const sinov = document.createElement("canvas");
    if (!(sinov.getContext("webgl2") ?? sinov.getContext("webgl"))) return;

    let renderer: WebGLRenderer;
    try {
      renderer = new WebGLRenderer({ canvas, alpha: true, antialias: false, powerPreference: "low-power" });
    } catch {
      return; // WebGL yo‘q: CSS nuri yetarli
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));

    const scene = new Scene();
    const camera = new PerspectiveCamera(42, 1, 0.1, 20);
    camera.position.z = 4.2;

    const seed = new Float32Array(SONI * 4);
    for (let i = 0; i < seed.length; i++) seed[i] = Math.random();
    const geometry = new BufferGeometry();
    geometry.setAttribute("position", new BufferAttribute(new Float32Array(SONI * 3), 3));
    geometry.setAttribute("aSeed", new BufferAttribute(seed, 4));
    const pointer = { x: 0, y: 0 };
    const material = new ShaderMaterial({
      vertexShader: VERTEX,
      fragmentShader: FRAGMENT,
      transparent: true,
      depthWrite: false,
      blending: AdditiveBlending,
      uniforms: {
        uTime: { value: 0 },
        uSpread: { value: 0 },
        uSize: { value: 26 },
        uPointer: { value: pointer },
      },
    });
    const points = new Points(geometry, material);
    points.frustumCulled = false;
    scene.add(points);

    const xTo = gsap.quickTo(pointer, "x", { duration: 1.2, ease: "power3" });
    const yTo = gsap.quickTo(pointer, "y", { duration: 1.2, ease: "power3" });
    const onMove = (e: PointerEvent) => {
      xTo(e.clientX / window.innerWidth - 0.5);
      yTo(0.5 - e.clientY / window.innerHeight);
    };

    const olcha = () => {
      const w = parent.clientWidth;
      const h = parent.clientHeight;
      if (!w || !h) return;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      // Zarralar manbai: o‘ng tomondagi Nurlee kitobi atrofida.
      points.position.x = camera.aspect * 0.78;
      material.uniforms.uSize.value = 26 * renderer.getPixelRatio();
    };
    olcha();
    const ro = new ResizeObserver(olcha);
    ro.observe(parent);

    const chiz = (vaqt: number) => {
      material.uniforms.uTime.value = vaqt;
      material.uniforms.uSpread.value = progress.current;
      renderer.render(scene, camera);
    };
    let yoqilgan = false;
    const yoq = (holat: boolean) => {
      if (holat === yoqilgan) return;
      yoqilgan = holat;
      if (holat) gsap.ticker.add(chiz);
      else gsap.ticker.remove(chiz);
    };
    let korinadi = false;
    const io = new IntersectionObserver(([e]) => {
      korinadi = e.isIntersecting;
      yoq(korinadi && !document.hidden);
    });
    io.observe(parent);
    const onVis = () => yoq(korinadi && !document.hidden);
    document.addEventListener("visibilitychange", onVis);
    window.addEventListener("pointermove", onMove, { passive: true });
    const paydo = gsap.fromTo(canvas, { opacity: 0 }, { opacity: 1, duration: 1.6, ease: "power2.out" });

    return () => {
      yoq(false);
      paydo.kill();
      xTo.tween.kill();
      yTo.tween.kill();
      io.disconnect();
      ro.disconnect();
      document.removeEventListener("visibilitychange", onVis);
      window.removeEventListener("pointermove", onMove);
      geometry.dispose();
      material.dispose();
      renderer.dispose();
    };
  }, [progress]);

  return <canvas ref={ref} aria-hidden="true" className="pointer-events-none absolute inset-0 size-full opacity-0" />;
}
