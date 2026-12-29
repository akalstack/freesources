const DAY = 86_400_000;

export const ageInDays = (checkedAt: string, now: Date = new Date()): number =>
  Math.max(0, Math.floor((now.getTime() - Date.parse(`${checkedAt}T00:00:00Z`)) / DAY));

export const isStale = (checkedAt: string, maxDays: number, now: Date = new Date()): boolean => ageInDays(checkedAt, now) > maxDays;
