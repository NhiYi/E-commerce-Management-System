
import express, {
  NextFunction,
  Request,
  Response,
} from "express";

import cors from "cors";
import { clerkMiddleware } from "@clerk/express";

import { shouldBeUser } from "./middleware/authMiddleware.js";
import productRouter from "./routes/product.route";
import categoryRouter from "./routes/category.route";

import { consumer, producer } from "./utils/kafka.js";

// Khởi tạo Express
const app = express();

// Cấu hình cổng
const PORT = Number(process.env.PORT || 8000);

// Cấu hình địa chỉ Client và Admin
const allowedOrigins = [
  process.env.CLIENT_URL || "http://localhost:3002",
  process.env.ADMIN_URL || "http://localhost:3003",
];

// Cấu hình CORS
app.use(
  cors({
    origin: allowedOrigins,
    credentials: true,
  })
);

// Đọc dữ liệu JSON
app.use(express.json({ limit: "1mb" }));

// API kiểm tra trạng thái service
app.get("/health", (req: Request, res: Response) => {
  return res.status(200).json({
    status: "ok",
    service: "product-service",
    uptime: process.uptime(),
    timestamp: Date.now(),
  });
});

// Cấu hình Clerk Authentication
app.use(clerkMiddleware());

// API kiểm tra xác thực
app.get("/test", shouldBeUser, (req, res) => {
  return res.json({
    message: "Xác thực Product Service thành công.",
    userId: req.userId,
  });
});

// Đăng ký Router
app.use("/products", productRouter);
app.use("/categories", categoryRouter);

// Xử lý đường dẫn không tồn tại
app.use((req: Request, res: Response) => {
  return res.status(404).json({
    message: "Không tìm thấy đường dẫn yêu cầu.",
  });
});

// Xử lý lỗi tập trung
app.use(
  (
    err: any,
    req: Request,
    res: Response,
    next: NextFunction
  ) => {
    console.error("[Product Service] API Error:", err);

    if (res.headersSent) {
      return next(err);
    }

    const status =
      Number.isInteger(err.status) &&
      err.status >= 400 &&
      err.status <= 599
        ? err.status
        : 500;

    return res.status(status).json({
      message:
        status >= 500
          ? "Đã xảy ra lỗi trong hệ thống sản phẩm."
          : "Yêu cầu không hợp lệ.",
    });
  }
);

// Khởi động Product Service
const start = async () => {
  try {
    console.log(
      "[Product Service] Đang kết nối Kafka..."
    );

    await Promise.all([
      producer.connect(),
      consumer.connect(),
    ]);

    console.log(
      "[Product Service] Kết nối Kafka thành công."
    );

    const server = app.listen(PORT, () => {
      console.log(
        `[Product Service] Đang chạy tại http://localhost:${PORT}`
      );
    });

    server.on("error", (error) => {
      console.error(
        "[Product Service] Lỗi HTTP Server:",
        error
      );

      process.exit(1);
    });

    let isShuttingDown = false;

    // Dừng hệ thống an toàn
    const shutdown = async (signal: string) => {
      if (isShuttingDown) {
        return;
      }

      isShuttingDown = true;

      console.log(
        `[Product Service] Đang dừng: ${signal}`
      );

      const forceExit = setTimeout(() => {
        process.exit(1);
      }, 10000);

      forceExit.unref();

      try {
        await new Promise<void>((resolve, reject) => {
          server.close((error) => {
            if (error) {
              reject(error);
            } else {
              resolve();
            }
          });
        });

        const results = await Promise.allSettled([
          producer.disconnect(),
          consumer.disconnect(),
        ]);

        clearTimeout(forceExit);

        const hasError = results.some(
          (result) => result.status === "rejected"
        );

        console.log(
          "[Product Service] Đã dừng hệ thống."
        );

        process.exit(hasError ? 1 : 0);
      } catch (error) {
        console.error(
          "[Product Service] Lỗi khi dừng:",
          error
        );

        process.exit(1);
      }
    };

    process.on("SIGINT", () => {
      void shutdown("SIGINT");
    });

    process.on("SIGTERM", () => {
      void shutdown("SIGTERM");
    });
  } catch (error) {
    console.error(
      "[Product Service] Không thể khởi động:",
      error
    );

    await Promise.allSettled([
      producer.disconnect(),
      consumer.disconnect(),
    ]);

    process.exit(1);
  }
};

void start();
