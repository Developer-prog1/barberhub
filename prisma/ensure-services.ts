import { PrismaClient } from "@prisma/client";
import { DEFAULT_SERVICE_CATALOG } from "../src/lib/constants";

const prisma = new PrismaClient();

/** Idempotently seeds default service catalog when the table is empty. */
async function main(): Promise<void> {
  const count = await prisma.serviceCatalog.count();
  if (count > 0) {
    console.log(`Services already exist (${count}). Skipping.`);
    return;
  }
  await prisma.serviceCatalog.createMany({
    data: DEFAULT_SERVICE_CATALOG.map((item, sortOrder) => ({
      slug: item.slug,
      name: item.name,
      sortOrder,
      defaultMinutes: item.defaultMinutes,
      defaultPriceDram: item.defaultPriceDram,
    })),
  });
  console.log(`Seeded ${DEFAULT_SERVICE_CATALOG.length} services.`);
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
