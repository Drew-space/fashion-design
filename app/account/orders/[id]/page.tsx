"use client";
import { use } from "react";
import { useQuery } from "convex/react";
import { api } from "@/convex/_generated/api";
import { Id } from "@/convex/_generated/dataModel";
import AnnouncementBar from "@/components/kangi/AnnouncementBar";
import Navbar from "@/components/kangi/Navbar";
import Footer from "@/components/kangi/Footer";

const STATUS_LABELS: Record<string, string> = {
  pending: "Pending",
  paid: "Processing",
  shipped: "Shipped",
  delivered: "Delivered",
  cancelled: "Cancelled",
};

export default function OrderDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const order = useQuery(api.orders.getById, { id: id as Id<"orders"> });

  if (order === undefined) return null;
  if (order === null)
    return <p className="p-10 text-center">Order not found.</p>;

  return (
    <main style={{ background: "var(--white)", color: "var(--black)" }}>
      <section className="px-6 md:px-12 py-10 md:py-16 max-w-2xl mx-auto">
        <div className="flex justify-between items-start mb-10">
          <div>
            <h1 className="font-display text-2xl tracking-wide">
              Order #{order._id.slice(-6).toUpperCase()}
            </h1>
            <p className="text-xs mt-1" style={{ color: "var(--muted)" }}>
              Placed {new Date(order._creationTime).toLocaleDateString()}
            </p>
          </div>
          <span
            className="font-display text-[10px] tracking-widest uppercase px-3 py-1"
            style={{ background: "var(--stone)", color: "var(--black)" }}
          >
            {STATUS_LABELS[order.status]}
          </span>
        </div>

        <div className="mb-10">
          <p className="font-display text-xs tracking-widest uppercase mb-4">
            Items
          </p>
          {order.items.map((item, i) => (
            <div
              key={i}
              className="flex justify-between text-sm py-2 border-b"
              style={{ borderColor: "rgba(0,0,0,0.08)" }}
            >
              <span>
                {item.name} ({item.size}) × {item.quantity}
              </span>
              <span>${(item.price * item.quantity).toLocaleString()}</span>
            </div>
          ))}
          <div className="flex justify-between font-display text-sm tracking-widest uppercase mt-4">
            <span>Total</span>
            <span>${order.totalAmount.toLocaleString()}</span>
          </div>
        </div>

        <div>
          <p className="font-display text-xs tracking-widest uppercase mb-4">
            Shipping Details
          </p>
          <div
            className="text-sm leading-relaxed"
            style={{ color: "var(--muted)" }}
          >
            <p>{order.shipping.fullName}</p>
            <p>{order.shipping.phone}</p>
            <p>{order.shipping.address}</p>
            <p>
              {order.shipping.city}, {order.shipping.state}
            </p>
            {order.shipping.landmark && (
              <p>Landmark: {order.shipping.landmark}</p>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}
