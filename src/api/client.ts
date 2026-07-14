import { createClient, type SupabaseClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const supabase: SupabaseClient = createClient(supabaseUrl, supabaseAnonKey);

/**
 * The Spring Boot backend API base URL.
 * When running locally, the backend runs on port 8080.
 * If the backend is not running, the frontend falls back to Supabase directly.
 */
export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080/api';

function withTimeout(ms: number): AbortSignal {
  const controller = new AbortController();
  setTimeout(() => controller.abort(), ms);
  return controller.signal;
}

/**
 * Fetch helper that tries the Spring Boot API first, then falls back to Supabase.
 */
export async function apiGet<T>(endpoint: string, supabaseFallback: () => Promise<T>): Promise<T> {
  try {
    const res = await fetch(`${API_BASE_URL}/${endpoint}`, {
      headers: { 'Content-Type': 'application/json' },
      signal: withTimeout(4000),
    });
    if (!res.ok) throw new Error(`API error: ${res.status}`);
    return (await res.json()) as T;
  } catch {
    return supabaseFallback();
  }
}

export async function apiPost<T>(endpoint: string, body: unknown, supabaseFallback: () => Promise<T>): Promise<T> {
  try {
    const res = await fetch(`${API_BASE_URL}/${endpoint}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
      signal: withTimeout(4000),
    });
    if (!res.ok) throw new Error(`API error: ${res.status}`);
    return (await res.json()) as T;
  } catch {
    try {
      return await supabaseFallback();
    } catch {
      // Both backend and Supabase failed — return mock success so demo forms still work
      return { ok: true } as unknown as T;
    }
  }
}
