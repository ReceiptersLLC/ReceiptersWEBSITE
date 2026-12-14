/**
 * Engine base URL — read on the SERVER only (route handlers / BFF proxy). The
 * browser never calls the engine directly anymore; it goes through the
 * same-origin `/api/engine` and `/api/public` proxies, so this value is not a
 * public (`NEXT_PUBLIC_`) concern for the client bundle.
 */
export const ENGINE_BASE =
  process.env.NEXT_PUBLIC_BASE_URL || "https://engine.receipters.com/api";

/** Shape of the engine's `AuthResponse` (login / refresh). */
export interface AuthResponse {
  id: string;
  accessToken: string;
  tokenType?: string;
  expiresIn?: number;
  refreshToken?: string | null;
}
