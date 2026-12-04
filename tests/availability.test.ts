import { describe, expect, it } from "vitest";
import { checkAvailability, overlaps } from "../src/availability";
import { BOOKINGS } from "../src/data";

describe("overlaps (half-open intervals)", () => {
  it("detects a real overlap", () => expect(overlaps(630, 690, 600, 660)).toBe(true));
  it("adjacent before is not an overlap", () => expect(overlaps(540, 600, 600, 660)).toBe(false));
  it("adjacent after is not an overlap", () => expect(overlaps(660, 720, 600, 660)).toBe(false));
  it("contained interval overlaps", () => expect(overlaps(610, 620, 600, 660)).toBe(true));
});

describe("checkAvailability", () => {
  it("AC3: overlapping request is unavailable", () => {
    expect(checkAvailability(630, 60, BOOKINGS, false)).toEqual({ available: false, reasonCode: "OVERLAP", conflictId: "B1" });
  });
  it("AC3: adjacent 09:00–10:00 is available", () => {
    expect(checkAvailability(540, 60, BOOKINGS, false).available).toBe(true);
  });
  it("AC3: adjacent 11:00–12:00 is available", () => {
    expect(checkAvailability(660, 60, BOOKINGS, false).available).toBe(true);
  });
  it("AC4: blocked room is unavailable", () => {
    expect(checkAvailability(720, 60, BOOKINGS, true)).toEqual({ available: false, reasonCode: "ROOM_BLOCKED" });
  });
  it("free slot is available", () => {
    expect(checkAvailability(720, 120, BOOKINGS, false)).toEqual({ available: true, reasonCode: "AVAILABLE" });
  });
});
