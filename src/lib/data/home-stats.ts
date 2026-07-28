import { prisma } from "@/lib/db";

export interface HomeStats {
  readonly shopCount: number;
  readonly barberCount: number;
  readonly bookingCount: number;
}

export async function getHomeStats(): Promise<HomeStats> {
  const [shopCount, barberCount, bookingCount] = await Promise.all([
    prisma.barberShop.count({ where: { status: "active" } }),
    prisma.barber.count({ where: { status: "active" } }),
    prisma.booking.count({
      where: { status: { in: ["accepted", "pending"] } },
    }),
  ]);

  return { shopCount, barberCount, bookingCount };
}

/** Display helper: `12` → `12+`, zero stays `0`. */
export function formatStatCount(value: number): string {
  if (value <= 0) return "0";
  return `${value}+`;
}
