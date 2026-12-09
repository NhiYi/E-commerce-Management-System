
import { getAuth } from "@hono/clerk-auth";
import { createMiddleware } from "hono/factory";
import type { CustomJwtSessionClaims } from "@repo/types";

type AuthVariables = {
  Variables: {
    userId: string;
  };
};

// Kiểm tra người dùng đã đăng nhập
export const shouldBeUser = createMiddleware<AuthVariables>(
  async (c, next) => {
    const auth = getAuth(c);

    if (!auth?.userId) {
      return c.json(
        {
          success: false,
          error: "Vui lòng đăng nhập để tiếp tục.",
        },
        401
      );
    }

    c.set("userId", auth.userId);

    await next();
  }
);

// Kiểm tra quyền quản trị viên
export const shouldBeAdmin = createMiddleware<AuthVariables>(
  async (c, next) => {
    const auth = getAuth(c);

    if (!auth?.userId) {
      return c.json(
        {
          success: false,
          error: "Vui lòng đăng nhập.",
        },
        401
      );
    }

    const claims =
      auth.sessionClaims as CustomJwtSessionClaims;

    if (claims?.metadata?.role !== "admin") {
      return c.json(
        {
          success: false,
          error: "Bạn không có quyền thực hiện thao tác này.",
        },
        403
      );
    }

    c.set("userId", auth.userId);

    await next();
  }
);
