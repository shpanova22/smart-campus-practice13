import { BOOKINGS, ROOM } from "./data";
import { checkRoom, formatTime } from "./checkRoom";

function parseTime(value: string): number {
  const match = /^(\d{1,2}):(\d{2})$/.exec(value.trim());
  if (!match) return NaN;
  return Number(match[1]) * 60 + Number(match[2]);
}

const $ = <T extends HTMLElement>(id: string) => document.getElementById(id) as T;

$("room").textContent = ROOM.label;
$("bookings").textContent = BOOKINGS.map((b) => `${formatTime(b.start)}–${formatTime(b.end)} ${b.title}`).join(", ");

$("form").addEventListener("submit", (e) => {
  e.preventDefault();
  const result = checkRoom(
    {
      start: parseTime($<HTMLInputElement>("start").value),
      duration: Number($<HTMLInputElement>("duration").value),
      now: parseTime($<HTMLInputElement>("now").value),
    },
    $<HTMLInputElement>("blocked").checked,
  );
  const out = $("result");
  out.textContent = result.message;
  out.className = result.ok ? (result.available ? "ok" : "busy") : "error";
});
