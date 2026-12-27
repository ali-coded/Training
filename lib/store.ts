"use client";

import { useSyncExternalStore } from "react";
import { today } from "./dates";
import { createSeed } from "./seed";
import type { Decision, NewRequest, Status, TrainingRequest } from "./types";

const KEY = "training-requests";
const listeners = new Set<() => void>();
let cachedRaw: string | null | undefined;
let cached: TrainingRequest[] = [];

function read(): TrainingRequest[] {
  let raw: string | null = null;
  try {
    raw = localStorage.getItem(KEY);
  } catch {
    // Storage is blocked: carry on with the sample data.
  }
  if (raw === cachedRaw) return cached;
  cachedRaw = raw;
  try {
    const parsed: unknown = raw ? JSON.parse(raw) : null;
    cached = Array.isArray(parsed) ? (parsed as TrainingRequest[]) : createSeed();
  } catch {
    cached = createSeed();
  }
  return cached;
}

/** Returns false when the browser refuses to save. */
function write(next: TrainingRequest[]): boolean {
  try {
    localStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    return false;
  }
  listeners.forEach((notify) => notify());
  return true;
}

function subscribe(notify: () => void) {
  listeners.add(notify);
  window.addEventListener("storage", notify);
  return () => {
    listeners.delete(notify);
    window.removeEventListener("storage", notify);
  };
}

/** Null until the browser has loaded the saved requests. */
export function useRequests(): TrainingRequest[] | null {
  return useSyncExternalStore<TrainingRequest[] | null>(subscribe, read, () => null);
}

export function addRequest(input: NewRequest): string | null {
  const all = read();
  const highest = Math.max(1000, ...all.map((r) => Number(r.id.slice(3)) || 0));
  const id = `TR-${highest + 1}`;
  return write([{ ...input, id, submittedOn: today() }, ...all]) ? id : null;
}

const patch = (id: string, change: Partial<TrainingRequest>) =>
  write(read().map((r) => (r.id === id ? { ...r, ...change } : r)));

export const decideRequest = (id: string, decision: Decision) => patch(id, { decision });

export const completeCourse = (id: string) => patch(id, { completedOn: today() });

/** The day the course finished: closed by the training department on the last day, or its end date has passed. */
export function completionDay(request: TrainingRequest): string | null {
  if (request.decision?.outcome !== "approved") return null;
  if (request.completedOn) return request.completedOn;
  const end = request.decision.endDate;
  return end && end < today() ? end : null;
}

export function statusOf(request: TrainingRequest): Status {
  if (!request.decision) return "pending";
  if (request.decision.outcome === "rejected") return "rejected";
  return completionDay(request) ? "completed" : "approved";
}
