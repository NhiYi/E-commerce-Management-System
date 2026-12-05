import Link from "next/link";

const sessionStatusLabels: Record<string, string> = {
  complete: "hoàn tất",
  open: "chưa hoàn tất",
  expired: "đã hết hạn",
};

const paymentStatusLabels: Record<string, string> = {
  paid: "Đã thanh toán",
  unpaid: "Chưa thanh toán",
  no_payment_required: "Không cần thanh toán",
};

const ReturnPage = async ({
  searchParams,
}: {
  searchParams: Promise<{ session_id: string }> | undefined;
}) => {
  const session_id = (await searchParams)?.session_id;

  if (!session_id) {
    return <div>Không tìm thấy mã phiên thanh toán!</div>;
  }

  const res = await fetch(
    `${process.env.NEXT_PUBLIC_PAYMENT_SERVICE_URL}/sessions/${session_id}`
  );
  const data = await res.json();

  return (
    <div className="mt-8 flex flex-col gap-2">
      <h1 className="text-2xl font-medium">
        Thanh toán {sessionStatusLabels[data.status] ?? data.status}
      </h1>
      <p>
        Trạng thái thanh toán:{" "}
        {paymentStatusLabels[data.paymentStatus] ?? data.paymentStatus}
      </p>
      <Link href="/orders" className="underline text-sm text-gray-600">
        Xem đơn hàng của bạn
      </Link>
    </div>
  );
};

export default ReturnPage;