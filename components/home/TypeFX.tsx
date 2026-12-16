"use client";
import { useEffect, useRef, useState } from "react";

/** Hero H1. Static on purpose: it must paint with the HTML on mobile (no per-word fade or delay). */
export function HeroTitle({ text, className }: { text: string; className?: string }) {
  return <h1 data-hero-title className={className}>{text}</h1>;
}

function clamp01(n: number) {
  return Math.min(1, Math.max(0, n));
}

const INK_ON = "#1F1E1C";
/** Inactive H2 ink: cool mid grey, >=3:1 on white. */
const INK_OFF = "#8A8D92";

/**
 * Closewell scroll-ink for large serif H2s.
 * First paint and no-js are fully inked (useState(wordCount)).
 * Reduced motion: stay inked, no listeners.
 * Words never go opacity 0. No invented italics.
 * Words render once as plain spans, so the accessible name and textContent are the sentence once.
 * If the reader stops scrolling for ~500ms, any heading whose top is in the viewport finishes inking.
 */
export function InkHeading({
  text,
  className,
}: {
  text: string;
  className?: string;
}) {
  const words = text.split(" ");
  const wordCount = words.length;
  const ref = useRef<HTMLHeadingElement>(null);
  const [active, setActive] = useState(wordCount);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mq.matches) {
      setActive(wordCount);
      return;
    }
    const el = ref.current;
    if (!el) return;
    let raf = 0;
    let idle: ReturnType<typeof setTimeout> | undefined;
    // Heading top at which idle-complete inked it. Scroll anchoring and stray scroll/resize events
    // that do not really move the heading keep it inked; a real scroll resumes the scroll formula.
    let doneAt: number | null = null;
    const update = () => {
      const vh = window.innerHeight;
      const top = el.getBoundingClientRect().top;
      if (doneAt !== null) {
        if (Math.abs(top - doneAt) < 8) return;
        doneAt = null;
      }
      const progress = clamp01((0.9 * vh - top) / (0.9 * vh - 0.6 * vh));
      setActive(Math.round(progress * wordCount));
    };
    const finishIfVisible = () => {
      const top = el.getBoundingClientRect().top;
      if (top >= 0 && top < window.innerHeight) {
        doneAt = top;
        setActive(wordCount);
      }
    };
    const armIdle = () => {
      clearTimeout(idle);
      idle = setTimeout(finishIfVisible, 500);
    };
    const onScrollOrResize = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(update);
      armIdle();
    };
    update();
    armIdle();
    window.addEventListener("scroll", onScrollOrResize, { passive: true });
    window.addEventListener("resize", onScrollOrResize);
    const detach = () => {
      cancelAnimationFrame(raf);
      clearTimeout(idle);
      window.removeEventListener("scroll", onScrollOrResize);
      window.removeEventListener("resize", onScrollOrResize);
    };
    const onMotion = () => {
      if (mq.matches) {
        setActive(wordCount);
        detach();
      }
    };
    mq.addEventListener("change", onMotion);
    return () => {
      detach();
      mq.removeEventListener("change", onMotion);
    };
  }, [wordCount]);

  return (
    <h2 ref={ref} data-ink-heading className={`ink-heading ${className ?? ""}`}>
      {words.map((word, i) => (
        <span
          key={`${i}-${word}`}
          className="ink-word transition-colors duration-500"
          style={{ color: i < active ? INK_ON : INK_OFF }}
        >
          {word}
          {i < words.length - 1 ? " " : null}
        </span>
      ))}
    </h2>
  );
}
