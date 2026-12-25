"use client";
import { useEffect } from "react";
import { useRouter } from "next/navigation";

/** Loads new messages every 30 seconds while the tab is visible. */
export function AutoRefresh() {
  const router = useRouter();
  useEffect(() => {
    const id = setInterval(() => { if (document.visibilityState === "visible") router.refresh(); }, 30_000);
    return () => clearInterval(id);
  }, [router]);
  return null;
}
