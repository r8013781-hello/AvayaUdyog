"use client";

import { useSyncExternalStore } from "react";
import { IMAGES } from "../lib/galleryImages";

/* Designs a visitor has hearted. Kept on their own device, shared between the
   gallery and the quote form, and sent only if they submit a request. */
const KEY = "gallery-favorites";
const EMPTY = [];
const listeners = new Set();
let ids = null;

function read() {
  if (ids) return ids;
  try {
    const stored = JSON.parse(localStorage.getItem(KEY));
    ids = Array.isArray(stored) ? stored : EMPTY;
  } catch {
    ids = EMPTY;
  }
  return ids;
}

function write(next) {
  ids = next;
  try {
    localStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    // Storage can be blocked; the list still works for this visit.
  }
  listeners.forEach((notify) => notify());
}

function subscribe(notify) {
  const onStorage = () => {
    ids = null;
    notify();
  };
  listeners.add(notify);
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(notify);
    window.removeEventListener("storage", onStorage);
  };
}

const save = (id) => !read().includes(id) && write([...read(), id]);
const toggle = (id) => write(read().includes(id) ? read().filter((x) => x !== id) : [...read(), id]);

export default function useSavedDesigns() {
  const current = useSyncExternalStore(subscribe, read, () => EMPTY);
  return {
    // In the order they were saved; anything no longer in the gallery is skipped.
    saved: current.map((id) => IMAGES.find((img) => img.id === id)).filter(Boolean),
    isSaved: (id) => current.includes(id),
    save,
    toggle,
  };
}
