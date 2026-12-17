"use client";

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
