// "use client";
// import Image from "next/image";
// import { useState } from "react";
// import { useAction } from "convex/react";
// import { useUser } from "@clerk/nextjs";
// import { api } from "@/convex/_generated/api";

// import { useCart } from "@/providers/CartContext";

// export default function CartDrawer() {
//   const { items, isOpen, closeCart, removeItem, updateQty, totalPrice } =
//     useCart();
//   const { user } = useUser();
//   const initializeCartPayment = useAction(api.paystack.initializeCartPayment);
//   const [checkingOut, setCheckingOut] = useState(false);

//   const handleCheckout = async () => {
//     if (items.length === 0) return;
//     if (!user?.primaryEmailAddress?.emailAddress) return;

//     setCheckingOut(true);
//     try {
//       const { authorizationUrl } = await initializeCartPayment({
//         items: items.map((i) => ({
//           productId: i.id as any,
//           quantity: i.quantity,
//         })),
//         email: user.primaryEmailAddress.emailAddress,
//       });
//       window.location.href = authorizationUrl;
//     } catch (err) {
//       console.error(err);
//       setCheckingOut(false);
//     }
//   };

//   return (
//     <>
//       {isOpen && (
//         <div className="fixed inset-0 z-40 bg-black/50" onClick={closeCart} />
//       )}

//       <div
//         className="fixed top-0 right-0 z-50 h-full w-full max-w-md flex flex-col transition-transform duration-500 ease-[cubic-bezier(0.25,0.46,0.45,0.94)]"
//         style={{
//           background: "var(--white)",
//           transform: isOpen ? "translateX(0)" : "translateX(100%)",
//         }}
//       >
//         <div
//           className="flex items-center justify-between px-6 py-5 border-b"
//           style={{ borderColor: "rgba(0,0,0,0.1)" }}
//         >
//           <span className="font-display text-xl tracking-widest">
//             YOUR BAG ({items.reduce((s, i) => s + i.quantity, 0)})
//           </span>
//           <button
//             onClick={closeCart}
//             className="font-display text-xs tracking-widest uppercase"
//             style={{ color: "var(--muted)" }}
//           >
//             Close ✕
//           </button>
//         </div>

//         <div className="flex-1 overflow-y-auto px-6 py-4 space-y-6">
//           {items.length === 0 ? (
//             <div className="flex flex-col items-center justify-center h-full gap-4 text-center">
//               <p
//                 className="font-display text-4xl tracking-wide"
//                 style={{ color: "var(--muted)" }}
//               >
//                 YOUR BAG IS EMPTY
//               </p>
//               <p
//                 className="text-sm tracking-wide"
//                 style={{ color: "var(--muted)" }}
//               >
//                 Add something beautiful.
//               </p>
//               <button
//                 onClick={closeCart}
//                 className="font-display text-xs tracking-widest uppercase px-8 py-3 mt-4"
//                 style={{ background: "var(--black)", color: "var(--white)" }}
//               >
//                 Continue Shopping
//               </button>
//             </div>
//           ) : (
//             items.map((item) => (
//               <div key={`${item.id}-${item.size}`} className="flex gap-4">
//                 <div className="relative w-24 h-28 flex-shrink-0 overflow-hidden bg-gray-100">
//                   <Image
//                     src={item.image}
//                     alt={item.name}
//                     fill
//                     className="object-cover"
//                     style={{ objectPosition: "center top" }}
//                   />
//                 </div>
//                 <div className="flex-1 flex flex-col justify-between py-1">
//                   <div>
//                     <p className="font-display tracking-wide text-sm leading-tight">
//                       {item.name}
//                     </p>
//                     <p
//                       className="text-xs mt-1 tracking-wide"
//                       style={{ color: "var(--muted)" }}
//                     >
//                       Size: {item.size}
//                     </p>
//                   </div>
//                   <div className="flex items-center justify-between">
//                     <div
//                       className="flex items-center border"
//                       style={{ borderColor: "rgba(0,0,0,0.15)" }}
//                     >
//                       <button
//                         onClick={() =>
//                           updateQty(item.id, item.size, item.quantity - 1)
//                         }
//                         className="w-7 h-7 flex items-center justify-center text-sm font-display"
//                         style={{ color: "var(--muted)" }}
//                       >
//                         −
//                       </button>
//                       <span className="w-6 text-center text-xs font-display">
//                         {item.quantity}
//                       </span>
//                       <button
//                         onClick={() =>
//                           updateQty(item.id, item.size, item.quantity + 1)
//                         }
//                         disabled={item.quantity >= item.stock}
//                         className="w-7 h-7 flex items-center justify-center text-sm font-display disabled:opacity-30 disabled:cursor-not-allowed"
//                         style={{ color: "var(--muted)" }}
//                       >
//                         +
//                       </button>
//                     </div>
//                     <div className="flex items-center gap-3">
//                       <span className="font-display text-sm tracking-wide">
//                         ${(item.price * item.quantity).toLocaleString()}
//                       </span>
//                       <button
//                         onClick={() => removeItem(item.id, item.size)}
//                         className="text-xs"
//                         style={{ color: "var(--muted)" }}
//                       >
//                         ✕
//                       </button>
//                     </div>
//                   </div>
//                   {item.quantity >= item.stock && (
//                     <p
//                       className="text-[10px] mt-1"
//                       style={{ color: "var(--muted)" }}
//                     >
//                       Max stock reached
//                     </p>
//                   )}
//                 </div>
//               </div>
//             ))
//           )}
//         </div>

//         {items.length > 0 && (
//           <div
//             className="px-6 py-6 border-t space-y-4"
//             style={{ borderColor: "rgba(0,0,0,0.1)" }}
//           >
//             <div className="flex justify-between items-center">
//               <span className="font-display text-sm tracking-widest uppercase">
//                 Subtotal
//               </span>
//               <span className="font-display text-lg tracking-wide">
//                 ${totalPrice.toLocaleString()}
//               </span>
//             </div>
//             <button
//               onClick={handleCheckout}
//               disabled={checkingOut}
//               className="w-full font-display text-sm tracking-widest uppercase py-4 flex items-center justify-center gap-3 transition-opacity hover:opacity-90 disabled:opacity-60"
//               style={{ background: "var(--black)", color: "var(--white)" }}
//             >
//               {checkingOut ? "Redirecting..." : "Checkout"}
//             </button>
//           </div>
//         )}
//       </div>
//     </>
//   );
// }
"use client";
import Image from "next/image";
import { useRouter } from "next/navigation";

import { useCart } from "@/providers/CartContext";

export default function CartDrawer() {
  const { items, isOpen, closeCart, removeItem, updateQty, totalPrice } =
    useCart();
  const router = useRouter();

  const handleCheckout = () => {
    if (items.length === 0) return;
    closeCart();
    router.push("/checkout");
  };

  return (
    <>
      {isOpen && (
        <div className="fixed inset-0 z-40 bg-black/50" onClick={closeCart} />
      )}

      <div
        className="fixed top-0 right-0 z-50 h-full w-full max-w-md flex flex-col transition-transform duration-500 ease-[cubic-bezier(0.25,0.46,0.45,0.94)]"
        style={{
          background: "var(--white)",
          transform: isOpen ? "translateX(0)" : "translateX(100%)",
        }}
      >
        <div
          className="flex items-center justify-between px-6 py-5 border-b"
          style={{ borderColor: "rgba(0,0,0,0.1)" }}
        >
          <span className="font-display text-xl tracking-widest">
            YOUR BAG ({items.reduce((s, i) => s + i.quantity, 0)})
          </span>
          <button
            onClick={closeCart}
            className="font-display text-xs tracking-widest uppercase"
            style={{ color: "var(--muted)" }}
          >
            Close ✕
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-4 space-y-6">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full gap-4 text-center">
              <p
                className="font-display text-4xl tracking-wide"
                style={{ color: "var(--muted)" }}
              >
                YOUR BAG IS EMPTY
              </p>
              <p
                className="text-sm tracking-wide"
                style={{ color: "var(--muted)" }}
              >
                Add something beautiful.
              </p>
              <button
                onClick={closeCart}
                className="font-display text-xs tracking-widest uppercase px-8 py-3 mt-4"
                style={{ background: "var(--black)", color: "var(--white)" }}
              >
                Continue Shopping
              </button>
            </div>
          ) : (
            items.map((item) => (
              <div key={`${item.id}-${item.size}`} className="flex gap-4">
                <div className="relative w-24 h-28 flex-shrink-0 overflow-hidden bg-gray-100">
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    className="object-cover"
                    style={{ objectPosition: "center top" }}
                  />
                </div>
                <div className="flex-1 flex flex-col justify-between py-1">
                  <div>
                    <p className="font-display tracking-wide text-sm leading-tight">
                      {item.name}
                    </p>
                    <p
                      className="text-xs mt-1 tracking-wide"
                      style={{ color: "var(--muted)" }}
                    >
                      Size: {item.size}
                    </p>
                  </div>
                  <div className="flex items-center justify-between">
                    <div
                      className="flex items-center border"
                      style={{ borderColor: "rgba(0,0,0,0.15)" }}
                    >
                      <button
                        onClick={() =>
                          updateQty(item.id, item.size, item.quantity - 1)
                        }
                        className="w-7 h-7 flex items-center justify-center text-sm font-display"
                        style={{ color: "var(--muted)" }}
                      >
                        −
                      </button>
                      <span className="w-6 text-center text-xs font-display">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() =>
                          updateQty(item.id, item.size, item.quantity + 1)
                        }
                        disabled={item.quantity >= item.stock}
                        className="w-7 h-7 flex items-center justify-center text-sm font-display disabled:opacity-30 disabled:cursor-not-allowed"
                        style={{ color: "var(--muted)" }}
                      >
                        +
                      </button>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="font-display text-sm tracking-wide">
                        ${(item.price * item.quantity).toLocaleString()}
                      </span>
                      <button
                        onClick={() => removeItem(item.id, item.size)}
                        className="text-xs"
                        style={{ color: "var(--muted)" }}
                      >
                        ✕
                      </button>
                    </div>
                  </div>
                  {item.quantity >= item.stock && (
                    <p
                      className="text-[10px] mt-1"
                      style={{ color: "var(--muted)" }}
                    >
                      Max stock reached
                    </p>
                  )}
                </div>
              </div>
            ))
          )}
        </div>

        {items.length > 0 && (
          <div
            className="px-6 py-6 border-t space-y-4"
            style={{ borderColor: "rgba(0,0,0,0.1)" }}
          >
            <div className="flex justify-between items-center">
              <span className="font-display text-sm tracking-widest uppercase">
                Subtotal
              </span>
              <span className="font-display text-lg tracking-wide">
                ${totalPrice.toLocaleString()}
              </span>
            </div>
            <button
              onClick={handleCheckout}
              className="w-full font-display text-sm tracking-widest uppercase py-4 flex items-center justify-center gap-3 transition-opacity hover:opacity-90"
              style={{ background: "var(--black)", color: "var(--white)" }}
            >
              Checkout
            </button>
          </div>
        )}
      </div>
    </>
  );
}
