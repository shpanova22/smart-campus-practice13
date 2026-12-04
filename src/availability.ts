import type { Booking } from "./data";

// Rule engine: the single source of truth for booking decisions.
// It assumes the request was already validated (see validation.ts).

export type ReasonCode = "AVAILABLE" | "OVERLAP" | "ROOM_BLOCKED";

export interface AvailabilityResult {
  available: boolean;
  reasonCode: ReasonCode;
  conflictId?: string;
}

/** Half-open intervals [aStart, aEnd) and [bStart, bEnd). Touching ends do not overlap. */
export function overlaps(aStart: number, aEnd: number, bStart: number, bEnd: number): boolean {
  return aStart < bEnd && bStart < aEnd;
}

export function checkAvailability(
  start: number,
  duration: number,
  bookings: readonly Booking[],
  roomBlocked: boolean,
): AvailabilityResult {
  if (roomBlocked) {
    return { available: false, reasonCode: "ROOM_BLOCKED" };
  }
  const end = start + duration;
  const conflict = bookings.find((b) => overlaps(start, end, b.start, b.end));
  if (conflict) {
    return { available: false, reasonCode: "OVERLAP", conflictId: conflict.id };
  }
  return { available: true, reasonCode: "AVAILABLE" };
}
