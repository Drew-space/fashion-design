// "use client";
// import { useState } from "react";
// import { useRouter } from "next/navigation";
// import { useMutation, useAction } from "convex/react";
// import { useUser } from "@clerk/nextjs";
// import { api } from "@/convex/_generated/api";
// import { useCart } from "@/providers/CartContext";
// import AnnouncementBar from "@/components/kangi/AnnouncementBar";
// import Navbar from "@/components/kangi/Navbar";
// import Footer from "@/components/kangi/Footer";
// import { NIGERIAN_STATES } from "@/lib/nigeria";

// export default function CheckoutPage() {
//   const router = useRouter();
//   const { user } = useUser();
//   const { items, totalPrice } = useCart();
//   const createOrder = useMutation(api.orders.createOrder);
//   const initializeCartPayment = useAction(api.paystack.initializeCartPayment);

//   const [form, setForm] = useState({
//     fullName: "",
//     phone: "",
//     address: "",
//     city: "",
//     state: "",
//     landmark: "",
//   });
//   const [submitting, setSubmitting] = useState(false);
//   const [error, setError] = useState<string | null>(null);

//   function set(key: keyof typeof form, value: string) {
//     setForm((prev) => ({ ...prev, [key]: value }));
//   }

//   async function handleSubmit(e: React.FormEvent) {
//     e.preventDefault();
//     setError(null);

//     if (
//       !form.fullName ||
//       !form.phone ||
//       !form.address ||
//       !form.city ||
//       !form.state
//     ) {
//       setError("Please fill in all required fields.");
//       return;
//     }
//     if (!user?.primaryEmailAddress?.emailAddress) {
//       setError("You need to be signed in to check out.");
//       return;
//     }
//     if (items.length === 0) {
//       setError("Your bag is empty.");
//       return;
//     }

//     setSubmitting(true);
//     try {
//       const email = user.primaryEmailAddress.emailAddress;

//       const orderId = await createOrder({
//         clerkId: user.id,
//         email,
//         items: items.map((i) => ({
//           productId: i.id as any,
//           name: i.name,
//           price: i.price,
//           quantity: i.quantity,
//           size: i.size,
//           image: i.image,
//         })),
//         totalAmount: totalPrice,
//         shipping: {
//           fullName: form.fullName,
//           phone: form.phone,
//           address: form.address,
//           city: form.city,
//           state: form.state,
//           landmark: form.landmark || undefined,
//         },
//       });

//       const { authorizationUrl } = await initializeCartPayment({
//         orderId,
//         items: items.map((i) => ({
//           productId: i.id as any,
//           quantity: i.quantity,
//         })),
//         email,
//       });

//       window.location.href = authorizationUrl;
//     } catch (err) {
//       setError(
//         err instanceof Error ? err.message : "Checkout failed. Try again.",
//       );
//       setSubmitting(false);
//     }
//   }

//   return (
//     <main style={{ background: "var(--white)", color: "var(--black)" }}>
//       <AnnouncementBar />
//       <Navbar />

//       <section className="px-6 md:px-12 py-10 md:py-16 max-w-2xl mx-auto">
//         <h1 className="font-display text-3xl md:text-4xl tracking-wide mb-2">
//           Shipping Details
//         </h1>
//         <p className="text-sm mb-10" style={{ color: "var(--muted)" }}>
//           We currently ship within Nigeria only.
//         </p>

//         <form onSubmit={handleSubmit} className="flex flex-col gap-5">
//           <div className="flex flex-col gap-1.5">
//             <label className="font-display text-xs tracking-widest uppercase">
//               Full Name *
//             </label>
//             <input
//               value={form.fullName}
//               onChange={(e) => set("fullName", e.target.value)}
//               className="border px-4 py-3 text-sm"
//               style={{ borderColor: "rgba(0,0,0,0.2)" }}
//             />
//           </div>

//           <div className="flex flex-col gap-1.5">
//             <label className="font-display text-xs tracking-widest uppercase">
//               Phone Number *
//             </label>
//             <input
//               value={form.phone}
//               onChange={(e) => set("phone", e.target.value)}
//               placeholder="e.g. 08012345678"
//               className="border px-4 py-3 text-sm"
//               style={{ borderColor: "rgba(0,0,0,0.2)" }}
//             />
//           </div>

//           <div className="flex flex-col gap-1.5">
//             <label className="font-display text-xs tracking-widest uppercase">
//               Delivery Address *
//             </label>
//             <input
//               value={form.address}
//               onChange={(e) => set("address", e.target.value)}
//               placeholder="Street address"
//               className="border px-4 py-3 text-sm"
//               style={{ borderColor: "rgba(0,0,0,0.2)" }}
//             />
//           </div>

//           <div className="grid grid-cols-2 gap-4">
//             <div className="flex flex-col gap-1.5">
//               <label className="font-display text-xs tracking-widest uppercase">
//                 City / Town *
//               </label>
//               <input
//                 value={form.city}
//                 onChange={(e) => set("city", e.target.value)}
//                 className="border px-4 py-3 text-sm"
//                 style={{ borderColor: "rgba(0,0,0,0.2)" }}
//               />
//             </div>
//             <div className="flex flex-col gap-1.5">
//               <label className="font-display text-xs tracking-widest uppercase">
//                 State *
//               </label>
//               <select
//                 value={form.state}
//                 onChange={(e) => set("state", e.target.value)}
//                 className="border px-4 py-3 text-sm bg-transparent"
//                 style={{ borderColor: "rgba(0,0,0,0.2)" }}
//               >
//                 <option value="">Select state</option>
//                 {NIGERIAN_STATES.map((s) => (
//                   <option key={s} value={s}>
//                     {s}
//                   </option>
//                 ))}
//               </select>
//             </div>
//           </div>

//           <div className="flex flex-col gap-1.5">
//             <label className="font-display text-xs tracking-widest uppercase">
//               Landmark (optional)
//             </label>
//             <input
//               value={form.landmark}
//               onChange={(e) => set("landmark", e.target.value)}
//               className="border px-4 py-3 text-sm"
//               style={{ borderColor: "rgba(0,0,0,0.2)" }}
//             />
//           </div>

//           {error && (
//             <p className="text-xs" style={{ color: "#c0392b" }}>
//               {error}
//             </p>
//           )}

//           <div
//             className="flex justify-between items-center py-4 border-t"
//             style={{ borderColor: "rgba(0,0,0,0.1)" }}
//           >
//             <span className="font-display text-sm tracking-widest uppercase">
//               Total
//             </span>
//             <span className="font-display text-xl tracking-wide">
//               ${totalPrice.toLocaleString()}
//             </span>
//           </div>

//           <button
//             type="submit"
//             disabled={submitting}
//             className="w-full font-display text-sm tracking-widest uppercase py-4 disabled:opacity-60"
//             style={{ background: "var(--black)", color: "var(--white)" }}
//           >
//             {submitting ? "Processing..." : "Continue to Payment"}
//           </button>
//         </form>
//       </section>

//       <Footer />
//     </main>
//   );
// }
"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { useMutation, useAction } from "convex/react";
import { useUser } from "@clerk/nextjs";
import { api } from "@/convex/_generated/api";
import { useCart } from "@/providers/CartContext";
import { NIGERIAN_STATES } from "@/lib/nigeria";

export default function CheckoutPage() {
  const router = useRouter();
  const { user } = useUser();
  const { items, totalPrice } = useCart();
  const createOrder = useMutation(api.orders.createOrder);
  const initializeCartPayment = useAction(api.paystack.initializeCartPayment);

  const [form, setForm] = useState({
    fullName: "",
    phone: "",
    address: "",
    city: "",
    state: "",
    landmark: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  function set(key: keyof typeof form, value: string) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);

    if (
      !form.fullName ||
      !form.phone ||
      !form.address ||
      !form.city ||
      !form.state
    ) {
      setError("Please fill in all required fields.");
      return;
    }
    if (!user?.primaryEmailAddress?.emailAddress) {
      setError("You need to be signed in to check out.");
      return;
    }
    if (items.length === 0) {
      setError("Your bag is empty.");
      return;
    }

    setSubmitting(true);
    try {
      const email = user.primaryEmailAddress.emailAddress;

      const orderId = await createOrder({
        clerkId: user.id,
        email,
        items: items.map((i) => ({
          productId: i.id as any,
          name: i.name,
          price: i.price,
          quantity: i.quantity,
          size: i.size,
          image: i.image,
        })),
        totalAmount: totalPrice,
        shipping: {
          fullName: form.fullName,
          phone: form.phone,
          address: form.address,
          city: form.city,
          state: form.state,
          landmark: form.landmark || undefined,
        },
      });

      const { authorizationUrl } = await initializeCartPayment({
        orderId,
        items: items.map((i) => ({
          productId: i.id as any,
          quantity: i.quantity,
        })),
        email,
      });

      window.location.href = authorizationUrl;
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Checkout failed. Try again.",
      );
      setSubmitting(false);
    }
  }

  return (
    <section className="px-6 md:px-12 py-10 md:py-16 max-w-2xl mx-auto">
      <h1 className="font-display text-3xl md:text-4xl tracking-wide mb-2">
        Shipping Details
      </h1>
      <p className="text-sm mb-10" style={{ color: "var(--muted)" }}>
        We currently ship within Nigeria only.
      </p>

      <form onSubmit={handleSubmit} className="flex flex-col gap-5">
        <div className="flex flex-col gap-1.5">
          <label className="font-display text-xs tracking-widest uppercase">
            Full Name *
          </label>
          <input
            value={form.fullName}
            onChange={(e) => set("fullName", e.target.value)}
            className="border px-4 py-3 text-sm"
            style={{ borderColor: "rgba(0,0,0,0.2)" }}
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label className="font-display text-xs tracking-widest uppercase">
            Phone Number *
          </label>
          <input
            value={form.phone}
            onChange={(e) => set("phone", e.target.value)}
            placeholder="e.g. 08012345678"
            className="border px-4 py-3 text-sm"
            style={{ borderColor: "rgba(0,0,0,0.2)" }}
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label className="font-display text-xs tracking-widest uppercase">
            Delivery Address *
          </label>
          <input
            value={form.address}
            onChange={(e) => set("address", e.target.value)}
            placeholder="Street address"
            className="border px-4 py-3 text-sm"
            style={{ borderColor: "rgba(0,0,0,0.2)" }}
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="flex flex-col gap-1.5">
            <label className="font-display text-xs tracking-widest uppercase">
              City / Town *
            </label>
            <input
              value={form.city}
              onChange={(e) => set("city", e.target.value)}
              className="border px-4 py-3 text-sm"
              style={{ borderColor: "rgba(0,0,0,0.2)" }}
            />
          </div>
          <div className="flex flex-col gap-1.5">
            <label className="font-display text-xs tracking-widest uppercase">
              State *
            </label>
            <select
              value={form.state}
              onChange={(e) => set("state", e.target.value)}
              className="border px-4 py-3 text-sm bg-transparent"
              style={{ borderColor: "rgba(0,0,0,0.2)" }}
            >
              <option value="">Select state</option>
              {NIGERIAN_STATES.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="flex flex-col gap-1.5">
          <label className="font-display text-xs tracking-widest uppercase">
            Landmark (optional)
          </label>
          <input
            value={form.landmark}
            onChange={(e) => set("landmark", e.target.value)}
            className="border px-4 py-3 text-sm"
            style={{ borderColor: "rgba(0,0,0,0.2)" }}
          />
        </div>

        {error && (
          <p className="text-xs" style={{ color: "#c0392b" }}>
            {error}
          </p>
        )}

        <div
          className="flex justify-between items-center py-4 border-t"
          style={{ borderColor: "rgba(0,0,0,0.1)" }}
        >
          <span className="font-display text-sm tracking-widest uppercase">
            Total
          </span>
          <span className="font-display text-xl tracking-wide">
            ${totalPrice.toLocaleString()}
          </span>
        </div>

        <button
          type="submit"
          disabled={submitting}
          className="w-full font-display text-sm tracking-widest uppercase py-4 disabled:opacity-60"
          style={{ background: "var(--black)", color: "var(--white)" }}
        >
          {submitting ? "Processing..." : "Continue to Payment"}
        </button>
      </form>
    </section>
  );
}
