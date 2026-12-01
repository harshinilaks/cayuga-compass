// Base URL for the Cayuga Compass backend API.
// NEXT_PUBLIC_API_URL is inlined at build time; falls back to localhost for dev.
export const API_BASE = process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:8000';
