
import { Hono } from "hono";
import stripe from "../utils/stripe";
import { shouldBeUser } from "../middleware/authMiddleware";
import type { CartItemsType } from "@repo/types";

const sessionRoute = new Hono();

// Cấu hình URL các service
const CLIENT_URL = (
  process.env.CLIENT_URL || "http://localhost:3002"
).replace(/\/+$/, "");

const PRODUCT_SERVICE_URL = (
  process.env.PRODUCT_SERVICE_URL ||
  "http://127.0.0.1:8000"
).replace(/\/+$/, "");

// Cấu hình thanh toán
const CURRENCY = "vnd";
const MAX_QUANTITY = 99;
const MAX_CART_ITEMS = 100;

interface CheckoutProduct {
  id: number;
  name: string;
  price: number;
  sizes?: string[];
  colors?: string[];
}

// Lấy thông tin sản phẩm từ Product Service
const getProductById = async (
  productId: number
): Promise<CheckoutProduct> => {
  const response = await fetch(
    `${PRODUCT_SERVICE_URL}/products/${productId}`,
    {
      method: "GET",
      headers: {
        Accept: "application/json",
      },
      signal: AbortSignal.timeout(10000),
    }
  );

  if (!response.ok) {
    throw new Error(
      `Không thể lấy sản phẩm có ID ${productId}.`
    );
  }

  const product =
    (await response.json()) as CheckoutProduct;

  if (
    !product ||
    product.id !== productId ||
    typeof product.name !== "string" ||
    !product.name.trim() ||
    !Number.isSafeInteger(product.price) ||
    product.price <= 0
  ) {
    throw new Error(
      `Thông tin sản phẩm ${productId} không hợp lệ.`
    );
  }

  return product;
};

// API tạo phiên thanh toán
sessionRoute.post(
  "/create-checkout-session",
  shouldBeUser,
  async (c) => {
    try {
      const userId = c.get("userId");

      if (!userId) {
        return c.json(
          {
            success: false,
            error: "Vui lòng đăng nhập để thanh toán.",
          },
          401
        );
      }

      let body: { cart?: CartItemsType };

      try {
        body = await c.req.json();
      } catch {
        return c.json(
          {
            success: false,
            error: "Dữ liệu yêu cầu không hợp lệ.",
          },
          400
        );
      }

      const cart = body?.cart;

      if (!Array.isArray(cart) || cart.length === 0) {
        return c.json(
          {
            success: false,
            error: "Giỏ hàng đang trống.",
          },
          400
        );
      }

      if (cart.length > MAX_CART_ITEMS) {
        return c.json(
          {
            success: false,
            error: "Giỏ hàng vượt quá số mặt hàng cho phép.",
          },
          400
        );
      }

      // Kiểm tra sản phẩm và số lượng
      for (const item of cart) {
        if (
          !item ||
          !Number.isSafeInteger(item.id) ||
          item.id <= 0 ||
          !Number.isSafeInteger(item.quantity) ||
          item.quantity <= 0 ||
          item.quantity > MAX_QUANTITY
        ) {
          return c.json(
            {
              success: false,
              error: "Sản phẩm hoặc số lượng không hợp lệ.",
            },
            400
          );
        }
      }

      console.log(
        `[Payment] Creating checkout for ${cart.length} items`
      );

      // Lấy giá chính xác từ database
      const lineItems = await Promise.all(
        cart.map(async (item) => {
          const product = await getProductById(item.id);

          return {
            price_data: {
              currency: CURRENCY,

              product_data: {
                name: product.name,

                metadata: {
                  productId: String(product.id),
                },
              },

              // VND không nhân thêm 100
              unit_amount: product.price,
            },

            quantity: item.quantity,
          };
        })
      );

      // Tính tổng tiền đơn hàng
      const totalAmount = lineItems.reduce(
        (total, item) =>
          total +
          item.price_data.unit_amount * item.quantity,
        0
      );

      if (
        !Number.isSafeInteger(totalAmount) ||
        totalAmount <= 0
      ) {
        return c.json(
          {
            success: false,
            error: "Tổng tiền thanh toán không hợp lệ.",
          },
          400
        );
      }

      console.log(
        `[Payment] Total amount: ${totalAmount} VND`
      );

      // Tạo phiên thanh toán Stripe
      const session =
        await stripe.checkout.sessions.create({
          line_items: lineItems,

          client_reference_id: userId,

          mode: "payment",

          ui_mode: "custom",

          return_url:
            `${CLIENT_URL}/return?session_id={CHECKOUT_SESSION_ID}`,

          metadata: {
            userId: userId,
          },
        });

      if (!session.client_secret) {
        return c.json(
          {
            success: false,
            error: "Không thể khởi tạo phiên thanh toán.",
          },
          500
        );
      }

      console.log(
        `[Payment] Checkout session created: ${session.id}`
      );

      return c.json({
        success: true,
        checkoutSessionClientSecret:
          session.client_secret,
      });
    } catch (error) {
      console.error(
        "[Payment] Checkout creation failed:",
        error
      );

      return c.json(
        {
          success: false,
          error:
            "Không thể tạo phiên thanh toán. Vui lòng thử lại.",
        },
        500
      );
    }
  }
);

// API kiểm tra trạng thái thanh toán
sessionRoute.get(
  "/:session_id",
  shouldBeUser,
  async (c) => {
    try {
      const userId = c.get("userId");
      const { session_id } = c.req.param();

      if (!userId) {
        return c.json(
          {
            success: false,
            error: "Vui lòng đăng nhập.",
          },
          401
        );
      }

      if (
        !session_id ||
        !session_id.startsWith("cs_")
      ) {
        return c.json(
          {
            success: false,
            error: "Mã phiên thanh toán không hợp lệ.",
          },
          400
        );
      }

      const session =
        await stripe.checkout.sessions.retrieve(
          session_id
        );

      // Kiểm tra quyền sở hữu phiên thanh toán
      if (session.client_reference_id !== userId) {
        return c.json(
          {
            success: false,
            error: "Không tìm thấy phiên thanh toán.",
          },
          404
        );
      }

      return c.json({
        success: true,
        status: session.status,
        paymentStatus: session.payment_status,
        amountTotal: session.amount_total,
        currency: session.currency,
      });
    } catch (error) {
      console.error(
        "[Payment] Session retrieval failed:",
        error
      );

      if (
        typeof error === "object" &&
        error !== null &&
        "code" in error &&
        error.code === "resource_missing"
      ) {
        return c.json(
          {
            success: false,
            error: "Không tìm thấy phiên thanh toán.",
          },
          404
        );
      }

      return c.json(
        {
          success: false,
          error:
            "Không thể kiểm tra trạng thái thanh toán.",
        },
        500
      );
    }
  }
);

export default sessionRoute;
