/**
 * Lấy ảnh thật của giống thú cưng từ Wikipedia REST API (miễn phí, không cần key, có CORS).
 * Ảnh nằm trên Wikimedia Commons với giấy phép tự do (CC / public domain).
 * Kết quả được nhớ trong bộ nhớ và localStorage để không gọi lại.
 */
const CACHE_KEY = 'pawhome.photos.v1';
const ENDPOINT = 'https://en.wikipedia.org/api/rest_v1/page/summary/';

interface WikiSummary {
  thumbnail?: { source?: string };
}

function readCache(): Record<string, string> {
  try {
    const raw = localStorage.getItem(CACHE_KEY);
    const parsed: unknown = raw ? JSON.parse(raw) : {};
    return parsed && typeof parsed === 'object' ? (parsed as Record<string, string>) : {};
  } catch {
    return {};
  }
}

const memory = readCache();
const inflight = new Map<string, Promise<string | null>>();

function persist(): void {
  try {
    localStorage.setItem(CACHE_KEY, JSON.stringify(memory));
  } catch {
    /* localStorage đầy hoặc bị chặn: bỏ qua, vẫn dùng cache trong bộ nhớ */
  }
}

/** Trả ảnh đã có trong cache (đồng bộ) để tránh nháy khi quay lại trang */
export function getCachedPhoto(title: string): string | null {
  return memory[title] ?? null;
}

export function fetchPhoto(title: string): Promise<string | null> {
  const cached = getCachedPhoto(title);
  if (cached) return Promise.resolve(cached);
  const pending = inflight.get(title);
  if (pending) return pending;

  const request = fetch(ENDPOINT + encodeURIComponent(title), { headers: { Accept: 'application/json' } })
    .then((res) => (res.ok ? (res.json() as Promise<WikiSummary>) : null))
    .then((data) => {
      const src = data?.thumbnail?.source ?? null;
      if (src) {
        memory[title] = src;
        persist();
      }
      return src;
    })
    .catch(() => null)
    .finally(() => inflight.delete(title));

  inflight.set(title, request);
  return request;
}
