import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import {
  ApiError,
  errorResponse,
  readJson,
  requireAdmin,
} from "@/lib/auth/api";
import { findSiblingDuplicate } from "@/lib/data/regions";
import { regionCreateSchema } from "@/lib/validation";

export async function POST(request: Request): Promise<NextResponse> {
  try {
    await requireAdmin();
    const parsed = regionCreateSchema.safeParse(await readJson(request));
    if (!parsed.success) throw new ApiError(422, "validation_failed");

    const parentId = parsed.data.parentId ?? null;
    if (parentId) {
      const parent = await prisma.region.findUnique({
        where: { id: parentId },
        select: { id: true, parentId: true },
      });
      if (!parent) throw new ApiError(404, "parent_not_found");
      if (parent.parentId !== null) throw new ApiError(422, "max_depth");
    }

    if (await findSiblingDuplicate(parsed.data.name, parentId)) {
      throw new ApiError(409, "region_exists");
    }

    const last = await prisma.region.findFirst({
      where: { parentId },
      orderBy: { sortOrder: "desc" },
      select: { sortOrder: true },
    });

    const region = await prisma.region.create({
      data: {
        name: parsed.data.name,
        parentId,
        sortOrder: (last?.sortOrder ?? -1) + 1,
      },
    });
    return NextResponse.json(
      {
        id: region.id,
        name: region.name,
        parentId: region.parentId,
        sortOrder: region.sortOrder,
      },
      { status: 201 },
    );
  } catch (error) {
    return errorResponse(error);
  }
}
