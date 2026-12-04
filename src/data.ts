// Fictional data only. No real rooms, people or bookings.
// Times are minutes after midnight (e.g. 600 = 10:00).

export interface Booking {
  id: string;
  start: number; // minutes after midnight
  end: number; // minutes after midnight (exclusive)
  title: string;
}

export const ROOM = {
  id: "R204",
  label: "Room 204, Main Building",
} as const;

export const BOOKINGS: readonly Booking[] = Object.freeze([
  Object.freeze({ id: "B1", start: 600, end: 660, title: "Study group (fictional)" }),
]);
