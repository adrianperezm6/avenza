/** Public browser key already shipped in the avenza.io client bundle. */
export const AMPLITUDE_API_KEY_FALLBACK = "9e33dd698590956868819698c5fd9e23";

export const AMPLITUDE_API_KEY =
  process.env.NEXT_PUBLIC_AMPLITUDE_API_KEY || AMPLITUDE_API_KEY_FALLBACK;

export const UTM_KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"] as const;

export type UtmProps = Partial<Record<(typeof UTM_KEYS)[number], string>>;

const UTM_STORE = "avenza-utm";

/** Keep the landing UTMs for the rest of the tab, even after client navigations. */
export function rememberUtms(): UtmProps {
  if (typeof window === "undefined") return {};
  const fromUrl: UtmProps = {};
  const params = new URLSearchParams(window.location.search);
  for (const key of UTM_KEYS) {
    const value = params.get(key);
    if (value) fromUrl[key] = value;
  }
  try {
    const stored = JSON.parse(sessionStorage.getItem(UTM_STORE) || "{}") as UtmProps;
    const merged = { ...stored, ...fromUrl };
    if (Object.keys(fromUrl).length > 0) sessionStorage.setItem(UTM_STORE, JSON.stringify(merged));
    return merged;
  } catch {
    return fromUrl;
  }
}
