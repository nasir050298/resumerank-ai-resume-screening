export const API_BASE = import.meta.env.VITE_API_URL || '';

export async function api<T>(path: string, options: RequestInit = {}): Promise<T> {
  const token = localStorage.getItem('rr_token');
  const headers: HeadersInit = {
    ...(options.body instanceof FormData ? {} : { 'Content-Type': 'application/json' }),
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...options.headers
  };
  const res = await fetch(`${API_BASE}/api${path}`, { ...options, headers });
  if (!res.ok) throw new Error((await res.text()) || 'Request failed');
  return res.json();
}
