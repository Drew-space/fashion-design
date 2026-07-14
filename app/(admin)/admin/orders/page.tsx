"use client";
import { useQuery } from "convex/react";
import { api } from "@/convex/_generated/api";
import { Card, CardContent } from "@/components/ui/card";
import { columns } from "@/components/orders/columns";
import { OrdersDataTable } from "@/components/orders/data-table";

export default function AdminOrdersPage() {
  const orders = useQuery(api.orders.listAdmin);
  const stats = useQuery(api.orders.stats);

  return (
    <div className="flex flex-1 flex-col gap-6 p-4">
      {/* Stat cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Card>
          <CardContent className="pt-6">
            <p className="text-xs text-muted-foreground">Total Orders</p>
            <p className="text-2xl font-semibold mt-1">{stats?.total ?? "—"}</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <p className="text-xs text-muted-foreground">Completed Orders</p>
            <p className="text-2xl font-semibold mt-1">
              {stats?.completed ?? "—"}
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <p className="text-xs text-muted-foreground">Pending Orders</p>
            <p className="text-2xl font-semibold mt-1">
              {stats?.pending ?? "—"}
            </p>
          </CardContent>
        </Card>
      </div>

      {orders && <OrdersDataTable columns={columns} data={orders} />}
    </div>
  );
}
