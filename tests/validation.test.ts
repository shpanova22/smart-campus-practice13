import { describe, expect, it } from "vitest";
import { validateRequest } from "../src/validation";

const now = 555; // 09:15

describe("validateRequest", () => {
  it("AC1: start in the past is rejected", () => {
    expect(validateRequest({ start: 500, duration: 30, now })?.code).toBe("PAST_TIME");
  });
  it("AC1: start equal to now is rejected", () => {
    expect(validateRequest({ start: 555, duration: 30, now })?.code).toBe("PAST_TIME");
  });
  it("AC2: duration 0 is rejected", () => {
    expect(validateRequest({ start: 720, duration: 0, now })?.code).toBe("INVALID_DURATION");
  });
  it("AC2: negative duration is rejected", () => {
    expect(validateRequest({ start: 720, duration: -15, now })?.code).toBe("INVALID_DURATION");
  });
  it("AC2: duration 1 is accepted", () => {
    expect(validateRequest({ start: 720, duration: 1, now })).toBeNull();
  });
  it("AC2: duration 120 is accepted", () => {
    expect(validateRequest({ start: 720, duration: 120, now })).toBeNull();
  });
  it("AC2: duration 121 is rejected", () => {
    expect(validateRequest({ start: 720, duration: 121, now })?.code).toBe("DURATION_TOO_LONG");
  });
  it("AC6: non-number start shows feedback", () => {
    expect(validateRequest({ start: NaN, duration: 30, now })?.message).toBe("Please enter a valid start time.");
  });
  it("AC6: fractional duration is rejected", () => {
    expect(validateRequest({ start: 720, duration: 30.5, now })?.code).toBe("INVALID_DURATION");
  });
  it("booking past midnight is rejected", () => {
    expect(validateRequest({ start: 1400, duration: 60, now })?.code).toBe("INVALID_DURATION");
  });

  it("AC6 / Issue #2: 121 minutes shows a clear message with the limit", () => {
    expect(validateRequest({ start: 720, duration: 121, now })?.message).toBe(
      "Duration must be between 1 and 120 minutes. You entered 121 minutes.",
    );
  });
  it("AC6: message shows the value the user entered", () => {
    expect(validateRequest({ start: 720, duration: 300, now })?.message).toContain("You entered 300 minutes");
  });
  it("AC6 / PR #3 review: huge value is not echoed in scientific notation", () => {
    const msg = validateRequest({ start: 720, duration: 1e21, now })?.message;
    expect(msg).toBe("Duration must be between 1 and 120 minutes.");
    expect(msg).not.toContain("e+");
  });
});
