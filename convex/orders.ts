import { v } from "convex/values";
import { query, mutation, internalMutation } from "./_generated/server";

const shippingValidator = v.object({
  fullName: v.string(),
  phone: v.string(),
  address: v.string(),
  city: v.string(),
  state: v.string(),
  landmark: v.optional(v.string()),
});

const itemValidator = v.object({
  productId: v.id("products"),
  name: v.string(),
  price: v.number(),
  quantity: v.number(),
  size: v.string(),
  image: v.string(),
});

const statusValidator = v.union(
  v.literal("pending"),
  v.literal("paid"),
  v.literal("shipped"),
  v.literal("delivered"),
  v.literal("cancelled"),
);

// Called right before sending the user to Paystack — order starts as "pending"
export const createOrder = mutation({
  args: {
    clerkId: v.string(),
    email: v.string(),
    items: v.array(itemValidator),
    totalAmount: v.number(),
    shipping: shippingValidator,
  },
  handler: async (ctx, args) => {
    return await ctx.db.insert("orders", { ...args, status: "pending" });
  },
});

// Called by the Paystack webhook once payment is confirmed
export const markPaid = internalMutation({
  args: { orderId: v.id("orders") },
  handler: async (ctx, { orderId }) => {
    const order = await ctx.db.get(orderId);
    if (!order) return;
    await ctx.db.patch(orderId, { status: "paid" });
  },
});

// Admin — update status from the order detail page
export const updateStatus = mutation({
  args: { id: v.id("orders"), status: statusValidator },
  handler: async (ctx, { id, status }) => {
    await ctx.db.patch(id, { status });
  },
});

// Single order — used by both client detail page and order-success page
export const getById = query({
  args: { id: v.id("orders") },
  handler: async (ctx, { id }) => {
    return await ctx.db.get(id);
  },
});

export const listForUser = query({
  args: { clerkId: v.string() },
  handler: async (ctx, { clerkId }) => {
    const orders = await ctx.db
      .query("orders")
      .withIndex("by_clerkId", (q) => q.eq("clerkId", clerkId))
      .order("desc")
      .collect();

    return orders.filter((o) => o.status !== "pending");
  },
});

export const listAdmin = query({
  args: {},
  handler: async (ctx) => {
    const orders = await ctx.db.query("orders").order("desc").collect();
    return orders.filter((o) => o.status !== "pending");
  },
});

export const stats = query({
  args: {},
  handler: async (ctx) => {
    const all = await ctx.db.query("orders").collect();
    const paidOrLater = all.filter((o) => o.status !== "pending");
    return {
      total: paidOrLater.length,
      completed: paidOrLater.filter((o) => o.status === "delivered").length,
      pending: paidOrLater.filter((o) => o.status === "paid").length,
    };
  },
});

// // Client — a user's own order history
// export const listForUser = query({
//   args: { clerkId: v.string() },
//   handler: async (ctx, { clerkId }) => {
//     return await ctx.db
//       .query("orders")
//       .withIndex("by_clerkId", (q) => q.eq("clerkId", clerkId))
//       .order("desc")
//       .collect();
//   },
// });

// // Admin — all orders
// export const listAdmin = query({
//   args: {},
//   handler: async (ctx) => {
//     return await ctx.db.query("orders").order("desc").collect();
//   },
// });

// // Admin — the three stat cards
// export const stats = query({
//   args: {},
//   handler: async (ctx) => {
//     const all = await ctx.db.query("orders").collect();
//     return {
//       total: all.length,
//       completed: all.filter((o) => o.status === "delivered").length,
//       pending: all.filter((o) => o.status === "pending").length,
//     };
//   },
// });
