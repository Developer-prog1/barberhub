import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import {
  ApiError,
  errorResponse,
  readJson,
  requireAdmin,
} from "@/lib/auth/api";
import {
  DEFAULT_NEW_SERVICE_MINUTES,
  DEFAULT_NEW_SERVICE_PRICE_DRAM,
} from "@/lib/constants";
import { serviceSlugify } from "@/lib/slug";
import { serviceCreateSchema } from "@/lib/validation";

export async function POST(request: Request): Promise<NextResponse> {
  try {
    await requireAdmin();
    const parsed = serviceCreateSchema.safeParse(await readJson(request));
    if (!parsed.success) throw new ApiError(422, "validation_failed");

    const existing = await prisma.serviceCatalog.findUnique({
      where: { name: parsed.data.name },
      select: { id: true },
    });
    if (existing) throw new ApiError(409, "service_exists");

    const last = await prisma.serviceCatalog.findFirst({
      orderBy: { sortOrder: "desc" },
      select: { sortOrder: true },
    });

    let slug = serviceSlugify(parsed.data.name);
    while (await prisma.serviceCatalog.findUnique({ where: { slug } })) {
      slug = serviceSlugify(parsed.data.name);
    }

    const service = await prisma.serviceCatalog.create({
      data: {
        name: parsed.data.name,
        slug,
        sortOrder: (last?.sortOrder ?? -1) + 1,
        defaultMinutes: DEFAULT_NEW_SERVICE_MINUTES,
        defaultPriceDram: DEFAULT_NEW_SERVICE_PRICE_DRAM,
      },
    });

    return NextResponse.json(
      {
        id: service.id,
        slug: service.slug,
        name: service.name,
        sortOrder: service.sortOrder,
        defaultMinutes: service.defaultMinutes,
        defaultPriceDram: service.defaultPriceDram,
      },
      { status: 201 },
    );
  } catch (error) {
    return errorResponse(error);
  }
}
