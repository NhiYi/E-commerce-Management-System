
"use client";

import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";
import { OrderType } from "@repo/types";
import { ColumnDef } from "@tanstack/react-table";
import { ArrowUpDown, MoreHorizontal } from "lucide-react";
import Link from "next/link";

// Danh sách trạng thái đơn hàng
const statusLabels: Record<string, string> = {
  pending: "Chờ xử lý",
  processing: "Đang xử lý",
  success: "Thành công",
  failed: "Thất bại",
  cancelled: "Đã hủy",
};

export const columns: ColumnDef<OrderType>[] = [
  // Cột lựa chọn đơn hàng
  {
    id: "select",
    header: ({ table }) => (
      <Checkbox
        aria-label="Chọn tất cả đơn hàng"
        onCheckedChange={(value) =>
          table.toggleAllPageRowsSelected(!!value)
        }
        checked={
          table.getIsAllPageRowsSelected() ||
          (table.getIsSomePageRowsSelected() &&
            "indeterminate")
        }
      />
    ),
    cell: ({ row }) => (
      <Checkbox
        aria-label="Chọn đơn hàng"
        onCheckedChange={(value) =>
          row.toggleSelected(!!value)
        }
        checked={row.getIsSelected()}
      />
    ),
    enableSorting: false,
    enableHiding: false,
  },

  // Cột mã đơn hàng
  {
    accessorKey: "_id",
    header: "Mã đơn hàng",
  },

  // Cột email khách hàng
  {
    accessorKey: "email",
    header: ({ column }) => (
      <Button
        variant="ghost"
        onClick={() =>
          column.toggleSorting(
            column.getIsSorted() === "asc"
          )
        }
      >
        Email khách hàng
        <ArrowUpDown className="ml-2 h-4 w-4" />
      </Button>
    ),
  },

  // Cột trạng thái đơn hàng
  {
    accessorKey: "status",
    header: "Trạng thái",
    cell: ({ row }) => {
      const status = String(
        row.getValue("status") ?? ""
      );

      return (
        <div
          className={cn(
            "px-2 py-1 rounded-md w-max text-xs font-medium",

            status === "pending" &&
              "bg-yellow-500/20 text-yellow-700",

            status === "processing" &&
              "bg-blue-500/20 text-blue-700",

            status === "success" &&
              "bg-green-500/20 text-green-700",

            status === "failed" &&
              "bg-red-500/20 text-red-700",

            status === "cancelled" &&
              "bg-gray-500/20 text-gray-700"
          )}
        >
          {statusLabels[status] || "Không xác định"}
        </div>
      );
    },
  },

  // Cột tổng tiền đơn hàng
  {
    accessorKey: "amount",
    header: () => (
      <div className="text-right">
        Tổng tiền
      </div>
    ),
    cell: ({ row }) => {
      const rawAmount = row.getValue("amount");

      const amount =
        typeof rawAmount === "number" ||
        typeof rawAmount === "string"
          ? Number(rawAmount)
          : NaN;

      const formatted = Number.isFinite(amount)
        ? new Intl.NumberFormat("vi-VN", {
            style: "currency",
            currency: "VND",
            minimumFractionDigits: 0,
            maximumFractionDigits: 0,
          }).format(amount)
        : "Không hợp lệ";

      return (
        <div className="text-right font-medium">
          {formatted}
        </div>
      );
    },
  },

  // Cột thao tác
  {
    id: "actions",
    header: "Thao tác",
    enableSorting: false,
    cell: ({ row }) => {
      const order = row.original;

      return (
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button
              variant="ghost"
              className="h-8 w-8 p-0"
            >
              <span className="sr-only">
                Mở menu thao tác
              </span>

              <MoreHorizontal className="h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>

          <DropdownMenuContent align="end">
            <DropdownMenuLabel>
              Thao tác đơn hàng
            </DropdownMenuLabel>

            <DropdownMenuItem
              onClick={async () => {
                try {
                  await navigator.clipboard.writeText(
                    order._id
                  );
                } catch (error) {
                  console.error(
                    "Không thể sao chép mã đơn hàng:",
                    error
                  );
                  window.alert(
                    "Không thể sao chép mã đơn hàng."
                  );
                }
              }}
            >
              Sao chép mã đơn hàng
            </DropdownMenuItem>

            <DropdownMenuSeparator />

            <DropdownMenuItem asChild>
              <Link href={`/users/${order.userId}`}>
                Xem thông tin khách hàng
              </Link>
            </DropdownMenuItem>

            <DropdownMenuItem disabled>
              Xem chi tiết đơn hàng
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      );
    },
  },
];
