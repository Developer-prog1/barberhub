import { PrismaClient } from "@prisma/client";
import { DEFAULT_REGION_TREE } from "../src/lib/constants";

const prisma = new PrismaClient();

/** Idempotently seeds / upgrades the 2-level region tree. */
async function main(): Promise<void> {
  for (const [sortOrder, node] of DEFAULT_REGION_TREE.entries()) {
    let marz = await prisma.region.findFirst({
      where: { name: node.name, parentId: null },
    });
    if (!marz) {
      marz = await prisma.region.create({
        data: { name: node.name, sortOrder, parentId: null },
      });
      console.log(`Created marz: ${node.name}`);
    }

    const children = node.children ?? [];
    for (const [childOrder, childName] of children.entries()) {
      const existing = await prisma.region.findFirst({
        where: { name: childName, parentId: marz.id },
      });
      if (existing) continue;
      await prisma.region.create({
        data: {
          name: childName,
          parentId: marz.id,
          sortOrder: childOrder,
        },
      });
      console.log(`  + district: ${childName}`);
    }

    if (children.length === 0) continue;

    const defaultDistrict =
      node.name === "Երևան" && children.includes("Կենտրոն")
        ? "Կենտրոն"
        : children[0];
    const migrated = await prisma.barberShop.updateMany({
      where: { district: node.name },
      data: { district: defaultDistrict },
    });
    if (migrated.count > 0) {
      console.log(
        `Migrated ${migrated.count} shop(s) from ${node.name} → ${defaultDistrict}`,
      );
    }
  }
  console.log("Regions tree ensured.");
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
