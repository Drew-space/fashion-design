// "use client";
// import { use } from "react";
// import { useQuery, useMutation } from "convex/react";
// import { api } from "@/convex/_generated/api";
// import { Id } from "@/convex/_generated/dataModel";
// import { toast } from "sonner";
// import {
//   Select,
//   SelectContent,
//   SelectItem,
//   SelectTrigger,
//   SelectValue,
// } from "@/components/ui/select";
// import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

// export default function AdminOrderDetailPage({
//   params,
// }: {
//   params: Promise<{ id: string }>;
// }) {
//   const { id } = use(params);
//   const order = useQuery(api.orders.getById, { id: id as Id<"orders"> });
//   const updateStatus = useMutation(api.orders.updateStatus);

//   if (order === undefined) return null;
//   if (order === null) return <p className="p-8">Order not found.</p>;
//   async function handleStatusChange(
//     status: "pending" | "paid" | "shipped" | "delivered" | "cancelled" | null,
//   ) {
//     if (!status) return;
//     try {
//       await updateStatus({ id: id as Id<"orders">, status });
//       toast.success("Order status updated");
//     } catch {
//       toast.error("Failed to update status");
//     }
//   }

//   return (
//     <div className="flex flex-1 flex-col gap-6 p-4 max-w-3xl">
//       <div className="flex justify-between items-center">
//         <h1 className="text-lg font-medium">
//           Order #{order._id.slice(-6).toUpperCase()}
//         </h1>
//         <Select defaultValue={order.status} onValueChange={handleStatusChange}>
//           <SelectTrigger className="w-44 h-9 text-sm">
//             <SelectValue />
//           </SelectTrigger>
//           <SelectContent>
//             <SelectItem value="pending">Pending</SelectItem>
//             <SelectItem value="paid">Paid</SelectItem>
//             <SelectItem value="shipped">Shipped</SelectItem>
//             <SelectItem value="delivered">Delivered</SelectItem>
//             <SelectItem value="cancelled">Cancelled</SelectItem>
//           </SelectContent>
//         </Select>
//       </div>

//       <Card>
//         <CardHeader>
//           <CardTitle className="text-sm font-medium">Items Ordered</CardTitle>
//         </CardHeader>
//         <CardContent className="flex flex-col gap-3">
//           {order.items.map((item, i) => (
//             <div key={i} className="flex justify-between text-sm">
//               <span>
//                 {item.name} ({item.size}) × {item.quantity}
//               </span>
//               <span>${(item.price * item.quantity).toLocaleString()}</span>
//             </div>
//           ))}
//           <div className="flex justify-between text-sm font-medium pt-2 border-t">
//             <span>Total</span>
//             <span>${order.totalAmount.toLocaleString()}</span>
//           </div>
//         </CardContent>
//       </Card>

//       <Card>
//         <CardHeader>
//           <CardTitle className="text-sm font-medium">
//             Shipping Details
//           </CardTitle>
//         </CardHeader>
//         <CardContent className="text-sm text-muted-foreground flex flex-col gap-1">
//           <p>{order.shipping.fullName}</p>
//           <p>{order.shipping.phone}</p>
//           <p>{order.email}</p>
//           <p>{order.shipping.address}</p>
//           <p>
//             {order.shipping.city}, {order.shipping.state}
//           </p>
//           {order.shipping.landmark && (
//             <p>Landmark: {order.shipping.landmark}</p>
//           )}
//         </CardContent>
//       </Card>
//     </div>
//   );
// }
"use client";
import { use, useState, useEffect } from "react";
import { useQuery, useMutation } from "convex/react";
import { api } from "@/convex/_generated/api";
import { Id } from "@/convex/_generated/dataModel";
import { toast } from "sonner";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

type Status = "pending" | "paid" | "shipped" | "delivered" | "cancelled";

export default function AdminOrderDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const orderQuery = useQuery(api.orders.getById, { id: id as Id<"orders"> });
  const updateStatus = useMutation(api.orders.updateStatus);

  const [status, setStatus] = useState<Status | null>(null);

  useEffect(() => {
    if (orderQuery) setStatus(orderQuery.status);
  }, [orderQuery?.status]);

  if (orderQuery === undefined) return null;
  if (orderQuery === null) return <p className="p-8">Order not found.</p>;

  const order = orderQuery; // now narrowed to non-null, safe in closures below

  async function handleStatusChange(newStatus: Status | null) {
    if (!newStatus) return;
    setStatus(newStatus);
    try {
      await updateStatus({ id: id as Id<"orders">, status: newStatus });
      toast.success("Order status updated");
    } catch {
      toast.error("Failed to update status");
      setStatus(order.status); // now type-safe
    }
  }

  return (
    <div className="flex flex-1 flex-col gap-6 p-4 max-w-3xl">
      <div className="flex justify-between items-center">
        <h1 className="text-lg font-medium">
          Order #{order._id.slice(-6).toUpperCase()}
        </h1>
        <Select value={status ?? undefined} onValueChange={handleStatusChange}>
          <SelectTrigger className="w-44 h-9 text-sm">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="pending">Pending</SelectItem>
            <SelectItem value="paid">Paid</SelectItem>
            <SelectItem value="shipped">Shipped</SelectItem>
            <SelectItem value="delivered">Delivered</SelectItem>
            <SelectItem value="cancelled">Cancelled</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-sm font-medium">Items Ordered</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col gap-3">
          {order.items.map((item, i) => (
            <div key={i} className="flex justify-between text-sm">
              <span>
                {item.name} ({item.size}) × {item.quantity}
              </span>
              <span>${(item.price * item.quantity).toLocaleString()}</span>
            </div>
          ))}
          <div className="flex justify-between text-sm font-medium pt-2 border-t">
            <span>Total</span>
            <span>${order.totalAmount.toLocaleString()}</span>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-sm font-medium">
            Shipping Details
          </CardTitle>
        </CardHeader>
        <CardContent className="text-sm text-muted-foreground flex flex-col gap-1">
          <p>{order.shipping.fullName}</p>
          <p>{order.shipping.phone}</p>
          <p>{order.email}</p>
          <p>
            {order.shipping.city}, {order.shipping.state}
          </p>
          {order.shipping.landmark && (
            <p>Landmark: {order.shipping.landmark}</p>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

// export default function AdminOrderDetailPage({
//   params,
// }: {
//   params: Promise<{ id: string }>;
// }) {
//   const { id } = use(params);
//   const order = useQuery(api.orders.getById, { id: id as Id<"orders"> });
//   const updateStatus = useMutation(api.orders.updateStatus);

//   const [status, setStatus] = useState<Status | null>(null);

//   useEffect(() => {
//     if (order) setStatus(order.status);
//   }, [order?.status]);

//   if (order === undefined) return null;
//   if (order === null) return <p className="p-8">Order not found.</p>;
//   const order = orderQuery;
//   async function handleStatusChange(newStatus: Status | null) {
//     if (!newStatus) return;
//     setStatus(newStatus); // update locally right away
//     try {
//       await updateStatus({ id: id as Id<"orders">, status: newStatus });
//       toast.success("Order status updated");
//     } catch {
//       toast.error("Failed to update status");
//       setStatus(order.status); // revert on failure
//     }
//   }

//   return (
//     <div className="flex flex-1 flex-col gap-6 p-4 max-w-3xl">
//       <div className="flex justify-between items-center">
//         <h1 className="text-lg font-medium">
//           Order #{order._id.slice(-6).toUpperCase()}
//         </h1>
//         <Select value={status ?? undefined} onValueChange={handleStatusChange}>
//           <SelectTrigger className="w-44 h-9 text-sm">
//             <SelectValue />
//           </SelectTrigger>
//           <SelectContent>
//             <SelectItem value="pending">Pending</SelectItem>
//             <SelectItem value="paid">Paid</SelectItem>
//             <SelectItem value="shipped">Shipped</SelectItem>
//             <SelectItem value="delivered">Delivered</SelectItem>
//             <SelectItem value="cancelled">Cancelled</SelectItem>
//           </SelectContent>
//         </Select>
//       </div>

//       <Card>
//         <CardHeader>
//           <CardTitle className="text-sm font-medium">Items Ordered</CardTitle>
//         </CardHeader>
//         <CardContent className="flex flex-col gap-3">
//           {order.items.map((item, i) => (
//             <div key={i} className="flex justify-between text-sm">
//               <span>
//                 {item.name} ({item.size}) × {item.quantity}
//               </span>
//               <span>${(item.price * item.quantity).toLocaleString()}</span>
//             </div>
//           ))}
//           <div className="flex justify-between text-sm font-medium pt-2 border-t">
//             <span>Total</span>
//             <span>${order.totalAmount.toLocaleString()}</span>
//           </div>
//         </CardContent>
//       </Card>

//       <Card>
//         <CardHeader>
//           <CardTitle className="text-sm font-medium">
//             Shipping Details
//           </CardTitle>
//         </CardHeader>
//         <CardContent className="text-sm text-muted-foreground flex flex-col gap-1">
//           <p>{order.shipping.fullName}</p>
//           <p>{order.shipping.phone}</p>
//           <p>{order.email}</p>
//           <p>{order.shipping.address}</p>
//           <p>
//             {order.shipping.city}, {order.shipping.state}
//           </p>
//           {order.shipping.landmark && (
//             <p>Landmark: {order.shipping.landmark}</p>
//           )}
//         </CardContent>
//       </Card>
//     </div>
//   );
// }
