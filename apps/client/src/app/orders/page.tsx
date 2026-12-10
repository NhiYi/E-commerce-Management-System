import { auth } from "@clerk/nextjs/server";
import { OrderType } from "@repo/types";
import { formatDate, formatPrice, orderStatusLabels } from "@/lib/format";

const fetchOrders = async (): Promise<OrderType[]> => {
  const { getToken } = await auth();
  const token = await getToken();

  if (!token) {
    return [];
  }

  const res = await fetch(
    `${process.env.NEXT_PUBLIC_ORDER_SERVICE_URL}/user-orders`,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
      cache: "no-store",
    },
  );

  if (!res.ok) {
    const errText = await res.text();
    console.error("Order service error:", res.status, errText);
    return [];
  }

  const text = await res.text();
  if (!text) return [];

  const data: OrderType[] = JSON.parse(text);
  return data;
};

const OrdersPage = async () => {
  const orders = await fetchOrders();

  if (!orders || orders.length === 0) {
    return <div className="mt-8 text-gray-500">Bạn chưa có đơn hàng nào.</div>;
  }

  return (
    <div className="">
      <h1 className="text-2xl my-4 font-medium">Đơn hàng của bạn</h1>
      <ul>
        {orders.map((order) => (
          <li key={order._id} className="flex items-center mb-4">
            <div className="w-1/4">
              <span className="font-medium text-sm text-gray-500">
                Mã đơn hàng
              </span>
              <p>{order._id}</p>
            </div>
            <div className="w-1/6">
              <span className="font-medium text-sm text-gray-500">
                Tổng tiền
              </span>
              <p>{formatPrice(order.amount)}</p>
            </div>
            <div className="w-1/6">
              <span className="font-medium text-sm text-gray-500">
                Trạng thái
              </span>
              <p>{orderStatusLabels[order.status] ?? order.status}</p>
            </div>
            <div className="w-1/6">
              <span className="font-medium text-sm text-gray-500">
                Ngày đặt
              </span>
              <p>{order.createdAt ? formatDate(order.createdAt) : "-"}</p>
            </div>
            <div className="">
              <span className="font-medium text-sm text-gray-500">
                Sản phẩm
              </span>
              <p>
                {order.products?.map((product) => product.name).join(", ") ||
                  "-"}
              </p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default OrdersPage;
