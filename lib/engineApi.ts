"use client";

import axios from "axios";

/**
 * Authenticated engine client. The browser talks to the **same-origin BFF
 * proxy** (`/api/engine/*`), not the engine directly: the sealed httpOnly
 * session cookie rides along automatically, and the server injects the engine
 * Bearer token and refreshes on 401. No tokens are ever readable from JS.
 */
export const engineApi = axios.create({
  baseURL: "/api/engine",
  timeout: 15000,
  headers: { "Content-Type": "application/json" },
});
