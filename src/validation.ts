// Input validation (AC1, AC2, AC6). Runs before the rule engine.

export const MAX_DURATION = 120;
export const DAY_MINUTES = 24 * 60;

export type ValidationCode =
  | "INVALID_START"
  | "PAST_TIME"
  | "INVALID_DURATION"
  | "DURATION_TOO_LONG";

export interface ValidationError {
  code: ValidationCode;
  message: string;
}

export interface CheckRequest {
  start: number; // minutes after midnight
  duration: number; // minutes
  now: number; // minutes after midnight
}

export function validateRequest(req: CheckRequest): ValidationError | null {
  const { start, duration, now } = req;

  if (!Number.isInteger(start) || start < 0 || start >= DAY_MINUTES) {
    return { code: "INVALID_START", message: "Please enter a valid start time." };
  }
  if (start <= now) {
    return { code: "PAST_TIME", message: "Start time must be in the future." };
  }
  if (!Number.isInteger(duration) || duration <= 0) {
    return { code: "INVALID_DURATION", message: "Duration must be a whole number of minutes greater than 0." };
  }
  if (duration > MAX_DURATION) {
    // Echo the value only when it reads well (review comment on PR #3: 1e21 -> "1e+21").
    const entered = Number.isSafeInteger(duration) ? ` You entered ${duration} minutes.` : "";
    return {
      code: "DURATION_TOO_LONG",
      message: `Duration must be between 1 and ${MAX_DURATION} minutes.${entered}`,
    };
  }
  if (start + duration > DAY_MINUTES) {
    return { code: "INVALID_DURATION", message: "The booking must end before midnight." };
  }
  return null;
}
