"use client";

import { useCallback, useSyncExternalStore } from "react";

const STORAGE_KEY = "urban-steps-wishlist";

type Listener = () => void;
let listeners: Listener[] = [];
let cachedIds: string[] | null = null;
const EMPTY_IDS: string[] = [];

function readFromStorage(): string[] {
  if (typeof window === "undefined") return [];
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch {
    return [];
  }
}

function getSnapshot(): string[] {
  if (cachedIds === null) {
    cachedIds = readFromStorage();
  }
  return cachedIds;
}

function getServerSnapshot(): string[] {
  return EMPTY_IDS;
}

function subscribe(listener: Listener) {
  listeners.push(listener);
  return () => {
    listeners = listeners.filter((l) => l !== listener);
  };
}

function setIds(next: string[]) {
  cachedIds = next;
  if (typeof window !== "undefined") {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  }
  listeners.forEach((listener) => listener());
}

export function useWishlist() {
  const ids = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  const toggle = useCallback((productId: string) => {
    const current = getSnapshot();
    const next = current.includes(productId)
      ? current.filter((id) => id !== productId)
      : [...current, productId];
    setIds(next);
  }, []);

  const has = useCallback((productId: string) => ids.includes(productId), [ids]);

  return { ids, has, toggle };
}
