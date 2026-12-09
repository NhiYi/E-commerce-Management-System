
import { StripeProductType } from "@repo/types";
import stripe from "./stripe";

// Đơn vị tiền tệ sử dụng trong hệ thống
const CURRENCY = "vnd";

// Kiểm tra giá sản phẩm
const validatePrice = (price: number): void => {
  if (!Number.isSafeInteger(price) || price <= 0) {
    throw new Error(
      "Giá sản phẩm phải là số nguyên dương hợp lệ."
    );
  }
};

// Tạo hoặc cập nhật sản phẩm trên Stripe
export const createStripeProduct = async (
  item: StripeProductType
) => {
  try {
    const productId = String(item.id);
    const productName = item.name.trim();

    validatePrice(item.price);

    if (!productId || !productName) {
      throw new Error(
        "Thông tin sản phẩm không hợp lệ."
      );
    }

    // Kiểm tra sản phẩm đã tồn tại hay chưa
    const existingProduct = await stripe.products
      .retrieve(productId)
      .catch((error) => {
        if (error?.code === "resource_missing") {
          return null;
        }

        throw error;
      });

    // Nếu sản phẩm đã tồn tại
    if (existingProduct) {
      const currentPriceId =
        typeof existingProduct.default_price === "string"
          ? existingProduct.default_price
          : existingProduct.default_price?.id;

      // Kiểm tra giá hiện tại
      if (currentPriceId) {
        const currentPrice =
          await stripe.prices.retrieve(currentPriceId);

        // Nếu giá và đơn vị tiền tệ không thay đổi
        if (
          currentPrice.unit_amount === item.price &&
          currentPrice.currency === CURRENCY &&
          currentPrice.active
        ) {
          return await stripe.products.update(
            productId,
            {
              name: productName,
              active: true,
            }
          );
        }
      }

      // Tạo Price mới nếu giá thay đổi
      const newPrice = await stripe.prices.create({
        product: productId,
        currency: CURRENCY,
        unit_amount: item.price,
      });

      // Cập nhật giá mặc định của sản phẩm
      const updatedProduct =
        await stripe.products.update(productId, {
          name: productName,
          active: true,
          default_price: newPrice.id,
        });

      console.log(
        `[Stripe] Đã cập nhật sản phẩm: ${productId}`
      );

      return updatedProduct;
    }

    // Tạo sản phẩm mới
    const product = await stripe.products.create({
      id: productId,
      name: productName,
      active: true,
      default_price_data: {
        currency: CURRENCY,
        unit_amount: item.price,
      },
    });

    console.log(
      `[Stripe] Đã tạo sản phẩm: ${productId}`
    );

    return product;
  } catch (error) {
    console.error(
      "[Stripe] Lỗi tạo hoặc cập nhật sản phẩm:",
      error
    );

    throw error;
  }
};

// Lấy giá mặc định hiện tại của sản phẩm
export const getStripeProductPrice = async (
  productId: number
): Promise<number> => {
  try {
    const product = await stripe.products.retrieve(
      String(productId),
      {
        expand: ["default_price"],
      }
    );

    if (!product.active) {
      throw new Error(
        "Sản phẩm đã ngừng hoạt động."
      );
    }

    const defaultPrice = product.default_price;

    if (!defaultPrice) {
      throw new Error(
        "Không tìm thấy giá sản phẩm trên Stripe."
      );
    }

    const price =
      typeof defaultPrice === "string"
        ? await stripe.prices.retrieve(defaultPrice)
        : defaultPrice;

    if (!price.active) {
      throw new Error(
        "Giá sản phẩm đã ngừng hoạt động."
      );
    }

    if (price.currency !== CURRENCY) {
      throw new Error(
        "Đơn vị tiền tệ sản phẩm không phải VNĐ."
      );
    }

    if (price.unit_amount === null) {
      throw new Error(
        "Giá sản phẩm không hợp lệ."
      );
    }

    validatePrice(price.unit_amount);

    return price.unit_amount;
  } catch (error) {
    console.error(
      "[Stripe] Lỗi lấy giá sản phẩm:",
      error
    );

    throw error;
  }
};

// Ngừng hoạt động sản phẩm trên Stripe
export const deleteStripeProduct = async (
  productId: number
) => {
  try {
    const product = await stripe.products.update(
      String(productId),
      {
        active: false,
      }
    );

    console.log(
      `[Stripe] Đã ngừng hoạt động sản phẩm: ${productId}`
    );

    return product;
  } catch (error) {
    console.error(
      "[Stripe] Lỗi ngừng hoạt động sản phẩm:",
      error
    );

    throw error;
  }
};
