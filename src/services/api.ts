// ─── API Configuration ────────────────────────────────────────────────────────
const BASE_URL = 'https://mobile.papitavala.com/api';

// Base fields always present in every response
interface BaseResponse {
  status: boolean;
  message: string;
}

// Full response = base fields merged with caller-defined fields (e.g. token, user)
export type ApiResponse<T extends object = Record<string, never>> = BaseResponse & T;

/**
 * Generic fetch wrapper — always sends/receives JSON.
 * Throws an Error with the API message on non-ok or status:false responses.
 */
export async function apiRequest<T extends object = Record<string, never>>(
  endpoint: string,
  body: Record<string, any>,
): Promise<ApiResponse<T>> {
  const response = await fetch(`${BASE_URL}${endpoint}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });

  const json: ApiResponse<T> = await response.json();

  if (!response.ok || !json.status) {
    throw new Error(json.message || 'Something went wrong. Please try again.');
  }

  return json;
}

/**
 * Generic fetch wrapper for GET requests.
 * Use this when the API does not return a { status, message } wrapper (e.g. returns an array directly).
 */
export async function apiGetRequest<T>(endpoint: string): Promise<T> {
  const response = await fetch(`${BASE_URL}${endpoint}`, {
    method: 'GET',
    headers: { 'Content-Type': 'application/json' },
  });

  if (!response.ok) {
    throw new Error('Network error. Please try again.');
  }

  return response.json();
}
