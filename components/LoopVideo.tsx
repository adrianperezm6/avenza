"use client";
import { useEffect, useRef } from "react";
import { useLang } from "@/lib/i18n";

/**
 * One download per clip per page view: the homepage shows "agents" twice on desktop,
 * so both players share a single object URL instead of fetching the file twice.
 */
const clipCache = new Map<string, Promise<string>>();
function loadClip(url: string): Promise<string> {
  let p = clipCache.get(url);
  if (!p) {
    p = fetch(url)
      .then((r) => (r.ok ? r.blob() : Promise.reject(new Error(String(r.status)))))
      .then((b) => URL.createObjectURL(b))
      .catch(() => url); // fall back to streaming the file directly
    clipCache.set(url, p);
  }
  return p;
}

/**
 * Below-the-fold looping clip. Nothing (not even the poster) is requested until the player
 * is within ~400px of the viewport; hidden players (display:none) never load. Plays only while visible.
 */
export function LoopVideo({
  name,
  label,
  className = "",
}: {
  name: "chat" | "agents" | "dash";
  label: string;
  className?: string;
}) {
  const ref = useRef<HTMLVideoElement | null>(null);
  const { lang, ready } = useLang();
  const base = lang === "en" ? `${name}-en` : name;
  useEffect(() => {
    const v = ref.current;
    if (!v || !ready) return;
    let cancelled = false;
    let loaded = false;
    let visible = false;
    const load = () => {
      if (loaded) return;
      loaded = true;
      v.poster = `/media/${base}-poster.jpg`;
      const type = v.canPlayType("video/webm") ? "webm" : "mp4";
      void loadClip(`/media/${base}.${type}`).then((src) => {
        if (cancelled) return;
        v.src = src;
        if (visible) v.play().catch(() => {});
      });
    };
    if (!("IntersectionObserver" in window)) {
      visible = true;
      load();
      return () => {
        cancelled = true;
      };
    }
    const near = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        load();
        near.disconnect();
      }
    }, { rootMargin: "400px 0px" });
    const seen = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible) {
        load();
        if (v.src) v.play().catch(() => {});
      } else v.pause();
    }, { threshold: 0.2 });
    near.observe(v);
    seen.observe(v);
    return () => {
      cancelled = true;
      near.disconnect();
      seen.disconnect();
    };
  }, [base, ready]);
  return (
    <video
      key={base}
      ref={ref}
      className={`block h-auto w-full max-w-full ${className}`}
      width={1280}
      height={720}
      muted
      loop
      playsInline
      preload="none"
      aria-label={label}
    />
  );
}
