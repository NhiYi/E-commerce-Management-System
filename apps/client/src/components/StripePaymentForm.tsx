
"use client";

import { loadStripe } from "@stripe/stripe-js";
import { CheckoutProvider } from "@stripe/react-stripe-js";
import { useAuth } from "@clerk/nextjs";
import { useEffect, useState } from "react";
import type {
  CartItemsType,
  ShippingFormInputs,
} from "@repo/types";
import CheckoutForm from "./CheckoutForm";
import useCartStore from "@/stores/cartStore";

const STRIPE_KEY =
  process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY;

const PAYMENT_SERVICE_URL = (
  process.env.NEXT_PUBLIC_PAYMENT_SERVICE_URL ||
  "http://127.0.0.1:8002"
).replace(/\/+$/, "");

const stripe = STRIPE_KEY
  ? loadStripe(STRIPE_KEY)
  : null;

// Gọi API tạo phiên thanh toán
const fetchClientSecret = async (
  cart: CartItemsType,
  token: string
): Promise<string> => {
  const response = await fetch(
    `${PAYMENT_SERVICE_URL}/sessions/create-checkout-session`,
    {
      method: "POST",

      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },

      body: JSON.stringify({
        cart,
      }),

      signal: AbortSignal.timeout(30000),
    }
  );

  const data = await response.json();

  if (!response.ok) {
    throw new Error(
      data.error ||
      data.message ||
      `Không thể tạo phiên thanh toán (${response.status}).`
    );
  }

  if (
    typeof data.checkoutSessionClientSecret !== "string" ||
    !data.checkoutSessionClientSecret
  ) {
    throw new Error(
      "Không nhận được thông tin phiên thanh toán."
    );
  }

  return data.checkoutSessionClientSecret;
};

const StripePaymentForm = ({
  shippingForm,
}: {
  shippingForm: ShippingFormInputs;
}) => {
  const { cart } = useCartStore();

  const { getToken, isLoaded, isSignedIn } = useAuth();

  const [clientSecret, setClientSecret] =
    useState<string | null>(null);

  const [loading, setLoading] = useState(true);

  const [error, setError] =
    useState<string | null>(null);

  const [retry, setRetry] = useState(0);

  useEffect(() => {
    if (!isLoaded) return;

    let cancelled = false;

    const initializeCheckout = async () => {
      setLoading(true);
      setError(null);
      setClientSecret(null);

      try {
        if (!stripe) {
          throw new Error(
            "Chưa cấu hình Stripe Publishable Key."
          );
        }

        if (!isSignedIn) {
          throw new Error(
            "Vui lòng đăng nhập để thanh toán."
          );
        }

        if (!cart || cart.length === 0) {
          throw new Error(
            "Giỏ hàng của bạn đang trống."
          );
        }

        const token = await getToken();

        if (!token) {
          throw new Error(
            "Không thể xác thực người dùng."
          );
        }

        const secret = await fetchClientSecret(
          cart,
          token
        );

        if (!cancelled) {
          setClientSecret(secret);
        }
      } catch (err) {
        console.error(
          "Lỗi khởi tạo thanh toán:",
          err
        );

        if (!cancelled) {
          setError(
            err instanceof Error
              ? err.message
              : "Không thể kết nối hệ thống thanh toán."
          );
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    };

    initializeCheckout();

    return () => {
      cancelled = true;
    };
  }, [
    cart,
    getToken,
    isLoaded,
    isSignedIn,
    retry,
  ]);

  // Giao diện đang tải
  if (!isLoaded || loading) {
    return (
      <div className="flex min-h-60 flex-col items-center justify-center gap-4">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-gray-200 border-t-red-600" />

        <p className="text-sm text-gray-500">
          Đang khởi tạo phiên thanh toán...
        </p>
      </div>
    );
  }

  // Giao diện thông báo lỗi
  if (error) {
    return (
      <div className="rounded-lg border border-red-200 bg-red-50 p-5">
        <h3 className="font-semibold text-red-700">
          Không thể khởi tạo thanh toán
        </h3>

        <p className="mt-2 text-sm text-red-600">
          {error}
        </p>

        <button
          type="button"
          onClick={() => setRetry((value) => value + 1)}
          className="mt-4 rounded-lg bg-red-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-red-700"
        >
          Thử lại
        </button>
      </div>
    );
  }

  if (!clientSecret || !stripe) {
    return (
      <p className="py-10 text-center text-sm text-gray-500">
        Phiên thanh toán chưa sẵn sàng.
      </p>
    );
  }

  return (
    <CheckoutProvider
      key={clientSecret}
      stripe={stripe}
      options={{
        fetchClientSecret: async () => clientSecret,
      }}
    >
      <CheckoutForm shippingForm={shippingForm} />
    </CheckoutProvider>
  );
};

export default StripePaymentForm;
