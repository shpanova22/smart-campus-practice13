import { describe, expect, it } from "vitest";
import { checkRoom } from "../src/checkRoom";
import { BOOKINGS } from "../src/data";

const now = 555; // 09:15

describe("checkRoom (validation + rule engine)", () => {
  it("available slot gives a clear message (AC5)", () => {
    const r = checkRoom({ start: 720, duration: 60, now }, false);
    expect(r).toMatchObject({ ok: true, available: true, code: "AVAILABLE" });
    expect(r.message).toBe("Room 204, Main Building is available 12:00–13:00.");
  });
  it("overlap message names the conflicting booking", () => {
    const r = checkRoom({ start: 630, duration: 60, now }, false);
    expect(r.code).toBe("OVERLAP");
    expect(r.message).toContain("10:00–11:00");
  });
  it("blocked room wins over a free slot", () => {
    expect(checkRoom({ start: 720, duration: 60, now }, true).code).toBe("ROOM_BLOCKED");
  });
  it("invalid input never reaches the rule engine", () => {
    const r = checkRoom({ start: 630, duration: 0, now }, false);
    expect(r).toMatchObject({ ok: false, available: false, code: "INVALID_DURATION" });
  });
  it("AC5: bookings remain unchanged after many checks", () => {
    const before = JSON.stringify(BOOKINGS);
    for (const d of [0, 60, 120, 121]) checkRoom({ start: 630, duration: d, now }, false);
    checkRoom({ start: 720, duration: 60, now }, true);
    expect(JSON.stringify(BOOKINGS)).toBe(before);
    expect(BOOKINGS).toHaveLength(1);
  });
});
