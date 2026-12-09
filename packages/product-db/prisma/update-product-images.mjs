
import { PrismaClient } from "../generated/prisma/index.js";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const prisma = new PrismaClient();

const __dirname = path.dirname(
  fileURLToPath(import.meta.url)
);

const root = path.resolve(__dirname, "../../..");

const clientDir = path.join(
  root,
  "apps/client/public/products"
);

const adminDir = path.join(
  root,
  "apps/admin/public/products"
);

const extensions = [
  ".webp",
  ".png",
  ".jpg",
  ".jpeg",
];

const isPlaceholder = (image) => {
  return (
    !image ||
    /vietstyle-.*\.svg/i.test(image) ||
    image.includes("cloudinary.com/demo")
  );
};

async function main() {
  console.log("Starting product image update...");

  const products = await prisma.product.findMany({
    orderBy: {
      id: "asc",
    },
  });

  let updatedProducts = 0;
  let updatedImages = 0;
  let missingImages = 0;

  for (const product of products) {
    const images = {
      ...(product.images || {}),
    };

    let changed = false;
    let productUpdatedImages = 0;

    for (const color of product.colors) {
      const currentImage = images[color];

      // Keep existing real images
      if (!isPlaceholder(currentImage)) {
        continue;
      }

      // Prevent invalid folder or file names
      if (!/^[a-zA-Z0-9_-]+$/.test(color)) {
        console.log(
          `SKIP: Invalid color ${color}`
        );
        continue;
      }

      let selectedFile = null;

      for (const extension of extensions) {
        const fileName = `${color}${extension}`;

        const filePath = path.join(
          clientDir,
          String(product.id),
          fileName
        );

        if (
          fs.existsSync(filePath) &&
          fs.statSync(filePath).isFile() &&
          fs.statSync(filePath).size > 0
        ) {
          selectedFile = fileName;
          break;
        }
      }

      if (!selectedFile) {
        console.log(
          `MISSING: ${product.id} - ${product.name} - ${color}`
        );

        missingImages++;
        continue;
      }

      const source = path.join(
        clientDir,
        String(product.id),
        selectedFile
      );

      const destinationDir = path.join(
        adminDir,
        String(product.id)
      );

      fs.mkdirSync(destinationDir, {
        recursive: true,
      });

      const destination = path.join(
        destinationDir,
        selectedFile
      );

      // Synchronize image with Admin
      fs.copyFileSync(source, destination);

      // Update image path
      images[color] =
        `/products/${product.id}/${selectedFile}`;

      changed = true;
      productUpdatedImages++;
    }

    if (changed) {
      await prisma.product.update({
        where: {
          id: product.id,
        },
        data: {
          images,
        },
      });

      updatedProducts++;
      updatedImages += productUpdatedImages;

      console.log(
        `UPDATED: ${product.id} - ${product.name}`
      );
    }
  }

  console.log("\n========== RESULT ==========");

  console.table({
    totalProducts: products.length,
    updatedProducts,
    updatedImages,
    missingImages,
  });

  console.log("Product image update completed.");
}

main()
  .catch((error) => {
    console.error("Update failed:", error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
