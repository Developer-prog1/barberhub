import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import {
  ApiError,
  errorResponse,
  readJson,
  requireBarber,
} from "@/lib/auth/api";
import { allServiceSlugsExist } from "@/lib/data/services";
import { serviceDurationsSchema } from "@/lib/validation";

export async function PATCH(request: Request): Promise<NextResponse> {
  try {
    const { barberId } = await requireBarber();
    const parsed = serviceDurationsSchema.safeParse(await readJson(request));
    if (!parsed.success) throw new ApiError(422, "validation_failed");

    const selected = parsed.data.map((item) => item.service);
    if (!(await allServiceSlugsExist(selected))) {
      throw new ApiError(422, "invalid_services");
    }

    await prisma.$transaction([
      prisma.serviceDuration.deleteMany({
        where: {
          barberId,
          ...(selected.length > 0 ? { service: { notIn: selected } } : {}),
        },
      }),
      ...parsed.data.map((item) =>
        prisma.serviceDuration.upsert({
          where: { barberId_service: { barberId, service: item.service } },
          update: { minutes: item.minutes, priceDram: item.priceDram },
          create: {
            barberId,
            service: item.service,
            minutes: item.minutes,
            priceDram: item.priceDram,
          },
        }),
      ),
    ]);

    return NextResponse.json({ ok: true });
  } catch (error) {
    return errorResponse(error);
  }
}
