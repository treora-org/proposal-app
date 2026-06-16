/** Combine "YYYY-MM-DD" + "HH:MM" into a local Date. */
export function toDate(date: string, time: string): Date | null {
  if (!date || !time) return null;
  const [y, m, d] = date.split("-").map(Number);
  const [hh, mm] = time.split(":").map(Number);
  if ([y, m, d, hh, mm].some((n) => Number.isNaN(n))) return null;
  return new Date(y, m - 1, d, hh, mm, 0, 0);
}

/** Subtract `minutes` from a Date, returning a new Date. */
export function subtractMinutes(d: Date, minutes: number): Date {
  return new Date(d.getTime() - minutes * 60_000);
}

/** "7:30 PM" */
export function formatTime(d: Date): string {
  return d.toLocaleTimeString(undefined, {
    hour: "numeric",
    minute: "2-digit",
  });
}

/** "Saturday, June 21" */
export function formatDate(d: Date): string {
  return d.toLocaleDateString(undefined, {
    weekday: "long",
    month: "long",
    day: "numeric",
  });
}

/** Friendly pickup line pieces: date + time that is 1 hour before the event. */
export function getPickupInfo(date: string, time: string) {
  const event = toDate(date, time);
  if (!event) return null;
  const pickup = subtractMinutes(event, 60);
  return {
    event,
    pickup,
    eventDateLabel: formatDate(event),
    eventTimeLabel: formatTime(event),
    pickupTimeLabel: formatTime(pickup),
  };
}
