import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import {
  ApiError,
  errorResponse,
  readJson,
  requireAdmin,
} from "@/lib/auth/api";
import { serviceUpdateSchema } from "@/lib/validation";

interface RouteContext {
  readonly params: Promise<{ readonly id: string }>;
}

export async function PATCH(
  request: Request,
  context: RouteContext,
): Promise<NextResponse> {
  try {
    await requireAdmin();
    const { id } = await context.params;
    const parsed = serviceUpdateSchema.safeParse(await readJson(request));
    if (!parsed.success) throw new ApiError(422, "validation_failed");

    const current = await prisma.serviceCatalog.findUnique({ where: { id } });
    if (!current) throw new ApiError(404, "not_found");

    const duplicate = await prisma.serviceCatalog.findFirst({
      where: { name: parsed.data.name, NOT: { id } },
      select: { id: true },
    });
    if (duplicate) throw new ApiError(409, "service_exists");

    await prisma.serviceCatalog.update({
      where: { id },
      data: { name: parsed.data.name },
    });

    return NextResponse.json({ ok: true });
  } catch (error) {
    return errorResponse(error);
  }
}

export async function DELETE(
  _request: Request,
  context: RouteContext,
): Promise<NextResponse> {
  try {
    await requireAdmin();
    const { id } = await context.params;

    const current = await prisma.serviceCatalog.findUnique({ where: { id } });
    if (!current) throw new ApiError(404, "not_found");

    const shops = await prisma.barberShop.findMany({
      where: { services: { has: current.slug } },
      select: { id: true, services: true },
    });

    await prisma.$transaction([
      ...shops.map((shop) =>
        prisma.barberShop.update({
          where: { id: shop.id },
          data: {
            services: shop.services.filter((slug) => slug !== current.slug),
          },
        }),
      ),
      prisma.serviceDuration.deleteMany({ where: { service: current.slug } }),
      prisma.serviceCatalog.delete({ where: { id } }),
    ]);

    return NextResponse.json({ ok: true });
  } catch (error) {
    return errorResponse(error);
  }
}
