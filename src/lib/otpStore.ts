// src/lib/otpStore.ts
// In a real application, replace this with a database (e.g., Redis)
// This in-memory store will reset on server restarts.
const otpStore = new Map<string, { otp: string; expiresAt: number }>();

export { otpStore };