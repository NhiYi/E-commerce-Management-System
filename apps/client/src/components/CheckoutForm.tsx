"use client";

import { ShippingFormInputs } from "@repo/types";
import { PaymentElement, useCheckout } from "@stripe/react-stripe-js";
import { ConfirmError } from "@stripe/stripe-js";
import { useState } from "react";

const CheckoutForm = ({
  shippingForm,
}: {
  shippingForm: ShippingFormInputs;
}) => {
  const checkout = useCheckout();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<ConfirmError | null>(null);

  const handleClick = async () => {
    setLoading(true);
    await checkout.updateEmail(shippingForm.email);
    await checkout.updateShippingAddress({
      name: "shipping_address",
      address: {
        line1: shippingForm.address,
        city: shippingForm.city,
        country: "VN",
      },
    });

    const res = await checkout.confirm();
    if (res.type === "error") {
      setError(res.error);
    }
    setLoading(false);
  };

  return (
    <form>
      <PaymentElement options={{ layout: "accordion" }} />
      <button
        disabled={loading}
        onClick={handleClick}
        className="mt-4 w-full bg-gray-800 hover:bg-gray-900 disabled:opacity-50 text-white p-2 rounded-lg cursor-pointer"
      >
        {loading ? "Đang xử lý..." : "Thanh toán"}
      </button>
      {error && <div className="mt-2 text-sm text-red-500">{error.message}</div>}
    </form>
  );
};

export default CheckoutForm;