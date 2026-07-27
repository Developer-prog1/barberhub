import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { errorResponse, requireBarber } from "@/lib/auth/api";

/** Pending customer bookings awaiting barber confirmation. */
export async function GET(): Promise<NextResponse> {
  try {
    const { barberId } = await requireBarber();
    const pendingCount = await prisma.booking.count({
      where: {
        barberId,
        status: "pending",
        createdByBarber: false,
      },
    });
    return NextResponse.json({ pendingCount });
  } catch (error) {
    return errorResponse(error);
  }
}
