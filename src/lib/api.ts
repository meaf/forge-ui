/**
 * forge-gateway API client.
 *
 * All HTTP calls to the backend go through this module — never use fetch()
 * directly in components. JWT is stored in module-level memory only (no
 * localStorage, no cookies) so it is cleared on page reload.
 */

const BASE_URL = import.meta.env.PUBLIC_API_BASE_URL ?? 'http://localhost:8080';

/** In-memory auth token — cleared on page reload. */
let token: string | null = null;

// ---------------------------------------------------------------------------
// Core fetch wrapper
// ---------------------------------------------------------------------------

/**
 * Sends an authenticated request to forge-gateway.
 *
 * @param path    - API path, e.g. `/health`
 * @param options - Standard RequestInit options (method, body, etc.)
 * @returns       Parsed JSON response
 * @throws        Error with message from server or network failure description
 */
export async function apiFetch<T = unknown>(
  path: string,
  options: RequestInit = {},
): Promise<T> {
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    ...(options.headers as Record<string, string>),
  };

  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  const response = await fetch(`${BASE_URL}${path}`, { ...options, headers });

  if (!response.ok) {
    const errorText = await response.text().catch(() => response.statusText);
    throw new Error(`${response.status} ${errorText}`);
  }

  return response.json() as Promise<T>;
}

// ---------------------------------------------------------------------------
// Auth
// ---------------------------------------------------------------------------

interface LoginResponse {
  token: string;
}

/**
 * Authenticates with forge-gateway and stores the returned JWT in memory.
 *
 * @param username - Gateway username
 * @param password - Gateway password
 */
export async function login(username: string, password: string): Promise<void> {
  const data = await apiFetch<LoginResponse>('/auth/login', {
    method: 'POST',
    body: JSON.stringify({ username, password }),
  });
  token = data.token;
}

// ---------------------------------------------------------------------------
// Health
// ---------------------------------------------------------------------------

interface HealthResponse {
  status: string;
}

/**
 * Calls GET /health on forge-gateway to confirm connectivity.
 *
 * @returns The health response body (e.g. `{ status: "UP" }`)
 */
export async function getHealth(): Promise<HealthResponse> {
  return apiFetch<HealthResponse>('/health');
}

/** Returns true if an auth token is currently held in memory. */
export function isAuthenticated(): boolean {
  return token !== null;
}

/** Clears the in-memory token (logout). */
export function clearToken(): void {
  token = null;
}
