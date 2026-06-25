/**
 * Shared fetch client. All API modules MUST go through this so the base URL
 * comes from VITE_API_URL (see .env.development / .env.production).
 */
const BASE_URL = import.meta.env.VITE_API_URL ?? "";

export type RequestOptions = RequestInit & { query?: Record<string, string | number | undefined> };

export async function apiFetch<T>(path: string, opts: RequestOptions = {}): Promise<T> {
  const { query, headers, ...rest } = opts;
  const qs = query
    ? "?" +
      Object.entries(query)
        .filter(([, v]) => v !== undefined)
        .map(([k, v]) => `${encodeURIComponent(k)}=${encodeURIComponent(String(v))}`)
        .join("&")
    : "";

  const res = await fetch(`${BASE_URL}${path}${qs}`, {
    ...rest,
    headers: { "Content-Type": "application/json", ...headers },
  });
  if (!res.ok) throw new Error(`API ${res.status} ${res.statusText}`);
  return (await res.json()) as T;
}

export { BASE_URL };
