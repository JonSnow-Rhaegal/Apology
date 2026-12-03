export interface RelationshipDuration {
  totalDays: number;
  years: number;
  months: number;
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

/**
 * Exact relationship start timestamp:
 * 27 March 2025 at 3:00 AM IST (Asia/Kolkata, UTC+05:30).
 */
export const RELATIONSHIP_START_ISO = '2025-03-27T03:00:00+05:30';
export const RELATIONSHIP_START_MS = Date.parse(RELATIONSHIP_START_ISO);

// Asia/Kolkata is permanently UTC+05:30 with no Daylight Saving Time.
const IST_OFFSET_MS = 5.5 * 60 * 60 * 1000;
const MS_PER_DAY = 24 * 60 * 60 * 1000;

const START_YEAR_IST = 2025;
const START_MONTH_INDEX_IST = 2; // March (0-indexed)
const START_DAY_IST = 27;
const START_HOUR_IST = 3;
const START_MINUTE_IST = 0;
const START_SECOND_IST = 0;

/**
 * Computes exact elapsed calendar duration (Years, Months, Days, Hours, Minutes, Seconds)
 * and total completed days in Asia/Kolkata (UTC+05:30), accounting for month lengths & leap years,
 * completely independent of the visitor's local browser timezone.
 */
export function calculateRelationshipDuration(nowMs: number = Date.now()): RelationshipDuration {
  if (nowMs <= RELATIONSHIP_START_MS) {
    return {
      totalDays: 0,
      years: 0,
      months: 0,
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
    };
  }

  const totalDays = Math.floor((nowMs - RELATIONSHIP_START_MS) / MS_PER_DAY);

  // Shift epoch by +05:30 so UTC getters yield exact Asia/Kolkata wall-clock fields.
  const istNow = new Date(nowMs + IST_OFFSET_MS);
  const nowYear = istNow.getUTCFullYear();
  const nowMonth = istNow.getUTCMonth();
  const nowDay = istNow.getUTCDate();
  const nowHour = istNow.getUTCHours();
  const nowMinute = istNow.getUTCMinutes();
  const nowSecond = istNow.getUTCSeconds();

  let seconds = nowSecond - START_SECOND_IST;
  let borrowMinute = 0;
  if (seconds < 0) {
    seconds += 60;
    borrowMinute = 1;
  }

  let minutes = nowMinute - START_MINUTE_IST - borrowMinute;
  let borrowHour = 0;
  if (minutes < 0) {
    minutes += 60;
    borrowHour = 1;
  }

  let hours = nowHour - START_HOUR_IST - borrowHour;
  let borrowDay = 0;
  if (hours < 0) {
    hours += 24;
    borrowDay = 1;
  }

  let days = nowDay - START_DAY_IST - borrowDay;
  let borrowMonth = 0;
  if (days < 0) {
    // Day 0 of current 0-indexed month returns the last day of the preceding month (handles 28/29/30/31).
    const daysInPrevMonth = new Date(Date.UTC(nowYear, nowMonth, 0)).getUTCDate();
    days += daysInPrevMonth;
    borrowMonth = 1;
  }

  let months = nowMonth - START_MONTH_INDEX_IST - borrowMonth;
  let borrowYear = 0;
  if (months < 0) {
    months += 12;
    borrowYear = 1;
  }

  const years = Math.max(0, nowYear - START_YEAR_IST - borrowYear);

  return {
    totalDays,
    years,
    months,
    days,
    hours,
    minutes,
    seconds,
  };
}
