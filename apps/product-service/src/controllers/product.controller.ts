
import { Request, Response } from "express";
import { prisma, Prisma } from "@repo/product-db";
import { producer } from "../utils/kafka";
import { StripeProductType } from "@repo/types";

// Kiểm tra ID sản phẩm
const isValidId = (id: number): boolean => {
  return Number.isSafeInteger(id) && id > 0;
};

// Kiểm tra giá sản phẩm
const isValidPrice = (price: unknown): boolean => {
  return (
    typeof price === "number" &&
    Number.isSafeInteger(price) &&
    price > 0
  );
};

// Kiểm tra danh sách chuỗi
const isValidStringArray = (
  value: unknown
): value is string[] => {
  return (
    Array.isArray(value) &&
    value.length > 0 &&
    value.every(
      (item) =>
        typeof item === "string" &&
        item.trim().length > 0
    )
  );
};

// Kiểm tra hình ảnh theo màu sắc
const validateImages = (
  colors: string[],
  images: unknown
): boolean => {
  if (
    !images ||
    typeof images !== "object" ||
    Array.isArray(images)
  ) {
    return false;
  }

  const imageMap = images as Record<string, unknown>;

  return colors.every(
    (color) =>
      Object.prototype.hasOwnProperty.call(
        imageMap,
        color
      ) &&
      typeof imageMap[color] === "string" &&
      (imageMap[color] as string).trim().length > 0
  );
};

// Gửi sự kiện đồng bộ Stripe
const syncStripeProduct = async (
  product: {
    id: number;
    name: string;
    price: number;
  }
) => {
  const stripeProduct: StripeProductType = {
    id: product.id.toString(),
    name: product.name,
    price: product.price,
  };

  try {
    await producer.send("product.created", {
      value: stripeProduct,
    });

    return true;
  } catch (error) {
    console.error(
      "[Kafka] Lỗi đồng bộ sản phẩm:",
      error
    );

    return false;
  }
};

// ==================================================
// 1. TẠO SẢN PHẨM
// ==================================================

export const createProduct = async (
  req: Request,
  res: Response
) => {
  try {
    const data = req.body as Prisma.ProductCreateInput;

    if (!data || typeof data !== "object") {
      return res.status(400).json({
        message: "Dữ liệu sản phẩm không hợp lệ.",
      });
    }

    if (
      typeof data.name !== "string" ||
      !data.name.trim()
    ) {
      return res.status(400).json({
        message: "Vui lòng nhập tên sản phẩm.",
      });
    }

    if (!isValidPrice(data.price)) {
      return res.status(400).json({
        message: "Giá sản phẩm không hợp lệ.",
      });
    }

    if (!isValidStringArray(data.colors)) {
      return res.status(400).json({
        message: "Vui lòng chọn màu sắc sản phẩm.",
      });
    }

    if (!isValidStringArray(data.sizes)) {
      return res.status(400).json({
        message: "Vui lòng chọn kích thước sản phẩm.",
      });
    }

    if (!validateImages(data.colors, data.images)) {
      return res.status(400).json({
        message: "Thiếu hình ảnh tương ứng với màu sắc.",
      });
    }

    // Lưu sản phẩm vào database
    const product = await prisma.product.create({
      data: {
        ...data,
        name: data.name.trim(),
      },
    });

    // Đồng bộ sản phẩm lên Stripe
    const eventPublished =
      await syncStripeProduct(product);

    if (!eventPublished) {
      console.warn(
        `[Product] Sản phẩm ${product.id} đã lưu nhưng chưa gửi được sự kiện đồng bộ Stripe.`
      );
    }

    return res.status(201).json(product);
  } catch (error) {
    console.error("[Product] Lỗi tạo sản phẩm:", error);

    if (
      error instanceof
      Prisma.PrismaClientValidationError
    ) {
      return res.status(400).json({
        message: "Dữ liệu sản phẩm không hợp lệ.",
      });
    }

    if (
      error instanceof
      Prisma.PrismaClientKnownRequestError
    ) {
      if (error.code === "P2002") {
        return res.status(409).json({
          message: "Dữ liệu sản phẩm đã tồn tại.",
        });
      }

      if (
        error.code === "P2003" ||
        error.code === "P2025"
      ) {
        return res.status(400).json({
          message: "Danh mục hoặc dữ liệu liên kết không hợp lệ.",
        });
      }
    }

    return res.status(500).json({
      message: "Không thể tạo sản phẩm.",
    });
  }
};

// ==================================================
// 2. CẬP NHẬT SẢN PHẨM
// ==================================================

export const updateProduct = async (
  req: Request,
  res: Response
) => {
  try {
    const id = Number(req.params.id);

    if (!isValidId(id)) {
      return res.status(400).json({
        message: "ID sản phẩm không hợp lệ.",
      });
    }

    const existingProduct =
      await prisma.product.findUnique({
        where: { id },
      });

    if (!existingProduct) {
      return res.status(404).json({
        message: "Không tìm thấy sản phẩm.",
      });
    }

    const data = req.body;

    if (
      !data ||
      typeof data !== "object" ||
      Array.isArray(data)
    ) {
      return res.status(400).json({
        message: "Dữ liệu cập nhật không hợp lệ.",
      });
    }

    if (
      data.price !== undefined &&
      !isValidPrice(data.price)
    ) {
      return res.status(400).json({
        message: "Giá sản phẩm không hợp lệ.",
      });
    }

    if (
      data.name !== undefined &&
      (
        typeof data.name !== "string" ||
        !data.name.trim()
      )
    ) {
      return res.status(400).json({
        message: "Tên sản phẩm không hợp lệ.",
      });
    }

    const colors =
      data.colors ?? existingProduct.colors;

    const sizes =
      data.sizes ?? existingProduct.sizes;

    const images =
      data.images ?? existingProduct.images;

    if (!isValidStringArray(colors)) {
      return res.status(400).json({
        message: "Màu sắc sản phẩm không hợp lệ.",
      });
    }

    if (!isValidStringArray(sizes)) {
      return res.status(400).json({
        message: "Kích thước sản phẩm không hợp lệ.",
      });
    }

    if (!validateImages(colors, images)) {
      return res.status(400).json({
        message: "Thiếu hình ảnh tương ứng với màu sắc.",
      });
    }

    // Chỉ cho phép cập nhật các trường cần thiết
    const updateData: Prisma.ProductUpdateInput = {
      ...(data.name !== undefined && {
        name: data.name.trim(),
      }),

      ...(data.shortDescription !== undefined && {
        shortDescription: data.shortDescription,
      }),

      ...(data.description !== undefined && {
        description: data.description,
      }),

      ...(data.price !== undefined && {
        price: data.price,
      }),

      ...(data.sizes !== undefined && {
        sizes: data.sizes,
      }),

      ...(data.colors !== undefined && {
        colors: data.colors,
      }),

      ...(data.images !== undefined && {
        images: data.images,
      }),

      ...(data.category !== undefined && {
        category: data.category,
      }),
    };

    const updatedProduct =
      await prisma.product.update({
        where: { id },
        data: updateData,
      });

    // Đồng bộ khi tên hoặc giá thay đổi
    if (
      existingProduct.price !== updatedProduct.price ||
      existingProduct.name !== updatedProduct.name
    ) {
      const eventPublished =
        await syncStripeProduct(updatedProduct);

      if (!eventPublished) {
        console.warn(
          `[Product] Sản phẩm ${id} chưa gửi được sự kiện đồng bộ Stripe.`
        );
      }
    }

    return res.status(200).json(updatedProduct);
  } catch (error) {
    console.error(
      "[Product] Lỗi cập nhật sản phẩm:",
      error
    );

    if (
      error instanceof
      Prisma.PrismaClientValidationError
    ) {
      return res.status(400).json({
        message: "Dữ liệu cập nhật không hợp lệ.",
      });
    }

    if (
      error instanceof
      Prisma.PrismaClientKnownRequestError
    ) {
      if (error.code === "P2025") {
        return res.status(404).json({
          message: "Không tìm thấy sản phẩm hoặc dữ liệu liên kết.",
        });
      }

      if (error.code === "P2003") {
        return res.status(400).json({
          message: "Dữ liệu liên kết không hợp lệ.",
        });
      }
    }

    return res.status(500).json({
      message: "Không thể cập nhật sản phẩm.",
    });
  }
};

// ==================================================
// 3. XÓA SẢN PHẨM
// ==================================================

export const deleteProduct = async (
  req: Request,
  res: Response
) => {
  try {
    const id = Number(req.params.id);

    if (!isValidId(id)) {
      return res.status(400).json({
        message: "ID sản phẩm không hợp lệ.",
      });
    }

    const existingProduct =
      await prisma.product.findUnique({
        where: { id },
      });

    if (!existingProduct) {
      return res.status(404).json({
        message: "Không tìm thấy sản phẩm.",
      });
    }

    const deletedProduct =
      await prisma.product.delete({
        where: { id },
      });

    // Gửi sự kiện xóa sản phẩm đến Payment Service
    try {
      await producer.send("product.deleted", {
        value: id,
      });
    } catch (error) {
      console.error(
        "[Kafka] Lỗi gửi sự kiện xóa sản phẩm:",
        error
      );
    }

    return res.status(200).json(deletedProduct);
  } catch (error) {
    console.error("[Product] Lỗi xóa sản phẩm:", error);

    if (
      error instanceof
      Prisma.PrismaClientKnownRequestError
    ) {
      if (error.code === "P2025") {
        return res.status(404).json({
          message: "Không tìm thấy sản phẩm.",
        });
      }

      if (error.code === "P2003") {
        return res.status(409).json({
          message: "Không thể xóa sản phẩm đang có dữ liệu liên kết.",
        });
      }
    }

    return res.status(500).json({
      message: "Không thể xóa sản phẩm.",
    });
  }
};

// ==================================================
// 4. LẤY DANH SÁCH SẢN PHẨM
// ==================================================

export const getProducts = async (
  req: Request,
  res: Response
) => {
  try {
    const { sort, category, search, limit } = req.query;

    let orderBy: Prisma.ProductOrderByWithRelationInput;

    switch (sort) {
      case "asc":
        orderBy = { price: "asc" };
        break;

      case "desc":
        orderBy = { price: "desc" };
        break;

      case "oldest":
        orderBy = { createdAt: "asc" };
        break;

      default:
        orderBy = { createdAt: "desc" };
        break;
    }

    let take: number | undefined;

    if (limit !== undefined) {
      if (
        typeof limit !== "string" ||
        !Number.isSafeInteger(Number(limit)) ||
        Number(limit) <= 0 ||
        Number(limit) > 100
      ) {
        return res.status(400).json({
          message: "Giới hạn sản phẩm phải từ 1 đến 100.",
        });
      }

      take = Number(limit);
    }

    const where: Prisma.ProductWhereInput = {};

    // Lọc theo danh mục
    if (
      typeof category === "string" &&
      category.trim() &&
      category !== "all"
    ) {
      where.category = {
        slug: category.trim(),
      };
    }

    // Tìm kiếm theo tên sản phẩm
    if (
      typeof search === "string" &&
      search.trim()
    ) {
      where.name = {
        contains: search.trim(),
        mode: "insensitive",
      };
    }

    const products = await prisma.product.findMany({
      where,
      orderBy,
      take,
    });

    return res.status(200).json(products);
  } catch (error) {
    console.error(
      "[Product] Lỗi lấy danh sách sản phẩm:",
      error
    );

    return res.status(500).json({
      message: "Không thể lấy danh sách sản phẩm.",
    });
  }
};

// ==================================================
// 5. LẤY CHI TIẾT SẢN PHẨM
// ==================================================

export const getProduct = async (
  req: Request,
  res: Response
) => {
  try {
    const id = Number(req.params.id);

    if (!isValidId(id)) {
      return res.status(400).json({
        message: "ID sản phẩm không hợp lệ.",
      });
    }

    const product = await prisma.product.findUnique({
      where: { id },
    });

    if (!product) {
      return res.status(404).json({
        message: "Không tìm thấy sản phẩm.",
      });
    }

    return res.status(200).json(product);
  } catch (error) {
    console.error(
      "[Product] Lỗi lấy chi tiết sản phẩm:",
      error
    );

    return res.status(500).json({
      message: "Không thể lấy thông tin sản phẩm.",
    });
  }
};
