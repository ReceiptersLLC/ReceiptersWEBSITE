"use client";

import axios from "axios";

/**
 * Unauthenticated engine client for pre-session endpoints (signup, OTP request,
 * invite preview). Routes through the allow-listed same-origin `/api/public`
 * proxy so the browser still never holds the engine base URL or any token.
 */
export const publicApi = axios.create({
  baseURL: "/api/public",
  timeout: 15000,
  headers: { "Content-Type": "application/json" },
});
