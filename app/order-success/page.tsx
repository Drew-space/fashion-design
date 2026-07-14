// "use client";
// import { useSearchParams } from "next/navigation";
// import { useQuery } from "convex/react";
// import { api } from "@/convex/_generated/api";
// import { Id } from "@/convex/_generated/dataModel";
// import Link from "next/link";

// export default function OrderSuccessPage() {
//   const params = useSearchParams();
//   const reference = params.get("reference"); // this is the orderId, since we set it as the Paystack reference

//   const order = useQuery(
//     api.orders.getById,
//     reference ? { id: reference as Id<"orders"> } : "skip",
//   );

//   return (
//     <div className="flex flex-col items-center justify-center min-h-screen text-center px-6">
//       <h1 className="font-display text-3xl mb-4 tracking-wide">Thank You!</h1>
//       <p className="text-sm mb-8" style={{ color: "var(--muted)" }}>
//         Your order has been received and is being processed.
//       </p>

//       {order && (
//         <div
//           className="text-left max-w-md w-full border p-6"
//           style={{ borderColor: "rgba(0,0,0,0.1)" }}
//         >
//           <p className="font-display text-xs tracking-widest uppercase mb-4">
//             Order Summary
//           </p>
//           {order.items.map((item, i) => (
//             <div key={i} className="flex justify-between text-sm mb-2">
//               <span>
//                 {item.name} ({item.size}) × {item.quantity}
//               </span>
//               <span>${(item.price * item.quantity).toLocaleString()}</span>
//             </div>
//           ))}
//           <div
//             className="flex justify-between font-display text-sm tracking-widest uppercase mt-4 pt-4 border-t"
//             style={{ borderColor: "rgba(0,0,0,0.1)" }}
//           >
//             <span>Total</span>
//             <span>${order.totalAmount.toLocaleString()}</span>
//           </div>
//         </div>
//       )}

//       <Link
//         href="/"
//         className="mt-8 font-display text-xs tracking-widest uppercase underline underline-offset-4"
//       >
//         Continue Shopping
//       </Link>
//     </div>
//   );
// }

"use client";
import { Suspense, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { useQuery } from "convex/react";
import { api } from "@/convex/_generated/api";
import { Id } from "@/convex/_generated/dataModel";
import { useCart } from "@/providers/CartContext";

function OrderSuccessContent() {
  const router = useRouter();
  const params = useSearchParams();
  const reference = params.get("reference");
  const { items, removeItem } = useCart();

  const order = useQuery(
    api.orders.getById,
    reference ? { id: reference as Id<"orders"> } : "skip",
  );

  useEffect(() => {
    if (order && order.status !== "pending") {
      items.forEach((i) => removeItem(i.id, i.size));
    }
  }, [order]);

  useEffect(() => {
    const timer = setTimeout(() => router.push("/"), 4000);
    return () => clearTimeout(timer);
  }, [router]);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen text-center px-6">
      <h1 className="font-display text-3xl mb-4 tracking-wide">
        Payment Successful
      </h1>
      {order && (
        <p className="text-sm" style={{ color: "var(--muted)" }}>
          Total paid: ${order.totalAmount.toLocaleString()}
        </p>
      )}
      <p className="text-xs mt-8" style={{ color: "var(--muted)" }}>
        Redirecting you home...
      </p>
    </div>
  );
}

export default function OrderSuccessPage() {
  return (
    <Suspense fallback={null}>
      <OrderSuccessContent />
    </Suspense>
  );
}
