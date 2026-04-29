import { apiRequest } from './api';

// ─── Types ────────────────────────────────────────────────────────────────────
export interface LoginPayload {
  mobile: string;
  password: string;
}

export interface LoginUser {
  id: number;
  name: string;
  email: string;
  mobile: string;
  email_verified_at: string | null;
  two_factor_confirmed_at: string | null;
  current_team_id: string | null;
  profile_photo_path: string | null;
  profile_photo_url: string;
  created_at: string | null;
  updated_at: string | null;
}

// Root-level fields returned by the API (token & user sit alongside status/message)
export interface LoginResponseFields {
  token: string;
  user: LoginUser;
}

export interface RegisterPayload {
  name: string;
  mobile: string;
  email: string;
  password: string;
}

// ─── Auth Service ─────────────────────────────────────────────────────────────
/**
 * Calls POST /api/login with { mobile, password }.
 * Returns the full API response on success.
 * Throws an Error with the server message on failure.
 */
export async function loginUser(payload: LoginPayload) {
  return apiRequest<LoginResponseFields>('/login', {
    mobile: payload.mobile,
    password: payload.password,
  });
}

/**
 * Calls POST /api/register with { name, mobile, email, password }.
 * Returns the full API response on success.
 * Throws an Error with the server message on failure.
 */
export async function registerUser(payload: RegisterPayload) {
  return apiRequest<LoginResponseFields>('/register', {
    name: payload.name,
    mobile: payload.mobile,
    email: payload.email,
    password: payload.password,
  });
}
