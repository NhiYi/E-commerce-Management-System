
"use client";

import type { ShippingFormInputs } from "@repo/types";
import {
  PaymentElement,
  useCheckout,
} from "@stripe/react-stripe-js";
import { useState } from "react";
import type { FormEvent } from "react";

const CheckoutForm = ({
  shippingForm,
}: {
  shippingForm: ShippingFormInputs;
}) => {
  const checkout = useCheckout();

  const [loading, setLoading] = useState(false);

  const [error, setError] =
    useState<string | null>(null);

  const [paymentReady, setPaymentReady] =
    useState(false);

  const handleSubmit = async (
    event: FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();

    if (loading || !paymentReady) return;

    setLoading(true);
    setError(null);

    try {
      if (!shippingForm.email?.trim()) {
        throw new Error(
          "Vui lòng cung cấp địa chỉ email."
        );
      }

      // Cập nhật email khách hàng
      const emailResult = await checkout.updateEmail(
        shippingForm.email
      );

      if (emailResult.type === "error") {
        throw new Error(emailResult.error.message);
      }

      // Xác nhận thanh toán
      const result = await checkout.confirm();

      if (result.type === "error") {
        setError(
          result.error.message ||
          "Thanh toán không thành công."
        );
      }
    } catch (err) {
      console.error("Lỗi thanh toán:", err);

      setError(
        err instanceof Error
          ? err.message
          : "Đã xảy ra lỗi khi thanh toán."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col gap-5"
    >
      <div>
        <h2 className="text-lg font-semibold text-gray-900">
          Phương thức thanh toán
        </h2>

        <p className="mt-1 text-sm text-gray-500">
          Vui lòng nhập thông tin thanh toán của bạn.
        </p>
      </div>

      <PaymentElement
        options={{
          layout: "accordion",
        }}
        onReady={() => setPaymentReady(true)}
        onLoadError={(event) => {
          setPaymentReady(false);

          setError(
            event.error.message ||
            "Không thể tải phương thức thanh toán."
          );
        }}
      />

      {error && (
        <div
          role="alert"
          className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-600"
        >
          {error}
        </div>
      )}

      <button
        type="submit"
        disabled={loading || !paymentReady}
        className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#C91F19] px-5 py-3 font-semibold text-white transition-colors hover:bg-[#A81814] disabled:cursor-not-allowed disabled:opacity-50"
      >
        {loading ? (
          <>
            <span className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
            Đang xử lý thanh toán...
          </>
        ) : (
          "Thanh toán ngay"
        )}
      </button>

      <p className="text-center text-xs text-gray-500">
        Thanh toán được xử lý bảo mật thông qua Stripe.
      </p>
    </form>
  );
};

export default CheckoutForm;
