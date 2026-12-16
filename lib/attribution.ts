/**
 * Ad attribution capture for landing pages (Meta ads): utm_* + fbclid.
 *  - session: sessionStorage, last-touch within the tab/session
 *  - first touch: localStorage, written once
 * Browser-only helpers; safe to import from client components.
 */
export const ATTR_KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "fbclid"] as const;
export const UTM_ONLY_KEYS = ATTR_KEYS.filter((k) => k !== "fbclid");
export type AttrKey = (typeof ATTR_KEYS)[number];
export type Attribution = Partial<Record<AttrKey, string>>;

const SESSION_KEY = "avenza-attr-session";
const FIRST_KEY = "avenza-attr-first";

function pick(params: URLSearchParams): Attribution {
  const out: Attribution = {};
  for (const k of ATTR_KEYS) {
    const v = params.get(k);
    if (v) out[k] = v.slice(0, 200);
  }
  return out;
}

function read(store: Storage | undefined, key: string): Record<string, string> {
  try {
    return JSON.parse(store?.getItem(key) || "{}") as Record<string, string>;
  } catch {
    return {};
  }
}

export type CapturedAttribution = {
  session: Attribution;
  first: Attribution & { first_touch_landing_page?: string; first_touch_at?: string };
};

/** Call on landing: stores any params present in the URL and returns the persisted values. */
export function captureAttribution(): CapturedAttribution {
  if (typeof window === "undefined") return { session: {}, first: {} };
  const fromUrl = pick(new URLSearchParams(window.location.search));
  const hasNew = Object.keys(fromUrl).length > 0;
  let session: Attribution = {};
  let first: CapturedAttribution["first"] = {};
  try {
    session = { ...read(window.sessionStorage, SESSION_KEY), ...fromUrl };
    if (hasNew) window.sessionStorage.setItem(SESSION_KEY, JSON.stringify(session));
  } catch {
    session = fromUrl;
  }
  try {
    first = read(window.localStorage, FIRST_KEY);
    if (Object.keys(first).length === 0 && hasNew) {
      first = { ...fromUrl, first_touch_landing_page: window.location.pathname, first_touch_at: new Date().toISOString() };
      window.localStorage.setItem(FIRST_KEY, JSON.stringify(first));
    }
  } catch {
    /* storage blocked: session values still work */
  }
  return { session, first };
}

/** Flat event properties: current session values + first_touch_* copies. */
export function attributionEventProps(): Record<string, string> {
  const { session, first } = captureAttribution();
  const props: Record<string, string> = { ...session } as Record<string, string>;
  for (const k of ATTR_KEYS) {
    const v = first[k];
    if (v) props[`first_touch_${k}`] = v;
  }
  if (first.first_touch_landing_page) props.first_touch_landing_page = first.first_touch_landing_page;
  if (first.first_touch_at) props.first_touch_at = first.first_touch_at;
  return props;
}

/** Append the session UTMs (not fbclid) to a URL. Existing params on the URL win. */
export function withUtms(base: string): string {
  const url = new URL(base);
  const { session } = captureAttribution();
  for (const k of UTM_ONLY_KEYS) {
    const v = session[k];
    if (v && !url.searchParams.has(k)) url.searchParams.set(k, v);
  }
  return url.toString();
}
