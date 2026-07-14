// "use client";
// import {
//   createContext,
//   useContext,
//   useState,
//   useCallback,
//   ReactNode,
// } from "react";

// export type CartItem = {
//   id: string;
//   slug: string;
//   name: string;
//   price: number;
//   size: string;
//   quantity: number;
//   image: string;
//   stock: number; // add this
// };

// type CartContextType = {
//   items: CartItem[];
//   isOpen: boolean;
//   openCart: () => void;
//   closeCart: () => void;
//   addItem: (item: Omit<CartItem, "quantity">) => void;
//   removeItem: (id: string, size: string) => void;
//   updateQty: (id: string, size: string, quantity: number) => void;
//   totalCount: number;
//   totalPrice: number;
// };

// const CartContext = createContext<CartContextType | null>(null);

// export function CartProvider({ children }: { children: ReactNode }) {
//   const [items, setItems] = useState<CartItem[]>([]);
//   const [isOpen, setIsOpen] = useState(false);

//   const openCart = useCallback(() => setIsOpen(true), []);
//   const closeCart = useCallback(() => setIsOpen(false), []);

//   // const addItem = useCallback((newItem: Omit<CartItem, "quantity">) => {
//   //   setItems((prev) => {
//   //     const existing = prev.find(
//   //       (i) => i.id === newItem.id && i.size === newItem.size,
//   //     );
//   //     if (existing) {
//   //       return prev.map((i) =>
//   //         i.id === newItem.id && i.size === newItem.size
//   //           ? { ...i, quantity: i.quantity + 1 }
//   //           : i,
//   //       );
//   //     }
//   //     return [...prev, { ...newItem, quantity: 1 }];
//   //   });
//   //   setIsOpen(true);
//   // }, []);

//   const addItem = useCallback((newItem: Omit<CartItem, "quantity">) => {
//     setItems((prev) => {
//       const existing = prev.find(
//         (i) => i.id === newItem.id && i.size === newItem.size,
//       );
//       if (existing) {
//         if (existing.quantity >= existing.stock) return prev; // already maxed
//         return prev.map((i) =>
//           i.id === newItem.id && i.size === newItem.size
//             ? { ...i, quantity: i.quantity + 1 }
//             : i,
//         );
//       }
//       return [...prev, { ...newItem, quantity: 1 }];
//     });
//     setIsOpen(true);
//   }, []);

//   const removeItem = useCallback((id: string, size: string) => {
//     setItems((prev) => prev.filter((i) => !(i.id === id && i.size === size)));
//   }, []);

//   // const updateQty = useCallback(
//   //   (id: string, size: string, quantity: number) => {
//   //     if (quantity < 1) return;
//   //     setItems((prev) =>
//   //       prev.map((i) =>
//   //         i.id === id && i.size === size ? { ...i, quantity } : i,
//   //       ),
//   //     );
//   //   },
//   //   [],
//   // );
//   const updateQty = useCallback(
//     (id: string, size: string, quantity: number) => {
//       if (quantity < 1) return;
//       setItems((prev) =>
//         prev.map((i) =>
//           i.id === id && i.size === size
//             ? { ...i, quantity: Math.min(quantity, i.stock) } // clamp here
//             : i,
//         ),
//       );
//     },
//     [],
//   );

//   const totalCount = items.reduce((s, i) => s + i.quantity, 0);
//   const totalPrice = items.reduce((s, i) => s + i.price * i.quantity, 0);

//   return (
//     <CartContext.Provider
//       value={{
//         items,
//         isOpen,
//         openCart,
//         closeCart,
//         addItem,
//         removeItem,
//         updateQty,
//         totalCount,
//         totalPrice,
//       }}
//     >
//       {children}
//     </CartContext.Provider>
//   );
// }

// export function useCart() {
//   const ctx = useContext(CartContext);
//   if (!ctx) throw new Error("useCart must be used inside CartProvider");
//   return ctx;
// }

"use client";
import {
  createContext,
  useContext,
  useState,
  useCallback,
  useEffect,
  ReactNode,
} from "react";

export type CartItem = {
  id: string;
  slug: string;
  name: string;
  price: number;
  size: string;
  quantity: number;
  image: string;
  stock: number;
};

type CartContextType = {
  items: CartItem[];
  isOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
  addItem: (item: Omit<CartItem, "quantity">) => void;
  removeItem: (id: string, size: string) => void;
  updateQty: (id: string, size: string, quantity: number) => void;
  totalCount: number;
  totalPrice: number;
};

const CartContext = createContext<CartContextType | null>(null);
const STORAGE_KEY = "sofia-atelier-cart";

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const [hydrated, setHydrated] = useState(false);

  // Load from localStorage once on mount
  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) setItems(JSON.parse(saved));
    } catch {
      // ignore corrupted storage
    }
    setHydrated(true);
  }, []);

  // Save to localStorage whenever items change (after initial load)
  useEffect(() => {
    if (!hydrated) return;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  }, [items, hydrated]);

  const openCart = useCallback(() => setIsOpen(true), []);
  const closeCart = useCallback(() => setIsOpen(false), []);

  const addItem = useCallback((newItem: Omit<CartItem, "quantity">) => {
    setItems((prev) => {
      const existing = prev.find(
        (i) => i.id === newItem.id && i.size === newItem.size,
      );
      if (existing) {
        if (existing.quantity >= existing.stock) return prev;
        return prev.map((i) =>
          i.id === newItem.id && i.size === newItem.size
            ? { ...i, quantity: i.quantity + 1 }
            : i,
        );
      }
      return [...prev, { ...newItem, quantity: 1 }];
    });
    setIsOpen(true);
  }, []);

  const removeItem = useCallback((id: string, size: string) => {
    setItems((prev) => prev.filter((i) => !(i.id === id && i.size === size)));
  }, []);

  const updateQty = useCallback(
    (id: string, size: string, quantity: number) => {
      if (quantity < 1) return;
      setItems((prev) =>
        prev.map((i) =>
          i.id === id && i.size === size
            ? { ...i, quantity: Math.min(quantity, i.stock) }
            : i,
        ),
      );
    },
    [],
  );

  const totalCount = items.reduce((s, i) => s + i.quantity, 0);
  const totalPrice = items.reduce((s, i) => s + i.price * i.quantity, 0);

  return (
    <CartContext.Provider
      value={{
        items,
        isOpen,
        openCart,
        closeCart,
        addItem,
        removeItem,
        updateQty,
        totalCount,
        totalPrice,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used inside CartProvider");
  return ctx;
}
