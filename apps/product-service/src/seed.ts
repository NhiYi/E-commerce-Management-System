import { prisma } from "@repo/product-db";

const img = "https://res.cloudinary.com/demo/image/upload/sample.jpg";

const categories = [
  { name: "Áo thun", slug: "t-shirts" },
  { name: "Giày dép", slug: "shoes" },
  { name: "Phụ kiện", slug: "accessories" },
  { name: "Túi xách", slug: "bags" },
  { name: "Váy đầm", slug: "dresses" },
  { name: "Áo khoác", slug: "jackets" },
  { name: "Găng tay", slug: "gloves" },
];

const products = [
  {
    name: "Áo thun basic",
    shortDescription: "Áo thun cotton thoáng mát",
    description: "Áo thun cotton 100%, form rộng, dễ phối đồ.",
    price: 199000,
    sizes: ["S", "M", "L", "XL"],
    colors: ["white", "black"],
    images: { white: img, black: img },
    categorySlug: "t-shirts",
  },
  {
    name: "Áo thun oversize",
    shortDescription: "Áo thun form rộng phong cách",
    description: "Chất liệu cotton dày dặn, đứng form.",
    price: 249000,
    sizes: ["M", "L", "XL"],
    colors: ["beige"],
    images: { beige: img },
    categorySlug: "t-shirts",
  },
  {
    name: "Áo khoác denim",
    shortDescription: "Áo khoác jeans phong cách",
    description: "Áo khoác denim dày dặn, phù hợp mùa mát.",
    price: 459000,
    sizes: ["M", "L", "XL"],
    colors: ["blue"],
    images: { blue: img },
    categorySlug: "jackets",
  },
  {
    name: "Giày sneaker trắng",
    shortDescription: "Sneaker đơn giản dễ phối",
    description: "Giày sneaker đế cao su, êm chân.",
    price: 590000,
    sizes: ["39", "40", "41", "42"],
    colors: ["white"],
    images: { white: img },
    categorySlug: "shoes",
  },
  {
    name: "Túi tote vải",
    shortDescription: "Túi tote canvas tiện dụng",
    description: "Túi vải canvas bền, đựng được laptop 14 inch.",
    price: 179000,
    sizes: ["One size"],
    colors: ["black"],
    images: { black: img },
    categorySlug: "bags",
  },
  {
    name: "Găng tay len",
    shortDescription: "Găng tay len giữ ấm",
    description: "Găng tay len mềm, giữ ấm mùa lạnh.",
    price: 99000,
    sizes: ["One size"],
    colors: ["gray"],
    images: { gray: img },
    categorySlug: "gloves",
  },
];

async function main() {
  for (const c of categories) {
    await prisma.category.upsert({
      where: { slug: c.slug },
      update: {},
      create: c,
    });
  }

  const count = await prisma.product.count();
  if (count > 0) {
    console.log(`Đã có ${count} sản phẩm, bỏ qua để tránh trùng.`);
    return;
  }

  await prisma.product.createMany({ data: products });
  console.log("Seed xong!");
}

main()
  .catch((e) => console.error(e))
  .finally(() => prisma.$disconnect());