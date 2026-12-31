"use client";

import { useCallback, useSyncExternalStore } from "react";

const KEY = "dragon-saved";
const EMPTY = [];
const listeners = new Set();
let raw = null;
let cache = EMPTY;

function read() {
  let next = null;
  try {
    next = localStorage.getItem(KEY);
  } catch {}
  if (next !== raw) {
    raw = next;
    try {
      const parsed = JSON.parse(next);
      cache = Array.isArray(parsed) ? parsed : EMPTY;
    } catch {
      cache = EMPTY;
    }
  }
  return cache;
}

function subscribe(listener) {
  listeners.add(listener);
  window.addEventListener("storage", listener);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", listener);
  };
}

/** Reading list kept on this device. */
export function useSaved() {
  const saved = useSyncExternalStore(subscribe, read, () => EMPTY);
  const toggle = useCallback((slug) => {
    const now = read();
    const next = now.includes(slug) ? now.filter((s) => s !== slug) : [slug, ...now];
    try {
      localStorage.setItem(KEY, JSON.stringify(next));
    } catch {}
    listeners.forEach((l) => l());
  }, []);
  return { saved, toggle };
}

const noop = () => () => {};
/** False on the server and during hydration, true afterwards. */
export const useMounted = () => useSyncExternalStore(noop, () => true, () => false);
