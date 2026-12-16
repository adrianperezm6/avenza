"use client";
import { useEffect, useRef, useState } from "react";

/**
 * Contacto walk. Flip this one line back to "avenza-walk-v3"
 * to restore the previous frames. Those files stay in the repo.
 */
const WALK = "avenza-nyc-walk" as "avenza-nyc-walk" | "avenza-walk-v3";
const V = WALK === "avenza-nyc-walk" ? "avenza-nyc-walk-v2" : WALK;
const FRAME =
  WALK === "avenza-nyc-walk"
    ? { dw: 2880, dh: 1626, mw: 1000, mh: 1600 }
    : { dw: 1920, dh: 1084, mw: 860, mh: 860 };
const SEG = 121;
const LABEL = "Recorrido visual con la marca Avenza";
const ROOT = WALK === "avenza-nyc-walk" ? "/office/frames/avenza-nyc-walk" : "/office/frames";

export function OfficeScroll() {
  const trackRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const hintRef = useRef<HTMLDivElement>(null);

  const [isReduced, setIsReduced] = useState(false);
  const imgsRef = useRef<(HTMLImageElement | null)[]>(new Array(SEG).fill(null));
  const okRef = useRef(new Uint8Array(SEG));
  const drawnRef = useRef(-1);
  const dirtyRef = useRef(true);
  const lwRef = useRef(0);
  const lhRef = useRef(0);

  useEffect(() => {
    if (typeof window === "undefined") return;
    setIsReduced(matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  useEffect(() => {
    if (isReduced || !canvasRef.current || !trackRef.current) return;

    const mob = matchMedia("(max-width:700px)").matches;
    const set = mob ? "mobile" : "desktop";
    const src = (i: number) => `${ROOT}/${set}/${String(i + 1).padStart(3, "0")}.avif?v=${V}`;

    const imgs = imgsRef.current;
    const ok = okRef.current;

    const order: number[] = [];
    const seen = new Uint8Array(SEG);
    for (const step of [8, 4, 2, 1]) {
      for (let i = 0; i < SEG; i += step) {
        if (!seen[i]) {
          seen[i] = 1;
          order.push(i);
        }
      }
    }
    if (!seen[SEG - 1]) order.splice(1, 0, SEG - 1);

    let q = 0;
    let active = 0;
    let cancelled = false;
    function pump() {
      while (active < 8 && q < order.length) {
        const i = order[q++];
        active++;
        const im = new window.Image();
        im.decoding = "async";
        im.onload = () => {
          if (cancelled) return;
          ok[i] = 1;
          active--;
          dirtyRef.current = true;
          pump();
        };
        im.onerror = () => {
          if (cancelled) return;
          active--;
          pump();
        };
        im.src = src(i);
        imgs[i] = im;
      }
    }
    pump();

    function near(i: number): number {
      if (ok[i]) return i;
      for (let d = 1; d < SEG; d++) {
        if (i - d >= 0 && ok[i - d]) return i - d;
        if (i + d < SEG && ok[i + d]) return i + d;
      }
      return -1;
    }

    const cl = (v: number, a: number, b: number) => (v < a ? a : v > b ? b : v);
    let raf = 0;

    function tick() {
      if (cancelled) return;
      const stage = stageRef.current;
      const canvas = canvasRef.current;
      const track = trackRef.current;
      const bar = barRef.current;
      const hint = hintRef.current;
      if (!stage || !canvas || !track || !bar || !hint) return;

      const vh = stage.clientHeight;
      const span = Math.max(1, track.offsetHeight - vh);
      const p = cl(-track.getBoundingClientRect().top / span, 0, 1);
      bar.style.width = p * 100 + "%";
      hint.style.opacity = p > 0.06 ? "0" : "1";

      const dpr = Math.min(devicePixelRatio || 1, 3);
      const ref = imgs.find((im) => im && im.naturalWidth) ?? null;
      let W = Math.round(stage.clientWidth * dpr);
      let H = Math.round(stage.clientHeight * dpr);
      if (ref) {
        const k = Math.min(1, Math.max(ref.naturalWidth / W, ref.naturalHeight / H));
        W = Math.round(W * k);
        H = Math.round(H * k);
      }
      if (W !== lwRef.current || H !== lhRef.current) {
        canvas.width = W;
        canvas.height = H;
        lwRef.current = W;
        lhRef.current = H;
        dirtyRef.current = true;
      }

      const idx = near(Math.round(p * (SEG - 1)));
      if (idx >= 0 && (idx !== drawnRef.current || dirtyRef.current)) {
        const im = imgs[idx];
        const ctx = canvas.getContext("2d");
        if (im && ctx && im.naturalWidth) {
          const s = Math.max(W / im.naturalWidth, H / im.naturalHeight);
          const dw = im.naturalWidth * s;
          const dh = im.naturalHeight * s;
          ctx.imageSmoothingQuality = "high";
          ctx.drawImage(im, (W - dw) / 2, (H - dh) / 2, dw, dh);
          drawnRef.current = idx;
          dirtyRef.current = false;
        }
      }

      raf = requestAnimationFrame(tick);
    }
    raf = requestAnimationFrame(tick);
    return () => {
      cancelled = true;
      cancelAnimationFrame(raf);
    };
  }, [isReduced]);

  if (isReduced) {
    return (
      <>
      {WALK === "avenza-nyc-walk" && (
        <style>{`.walk-still{aspect-ratio:${FRAME.dw}/${FRAME.dh}}@media(max-width:700px){.walk-still{aspect-ratio:${FRAME.mw}/${FRAME.mh}}}`}</style>
      )}
      <picture>
        <source media="(max-width: 700px)" srcSet={`${ROOT}/mobile/poster.webp?v=${V}`} type="image/webp" />
        <source media="(max-width: 700px)" srcSet={`${ROOT}/mobile/poster.jpg?v=${V}`} />
        <source srcSet={`${ROOT}/desktop/poster.webp?v=${V}`} type="image/webp" />
        <img
          src={`${ROOT}/desktop/poster.jpg?v=${V}`}
          alt={LABEL}
          width={FRAME.dw}
          height={FRAME.dh}
          className={WALK === "avenza-nyc-walk" ? "walk-still h-auto w-full" : "h-auto w-full"}
        />
      </picture>
      </>
    );
  }

  return (
    <div
      ref={trackRef}
      aria-label={LABEL}
      className="relative w-full"
      style={{ height: "calc(100svh - var(--header-h) + 100vh)" }}
    >
      <div
        ref={stageRef}
        className="sticky top-[var(--header-h)] flex w-full items-center justify-center overflow-hidden"
        style={{ height: "calc(100svh - var(--header-h))" }}
      >
        <canvas
          ref={canvasRef}
          role="img"
          aria-label={LABEL}
          className="block h-full w-full"
        />
        <div
          ref={hintRef}
          className="pointer-events-none absolute bottom-5 left-0 right-0 text-center"
        >
          <span className="inline-block rounded-full bg-white/95 px-3 py-1 text-[13px] text-[#1F1E1C]">Desplázate para explorar</span>
        </div>
        <div ref={barRef} className="absolute bottom-0 left-0 h-[2px] bg-[#1F1E1C]" style={{ width: 0 }} />
      </div>
    </div>
  );
}
