"use client";

// Lightweight client-side sessionStorage gate for dashboard routing; backend API routes rely on CORS origin checks rather than session tokens.
const KEY = "admin_authed";

export function setAuthed() {
  sessionStorage.setItem(KEY, "1");
}

export function clearAuthed() {
  sessionStorage.removeItem(KEY);
}

export function isAuthed(): boolean {
  if (typeof window === "undefined") return false;
  return sessionStorage.getItem(KEY) === "1";
}
