
import { serve } from "@hono/node-server";
import { Hono } from "hono";
import { clerkMiddleware } from "@hono/clerk-auth";
import { cors } from "hono/cors";

import sessionRoute from "./routes/session.route.js";
import webhookRoute from "./routes/webhooks.route.js";

import { consumer, producer } from "./utils/kafka.js";
import { runKafkaSubscriptions } from "./utils/subscriptions.js";

// Khởi tạo ứng dụng Hono
const app = new Hono();

// Cấu hình cổng Payment Service
const PORT = Number(process.env.PORT || 8002);

// Cấu hình CORS
const allowedOrigins = [
  process.env.CLIENT_URL || "http://localhost:3002",
  process.env.ADMIN_URL || "http://localhost:3003",
];

app.use(
  "*",
  cors({
    origin: allowedOrigins,
    allowMethods: [
      "GET",
      "POST",
      "PUT",
      "PATCH",
      "DELETE",
      "OPTIONS",
    ],
    allowHeaders: [
      "Content-Type",
      "Authorization",
    ],
    credentials: true,
    maxAge: 86400,
  })
);

// Xác thực Clerk cho các API phiên thanh toán
app.use("/sessions", clerkMiddleware());
app.use("/sessions/*", clerkMiddleware());

// API kiểm tra trạng thái Payment Service
app.get("/health", (c) => {
  return c.json({
    status: "ok",
    service: "payment-service",
    uptime: process.uptime(),
    timestamp: Date.now(),
  });
});

// Đăng ký các Route
app.route("/sessions", sessionRoute);
app.route("/webhooks", webhookRoute);

// Xử lý đường dẫn không tồn tại
app.notFound((c) => {
  return c.json(
    {
      success: false,
      message: "Không tìm thấy đường dẫn yêu cầu.",
    },
    404
  );
});

// Xử lý lỗi hệ thống
app.onError((error, c) => {
  console.error(
    "[Payment Service] API Error:",
    error
  );

  return c.json(
    {
      success: false,
      message: "Đã xảy ra lỗi trong hệ thống thanh toán.",
    },
    500
  );
});

// Biến quản lý trạng thái tắt hệ thống
let isShuttingDown = false;

// Khởi động Payment Service
const start = async () => {
  try {
    console.log(
      "[Payment Service] Đang kết nối Kafka..."
    );

    // Kết nối Kafka Producer và Consumer
    await Promise.all([
      producer.connect(),
      consumer.connect(),
    ]);

    console.log(
      "[Payment Service] Kết nối Kafka thành công."
    );

    // Đăng ký các Kafka Subscription
    await runKafkaSubscriptions();

    console.log(
      "[Payment Service] Kafka subscriptions đã sẵn sàng."
    );

    // Khởi động HTTP Server
    const server = serve(
      {
        fetch: app.fetch,
        port: PORT,
      },
      (info) => {
        console.log(
          `[Payment Service] Đang chạy tại http://localhost:${info.port}`
        );
      }
    );

    // Ngắt kết nối an toàn khi dừng service
    const shutdown = async (signal: string) => {
      if (isShuttingDown) {
        return;
      }

      isShuttingDown = true;

      console.log(
        `[Payment Service] Nhận tín hiệu ${signal}. Đang dừng hệ thống...`
      );

      const forceExit = setTimeout(() => {
        console.error(
          "[Payment Service] Quá thời gian dừng hệ thống."
        );
        process.exit(1);
      }, 10000);

      forceExit.unref();

      try {
        // Dừng tiếp nhận HTTP Request mới
        await new Promise<void>((resolve, reject) => {
          server.close((error) => {
            if (error) {
              reject(error);
            } else {
              resolve();
            }
          });
        });

        // Ngắt kết nối Kafka
        const results = await Promise.allSettled([
          consumer.disconnect(),
          producer.disconnect(),
        ]);

        const hasError = results.some(
          (result) => result.status === "rejected"
        );

        clearTimeout(forceExit);

        console.log(
          "[Payment Service] Đã dừng hệ thống."
        );

        process.exit(hasError ? 1 : 0);
      } catch (error) {
        console.error(
          "[Payment Service] Lỗi khi dừng hệ thống:",
          error
        );

        process.exit(1);
      }
    };

    // Lắng nghe tín hiệu dừng hệ thống
    process.on("SIGINT", () => {
      void shutdown("SIGINT");
    });

    process.on("SIGTERM", () => {
      void shutdown("SIGTERM");
    });
  } catch (error) {
    console.error(
      "[Payment Service] Không thể khởi động:",
      error
    );

    await Promise.allSettled([
      consumer.disconnect(),
      producer.disconnect(),
    ]);

    process.exit(1);
  }
};

// Chạy Payment Service
void start();
