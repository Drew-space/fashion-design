// "use client";
// import { useUser } from "@clerk/nextjs";
// import { useQuery } from "convex/react";
// import { api } from "@/convex/_generated/api";
// import Link from "next/link";
// import AnnouncementBar from "@/components/kangi/AnnouncementBar";
// import Navbar from "@/components/kangi/Navbar";
// import Footer from "@/components/kangi/Footer";

// const STATUS_LABELS: Record<string, string> = {
//   pending: "Pending",
//   paid: "Processing",
//   shipped: "Shipped",
//   delivered: "Delivered",
//   cancelled: "Cancelled",
// };

// export default function OrdersPage() {
//   const { user } = useUser();
//   const orders = useQuery(
//     api.orders.listForUser,
//     user ? { clerkId: user.id } : "skip",
//   );

//   return (
//     <main style={{ background: "var(--white)", color: "var(--black)" }}>
//       <AnnouncementBar />
//       <Navbar />

//       <section className="px-6 md:px-12 py-10 md:py-16 max-w-3xl mx-auto">
//         <h1 className="font-display text-3xl tracking-wide mb-10">
//           Your Orders
//         </h1>

//         {orders?.length === 0 && (
//           <p className="text-sm" style={{ color: "var(--muted)" }}>
//             You haven't placed any orders yet.
//           </p>
//         )}

//         <div className="flex flex-col gap-4">
//           {orders?.map((order) => (
//             <Link
//               key={order._id}
//               href={`/account/orders/${order._id}`}
//               className="border p-5 flex justify-between items-center hover:bg-black/[0.02] transition-colors"
//               style={{ borderColor: "rgba(0,0,0,0.1)" }}
//             >
//               <div>
//                 <p className="font-display text-sm tracking-wide">
//                   Order #{order._id.slice(-6).toUpperCase()}
//                 </p>
//                 <p className="text-xs mt-1" style={{ color: "var(--muted)" }}>
//                   {order.items.length} item(s) · $
//                   {order.totalAmount.toLocaleString()}
//                 </p>
//               </div>
//               <span
//                 className="font-display text-[10px] tracking-widest uppercase px-3 py-1"
//                 style={{ background: "var(--stone)", color: "var(--black)" }}
//               >
//                 {STATUS_LABELS[order.status]}
//               </span>
//             </Link>
//           ))}
//         </div>
//       </section>

//       <Footer />
//     </main>
//   );
// }
"use client";
import { useUser } from "@clerk/nextjs";
import { useQuery } from "convex/react";
import { api } from "@/convex/_generated/api";
import Link from "next/link";

const STATUS_LABELS: Record<string, string> = {
  pending: "Pending",
  paid: "Processing",
  shipped: "Shipped",
  delivered: "Delivered",
  cancelled: "Cancelled",
};

export default function OrdersPage() {
  const { user } = useUser();
  const orders = useQuery(
    api.orders.listForUser,
    user ? { clerkId: user.id } : "skip",
  );

  return (
    <section className="px-6 md:px-12 py-10 md:py-16 max-w-3xl mx-auto">
      <h1 className="font-display text-3xl tracking-wide mb-10">Your Orders</h1>

      {orders?.length === 0 && (
        <p className="text-sm" style={{ color: "var(--muted)" }}>
          You haven&lsquo;t placed any orders yet.
        </p>
      )}

      <div className="flex flex-col gap-4">
        {orders?.map((order) => (
          <Link
            key={order._id}
            href={`/account/orders/${order._id}`}
            className="border p-5 flex justify-between items-center hover:bg-black/[0.02] transition-colors"
            style={{ borderColor: "rgba(0,0,0,0.1)" }}
          >
            <div>
              <p className="font-display text-sm tracking-wide">
                Order #{order._id.slice(-6).toUpperCase()}
              </p>
              <p className="text-xs mt-1" style={{ color: "var(--muted)" }}>
                {order.items.length} item(s) · $
                {order.totalAmount.toLocaleString()}
              </p>
            </div>
            <span
              className="font-display text-[10px] tracking-widest uppercase px-3 py-1"
              style={{ background: "var(--stone)", color: "var(--black)" }}
            >
              {STATUS_LABELS[order.status]}
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}
