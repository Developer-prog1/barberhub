import type { Prisma } from "@prisma/client";

const WORK_START_MINUTE = 10 * 60;
const WORK_END_MINUTE = 20 * 60;
const DEFAULT_WORK_DAYS = [1, 2, 3, 4, 5, 6] as const;

export const defaultServiceDurations = (): Prisma.ServiceDurationCreateWithoutBarberInput[] =>
  [];

export const defaultWorkingHours = (): Prisma.WorkingHoursCreateWithoutBarberInput[] =>
  DEFAULT_WORK_DAYS.map((dayOfWeek) => ({
    dayOfWeek,
    startMinute: WORK_START_MINUTE,
    endMinute: WORK_END_MINUTE,
    enabled: true,
  }));
