import type { Product } from "@repo/product-db";
import z from "zod";

export type CartItemType = Product & {
  quantity: number;
  selectedSize: string;
  selectedColor: string;
};

export type CartItemsType = CartItemType[];

export const shippingFormSchema = z.object({
  name: z.string().min(1, "Vui lòng nhập họ và tên!"),
  email: z
    .string()
    .min(1, "Vui lòng nhập email!")
    .regex(/^[^\s@]+@[^\s@]+\.[^\s@]+$/, "Email không đúng định dạng!"),
  phone: z
    .string()
    .min(1, "Vui lòng nhập số điện thoại!")
    .regex(
      /^(0|\+84)(3|5|7|8|9)\d{8}$/,
      "Số điện thoại không hợp lệ (ví dụ: 0901234567)!"
    ),
  address: z.string().min(1, "Vui lòng nhập địa chỉ nhận hàng!"),
  city: z.string().min(1, "Vui lòng nhập tỉnh/thành phố!"),
});

export type ShippingFormInputs = z.infer<typeof shippingFormSchema>;

export type CartStoreStateType = {
  cart: CartItemsType;
  hasHydrated: boolean;
};

export type CartStoreActionsType = {
  addToCart: (product: CartItemType) => void;
  removeFromCart: (product: CartItemType) => void;
  clearCart: () => void;
};