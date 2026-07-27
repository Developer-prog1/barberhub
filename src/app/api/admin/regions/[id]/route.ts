import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import {
  ApiError,
  errorResponse,
  readJson,
  requireAdmin,
} from "@/lib/auth/api";
import { findSiblingDuplicate } from "@/lib/data/regions";
import { regionUpdateSchema } from "@/lib/validation";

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
    const parsed = regionUpdateSchema.safeParse(await readJson(request));
    if (!parsed.success) throw new ApiError(422, "validation_failed");

    const current = await prisma.region.findUnique({ where: { id } });
    if (!current) throw new ApiError(404, "not_found");

    if (
      await findSiblingDuplicate(parsed.data.name, current.parentId, id)
    ) {
      throw new ApiError(409, "region_exists");
    }

    await prisma.$transaction([
      prisma.region.update({
        where: { id },
        data: { name: parsed.data.name },
      }),
      prisma.barberShop.updateMany({
        where: { district: current.name },
        data: { district: parsed.data.name },
      }),
    ]);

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

    const current = await prisma.region.findUnique({
      where: { id },
      include: { children: { select: { name: true } } },
    });
    if (!current) throw new ApiError(404, "not_found");

    const namesToClear = [
      current.name,
      ...current.children.map((c) => c.name),
    ];

    await prisma.$transaction([
      prisma.barberShop.updateMany({
        where: { district: { in: namesToClear } },
        data: { district: "" },
      }),
      prisma.region.delete({ where: { id } }),
    ]);

    return NextResponse.json({ ok: true });
  } catch (error) {
    return errorResponse(error);
  }
}
