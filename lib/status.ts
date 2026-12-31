import { today } from "./dates";
import type { Status, TrainingRequest } from "./types";

/** The day the course finished: closed by the training department on the last day, or its end date has passed. */
export function completionDay(request: TrainingRequest): string | null {
  if (request.decision?.outcome !== "approved") return null;
  if (request.completedOn) return request.completedOn;
  const end = request.decision.endDate;
  return end && end < today() ? end : null;
}

export function statusOf(request: TrainingRequest): Status {
  if (!request.decision) return "pending";
  if (request.decision.outcome !== "approved") return request.decision.outcome;
  return completionDay(request) ? "completed" : "approved";
}
