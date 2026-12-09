
import { PrismaClient } from "../generated/prisma/index.js";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const prisma = new PrismaClient();

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, "../../..");

const clientDir = path.join(root, "apps/client/public/products");
const adminDir = path.join(root, "apps/admin/public/products");

// ==================================================
// 1. DANH MỤC SẢN PHẨM
// ==================================================

const categories = [
  { name: "Áo thun", slug: "t-shirts" },
  { name: "Áo khoác", slug: "jackets" },
  { name: "Áo polo", slug: "polo-shirts" },
  { name: "Áo sơ mi", slug: "shirts" },
  { name: "Áo hoodie và áo nỉ", slug: "hoodies" },
  { name: "Áo len và cardigan", slug: "knitwear" },
  { name: "Quần jeans", slug: "jeans" },
  { name: "Quần dài", slug: "pants" },
  { name: "Quần short", slug: "shorts" },
  { name: "Váy đầm", slug: "dresses" },
];

// ==================================================
// 2. XỬ LÝ HÌNH ẢNH
// ==================================================

fs.mkdirSync(clientDir, { recursive: true });
fs.mkdirSync(adminDir, { recursive: true });

const imageFiles = fs.readdirSync(clientDir);

function getImage(stem, color) {
  const filename = stem
    ? imageFiles.find(
        (file) =>
          path.parse(file).name === stem &&
          /\.(png|jpg|jpeg|webp)$/i.test(file)
      )
    : undefined;

  if (filename) {
    const source = path.join(clientDir, filename);
    const destination = path.join(adminDir, filename);

    if (!fs.existsSync(destination)) {
      fs.copyFileSync(source, destination);
    }

    return `/products/${filename}`;
  }

  // Tạo ảnh placeholder khi chưa có ảnh thật.
  const placeholder = `vietstyle-${color}.svg`;

  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg"
         width="600" height="750"
         viewBox="0 0 600 750">
      <rect width="600" height="750" fill="#f3f4f6"/>
      <rect x="220" y="220" width="160" height="160"
            rx="20" fill="${color}"
            stroke="#999999"/>
      <text x="300" y="470" text-anchor="middle"
            font-size="36" font-family="Arial"
            fill="#222222">VIETSTYLE</text>
      <text x="300" y="515" text-anchor="middle"
            font-size="18" font-family="Arial"
            fill="#666666">PRODUCT IMAGE</text>
    </svg>
  `;

  for (const dir of [clientDir, adminDir]) {
    const target = path.join(dir, placeholder);

    if (!fs.existsSync(target)) {
      fs.writeFileSync(target, svg, "utf8");
    }
  }

  return `/products/${placeholder}`;
}

function createImages(colors, imageMap = {}) {
  return Object.fromEntries(
    colors.map((color) => [
      color,
      getImage(imageMap[color], color),
    ])
  );
}

const standardSizes = ["S", "M", "L", "XL", "XXL"];
const pantsSizes = ["28", "29", "30", "31", "32", "33", "34"];

function product(
  name,
  shortDescription,
  description,
  price,
  categorySlug,
  colors,
  sizes = standardSizes,
  imageMap = {}
) {
  return {
    name,
    shortDescription,
    description,
    price,
    categorySlug,
    colors,
    sizes,
    images: createImages(colors, imageMap),
  };
}

// ==================================================
// 3. DỮ LIỆU 24 SẢN PHẨM
// ==================================================

const products = [
  // ÁO THUN

  product(
    "Áo thun cotton dáng rộng",
    "Áo thun cotton mềm mại, thoáng mát.",
    "Thiết kế dáng rộng thoải mái, chất liệu cotton mềm mại, phù hợp mặc hằng ngày và dễ dàng phối cùng quần jeans hoặc quần short.",
    391000,
    "t-shirts",
    ["gray", "green", "purple"],
    standardSizes,
    { gray: "1g", green: "1gr", purple: "1p" }
  ),

  product(
    "Áo thun cổ tròn basic",
    "Áo thun cổ tròn phong cách tối giản.",
    "Thiết kế cổ tròn cổ điển, kiểu dáng đơn giản, dễ phối đồ. Phù hợp đi học, đi làm và các hoạt động thường ngày.",
    293000,
    "t-shirts",
    ["peachpuff", "beige"],
    standardSizes,
    { peachpuff: "4p", beige: "4w" }
  ),

  product(
    "Áo thun dài tay",
    "Áo thun dài tay mềm mại.",
    "Chất liệu mềm mại, thiết kế dài tay phù hợp thời tiết mát mẻ. Có thể mặc riêng hoặc phối cùng áo khoác.",
    391000,
    "t-shirts",
    ["white", "black", "gray"]
  ),

  // ÁO HOODIE VÀ ÁO NỈ

  product(
    "Áo hoodie nỉ kẻ sọc",
    "Áo hoodie nỉ phong cách trẻ trung.",
    "Thiết kế có mũ, chất liệu nỉ mềm mại, họa tiết kẻ sọc tạo điểm nhấn cho trang phục thường ngày.",
    784000,
    "hoodies",
    ["gray", "green"],
    standardSizes,
    { gray: "2g", green: "2gr" }
  ),

  product(
    "Áo hoodie phối màu",
    "Áo hoodie phối màu năng động.",
    "Thiết kế phối màu hiện đại, dáng rộng thoải mái, phù hợp phong cách thời trang đường phố.",
    784000,
    "hoodies",
    ["brown", "blue", "green"],
    standardSizes,
    { brown: "3b", blue: "3bl", green: "3gr" }
  ),

  // ÁO KHOÁC

  product(
    "Áo khoác parka có mũ",
    "Áo khoác có mũ phong cách năng động.",
    "Thiết kế khóa kéo tiện lợi, có mũ và túi bên hông. Phù hợp các hoạt động ngoài trời và thời tiết mát mẻ.",
    980000,
    "jackets",
    ["black", "orange", "red"],
    standardSizes,
    { black: "5bl", orange: "5o", red: "5r" }
  ),

  product(
    "Áo khoác sơ mi casual",
    "Áo khoác sơ mi phong cách tối giản.",
    "Thiết kế kết hợp giữa áo sơ mi và áo khoác nhẹ, dễ phối cùng áo thun và quần dài.",
    784000,
    "jackets",
    ["blue", "teal"],
    standardSizes,
    { blue: "8b", teal: "8gr" }
  ),

  product(
    "Áo khoác denim Trucker",
    "Áo khoác denim kiểu dáng cổ điển.",
    "Chất liệu denim đứng form, thiết kế nút cài phía trước và túi ngực tiện dụng.",
    1275000,
    "jackets",
    ["blue", "black"]
  ),

  // ÁO POLO

  product(
    "Áo polo vải Pique",
    "Áo polo thanh lịch, dễ phối đồ.",
    "Chất liệu vải Pique có bề mặt thoáng, thiết kế cổ bẻ lịch sự, phù hợp đi học, đi làm và đi chơi.",
    588000,
    "polo-shirts",
    ["white", "navy", "black", "beige"]
  ),

  product(
    "Áo polo cổ kéo khóa",
    "Áo polo khóa kéo hiện đại.",
    "Thiết kế cổ áo có khóa kéo tạo điểm nhấn, kiểu dáng gọn gàng và dễ phối trang phục.",
    588000,
    "polo-shirts",
    ["black", "gray", "navy"]
  ),

  // ÁO SƠ MI

  product(
    "Áo sơ mi vải mềm",
    "Áo sơ mi thanh lịch, mềm mại.",
    "Thiết kế cổ bẻ và hàng nút phía trước, chất liệu mềm mại mang lại cảm giác thoải mái khi mặc.",
    784000,
    "shirts",
    ["white", "lightblue", "pink"]
  ),

  product(
    "Áo sơ mi linen dáng rộng",
    "Áo sơ mi linen phong cách tự nhiên.",
    "Thiết kế dáng rộng thoải mái, phù hợp thời tiết mùa hè và phong cách thời trang tối giản.",
    784000,
    "shirts",
    ["white", "beige", "lightblue"]
  ),

  // ÁO LEN VÀ CARDIGAN

  product(
    "Áo len cotton mềm",
    "Áo len mềm mại, dễ phối đồ.",
    "Thiết kế đơn giản, chất liệu mềm mại, phù hợp mặc trong thời tiết se lạnh.",
    686000,
    "knitwear",
    ["beige", "gray", "navy"]
  ),

  product(
    "Áo cardigan cổ tròn",
    "Áo cardigan thanh lịch.",
    "Thiết kế cổ tròn và hàng nút phía trước, dễ kết hợp với áo thun, sơ mi hoặc váy.",
    588000,
    "knitwear",
    ["white", "pink", "black", "beige"]
  ),

  product(
    "Áo len cổ tròn dáng relax",
    "Áo len dáng rộng thoải mái.",
    "Thiết kế cổ tròn, form relax mang lại cảm giác dễ chịu và phù hợp phong cách thường ngày.",
    686000,
    "knitwear",
    ["gray", "brown", "cream"]
      .map((color) => color === "cream" ? "ivory" : color)
  ),

  // QUẦN JEANS

  product(
    "Quần jeans baggy ống cong",
    "Quần jeans dáng rộng hiện đại.",
    "Thiết kế ống cong, phần hông rộng rãi tạo sự thoải mái khi vận động và dễ phối cùng áo thun.",
    980000,
    "jeans",
    ["blue", "lightblue", "black"],
    pantsSizes
  ),

  product(
    "Quần jeans ống đứng",
    "Quần jeans ống đứng cổ điển.",
    "Kiểu dáng ống đứng, chất liệu denim, phù hợp nhiều phong cách trang phục thường ngày.",
    980000,
    "jeans",
    ["blue", "navy", "black"],
    pantsSizes
  ),

  // QUẦN DÀI

  product(
    "Quần dài linen dáng relax",
    "Quần dài thoải mái, phong cách tối giản.",
    "Thiết kế dáng relax rộng rãi, phù hợp thời tiết mùa hè và các hoạt động thường ngày.",
    784000,
    "pants",
    ["beige", "white", "black"]
  ),

  product(
    "Quần dài jersey ống cong",
    "Quần dài jersey mềm mại.",
    "Thiết kế ống cong hiện đại, chất liệu mềm mại mang lại cảm giác thoải mái khi di chuyển.",
    784000,
    "pants",
    ["gray", "black", "brown"]
  ),

  product(
    "Quần nỉ ống suông",
    "Quần nỉ ống suông năng động.",
    "Thiết kế cạp chun tiện lợi, dáng ống suông rộng rãi, phù hợp mặc ở nhà hoặc đi chơi.",
    784000,
    "pants",
    ["gray", "black", "navy"]
  ),

  // QUẦN SHORT

  product(
    "Quần shorts thể thao",
    "Quần short thể thao nhẹ nhàng.",
    "Thiết kế năng động, cạp chun thoải mái, phù hợp tập luyện và các hoạt động ngoài trời.",
    391000,
    "shorts",
    ["black", "gray", "navy"]
  ),

  product(
    "Quần shorts casual",
    "Quần short phong cách thường ngày.",
    "Kiểu dáng đơn giản, dễ phối với áo thun và áo polo, phù hợp đi chơi và du lịch.",
    588000,
    "shorts",
    ["beige", "black", "olive"]
  ),

  // VÁY ĐẦM

  product(
    "Đầm dáng chữ A",
    "Đầm chữ A thanh lịch, nữ tính.",
    "Thiết kế dáng chữ A nhẹ nhàng, dễ mặc, phù hợp đi học, đi làm hoặc đi chơi.",
    784000,
    "dresses",
    ["black", "beige", "pink"],
    ["XS", "S", "M", "L", "XL"]
  ),

  product(
    "Chân váy midi xếp ly",
    "Chân váy midi phong cách thanh lịch.",
    "Thiết kế xếp ly tạo độ rủ tự nhiên, dễ kết hợp với áo sơ mi, áo thun và cardigan.",
    588000,
    "dresses",
    ["black", "beige", "gray"],
    ["XS", "S", "M", "L", "XL"]
  ),
];

// ==================================================
// 4. THÊM DỮ LIỆU VÀO POSTGRESQL
// ==================================================

async function main() {
  console.log("========================================");
  console.log("VIETSTYLE - PRODUCT DATA SEED");
  console.log("========================================");

  await prisma.$connect();

  console.log("Ket noi PostgreSQL thanh cong.");

  const result = await prisma.$transaction(
    async (tx) => {
      let createdCategories = 0;
      let createdProducts = 0;
      let skippedProducts = 0;

      for (const category of categories) {
        const existing = await tx.category.findUnique({
          where: { slug: category.slug },
        });

        if (!existing) {
          await tx.category.create({
            data: category,
          });

          createdCategories++;

          console.log(`[CATEGORY] Added: ${category.name}`);
        }
      }

      for (const item of products) {
        const existing = await tx.product.findFirst({
          where: {
            name: item.name,
            categorySlug: item.categorySlug,
          },
        });

        if (existing) {
          skippedProducts++;

          console.log(`[SKIP] ${item.name}`);

          continue;
        }

        const created = await tx.product.create({
          data: item,
        });

        createdProducts++;

        console.log(
          `[PRODUCT] Added ID ${created.id}: ${created.name}`
        );
      }

      return {
        createdCategories,
        createdProducts,
        skippedProducts,
      };
    },
    {
      maxWait: 10000,
      timeout: 60000,
    }
  );

  const totalProducts = await prisma.product.count();
  const totalCategories = await prisma.category.count();

  console.log("========================================");
  console.log("SEED COMPLETED");
  console.log("========================================");

  console.table({
    newCategories: result.createdCategories,
    newProducts: result.createdProducts,
    skippedProducts: result.skippedProducts,
    totalProducts,
    totalCategories,
  });
}

main()
  .catch((error) => {
    console.error("SEED FAILED:", error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
