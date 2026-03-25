const UTM_PARAMS = ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content"] as const;

type UtmKey = (typeof UTM_PARAMS)[number];
export type UtmData = Partial<Record<UtmKey, string>>;

const STORAGE_KEY = "ftec_utm";

export function captureUtms(): void {
  const params = new URLSearchParams(window.location.search);
  const captured: UtmData = {};

  for (const key of UTM_PARAMS) {
    const value = params.get(key);
    if (value) captured[key] = value;
  }

  if (Object.keys(captured).length > 0) {
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(captured));
  }
}

export function getUtms(): UtmData {
  try {
    const stored = sessionStorage.getItem(STORAGE_KEY);
    return stored ? (JSON.parse(stored) as UtmData) : {};
  } catch {
    return {};
  }
}
