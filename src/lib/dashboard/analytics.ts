import { getTotalPrice } from "@/lib/services";
import type { BookingDto } from "@/lib/dashboard/bookings";
import type { ServiceType } from "@/lib/types";

export type AnalyticsPeriod = "day" | "week" | "month";

export interface PeriodStats {
  readonly period: AnalyticsPeriod;
  readonly visitors: number;
  readonly revenueDram: number;
}

export type ServicePrices = Readonly<Record<ServiceType, number>>;

const MS_PER_DAY = 24 * 60 * 60 * 1000;

const isCountable = (status: BookingDto["status"]): boolean =>
  status === "accepted";

const startOfLocalDay = (date: Date): Date => {
  const result = new Date(date);
  result.setHours(0, 0, 0, 0);
  return result;
};

/** Monday 00:00 local time for the week containing `date`. */
const startOfLocalWeek = (date: Date): Date => {
  const result = startOfLocalDay(date);
  const weekday = result.getDay();
  const daysFromMonday = weekday === 0 ? 6 : weekday - 1;
  result.setDate(result.getDate() - daysFromMonday);
  return result;
};

const startOfLocalMonth = (date: Date): Date =>
  new Date(date.getFullYear(), date.getMonth(), 1);

const periodStart = (period: AnalyticsPeriod, now: Date): Date => {
  if (period === "day") return startOfLocalDay(now);
  if (period === "week") return startOfLocalWeek(now);
  return startOfLocalMonth(now);
};

const periodEndExclusive = (period: AnalyticsPeriod, now: Date): Date => {
  if (period === "day") {
    return new Date(startOfLocalDay(now).getTime() + MS_PER_DAY);
  }
  if (period === "week") {
    return new Date(startOfLocalWeek(now).getTime() + 7 * MS_PER_DAY);
  }
  const start = startOfLocalMonth(now);
  return new Date(start.getFullYear(), start.getMonth() + 1, 1);
};

const inPeriod = (
  startsAtIso: string,
  period: AnalyticsPeriod,
  now: Date,
): boolean => {
  const startsAt = new Date(startsAtIso).getTime();
  return (
    startsAt >= periodStart(period, now).getTime() &&
    startsAt < periodEndExclusive(period, now).getTime()
  );
};

const statsForPeriod = (
  bookings: readonly BookingDto[],
  prices: ServicePrices,
  period: AnalyticsPeriod,
  now: Date,
): PeriodStats => {
  let visitors = 0;
  let revenueDram = 0;

  for (const booking of bookings) {
    if (!isCountable(booking.status)) continue;
    if (!inPeriod(booking.startsAt, period, now)) continue;
    visitors += 1;
    revenueDram += getTotalPrice(booking.services, prices);
  }

  return { period, visitors, revenueDram };
};

/** Day / week / month visitor counts and revenue from countable bookings. */
export const computeBookingAnalytics = (
  bookings: readonly BookingDto[],
  prices: ServicePrices,
  now: Date = new Date(),
): readonly PeriodStats[] =>
  (["day", "week", "month"] as const).map((period) =>
    statsForPeriod(bookings, prices, period, now),
  );
