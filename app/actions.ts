"use server";

import { revalidatePath } from "next/cache";
import { categories, departments, findOption, specializations } from "@/lib/catalog";
import { insertRequest, saveCompletion, saveDecision } from "@/lib/db";
import type { Decision } from "@/lib/types";
import { cleanDecision, cleanRequest, hasErrors, validateDecision, validateRequest, type DecisionInput, type RequestInput } from "@/lib/validation";

// The database rules decide who may do this: people send their own requests, training staff decide.

const refreshAll = () => revalidatePath("/", "layout");

/** Returns the new request number, or null when it was not saved. */
export async function submitRequest(raw: RequestInput): Promise<string | null> {
  const input = cleanRequest(raw);
  if (hasErrors(validateRequest(input))) return null;
  if (!findOption(categories, input.category)) return null;
  if (!findOption(departments, input.department) || !findOption(specializations, input.specialization)) return null;
  const id = await insertRequest(input);
  if (id) refreshAll();
  return id;
}

export async function decideRequest(id: string, outcome: Decision["outcome"], raw: DecisionInput): Promise<boolean> {
  if (outcome !== "approved" && outcome !== "rejected" && outcome !== "full") return false;
  const input = cleanDecision(raw);
  if (hasErrors(validateDecision(input, outcome))) return false;
  const saved = await saveDecision(String(id), outcome, input);
  if (saved) refreshAll();
  return saved;
}

export async function completeCourse(id: string): Promise<boolean> {
  const saved = await saveCompletion(String(id));
  if (saved) refreshAll();
  return saved;
}
