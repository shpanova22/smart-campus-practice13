import { BOOKINGS, ROOM, type Booking } from "./data";
import { checkAvailability, type ReasonCode } from "./availability";
import { validateRequest, type CheckRequest, type ValidationCode } from "./validation";

export interface CheckResult {
  ok: boolean;
  available: boolean;
  code: ReasonCode | ValidationCode;
  message: string;
}

export function formatTime(minutes: number): string {
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`;
}

/** Validate, then ask the rule engine. Never mutates the bookings list (AC5). */
export function checkRoom(
  req: CheckRequest,
  roomBlocked: boolean,
  bookings: readonly Booking[] = BOOKINGS,
): CheckResult {
  const error = validateRequest(req);
  if (error) {
    return { ok: false, available: false, code: error.code, message: error.message };
  }

  const result = checkAvailability(req.start, req.duration, bookings, roomBlocked);
  const slot = `${formatTime(req.start)}–${formatTime(req.start + req.duration)}`;

  switch (result.reasonCode) {
    case "ROOM_BLOCKED":
      return { ok: true, available: false, code: "ROOM_BLOCKED", message: `${ROOM.label} is blocked and cannot be booked.` };
    case "OVERLAP": {
      const c = bookings.find((b) => b.id === result.conflictId)!;
      return {
        ok: true,
        available: false,
        code: "OVERLAP",
        message: `${slot} is unavailable: it overlaps an existing booking ${formatTime(c.start)}–${formatTime(c.end)}.`,
      };
    }
    default:
      return { ok: true, available: true, code: "AVAILABLE", message: `${ROOM.label} is available ${slot}.` };
  }
}
