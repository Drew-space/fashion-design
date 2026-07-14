"use client";
import { ColumnDef } from "@tanstack/react-table";
import Link from "next/link";
import { Doc } from "@/convex/_generated/dataModel";

const STATUS_LABELS: Record<string, string> = {
  pending: "Pending",
  paid: "Paid",
  shipped: "Shipped",
  delivered: "Delivered",
  cancelled: "Cancelled",
};

const STATUS_COLORS: Record<string, string> = {
  pending: "bg-yellow-100 text-yellow-700",
  paid: "bg-blue-100 text-blue-700",
  shipped: "bg-purple-100 text-purple-700",
  delivered: "bg-green-100 text-green-700",
  cancelled: "bg-red-100 text-red-700",
};

export type OrderRow = Doc<"orders">;

export const columns: ColumnDef<OrderRow>[] = [
  {
    accessorKey: "_id",
    header: "Order ID",
    cell: ({ row }) => (
      <span className="font-mono text-xs">
        #{row.original._id.slice(-6).toUpperCase()}
      </span>
    ),
  },
  {
    id: "customer",
    accessorFn: (row) => row.shipping.fullName,
    header: "Customer",
  },
  {
    id: "items",
    header: "Items",
    cell: ({ row }) => {
      const items = row.original.items;
      return (
        <span className="text-sm text-muted-foreground">
          {items[0]?.name}
          {items.length > 1 && ` +${items.length - 1} more`}
        </span>
      );
    },
  },
  {
    accessorKey: "totalAmount",
    header: () => <div className="text-right">Amount</div>,
    cell: ({ row }) => (
      <div className="text-right">
        ${row.original.totalAmount.toLocaleString()}
      </div>
    ),
  },
  {
    accessorKey: "status",
    header: "Status",
    cell: ({ row }) => {
      const status = row.original.status;
      return (
        <span
          className={`text-xs px-2 py-1 rounded-full ${STATUS_COLORS[status]}`}
        >
          {STATUS_LABELS[status]}
        </span>
      );
    },
    filterFn: (row, id, value) => {
      if (value === "all") return true;
      return row.getValue(id) === value;
    },
  },
  {
    id: "actions",
    header: () => <div className="text-right">Action</div>,
    cell: ({ row }) => (
      <div className="text-right">
        <Link href={`/admin/orders/${row.original._id}`}>
          <button className="text-xs border rounded-md px-3 py-1.5 hover:bg-accent">
            Details
          </button>
        </Link>
      </div>
    ),
  },
];
