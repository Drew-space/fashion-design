// "use node";
// import { v } from "convex/values";
// import { action } from "./_generated/server";
// import { api } from "./_generated/api";

// // export const initializePayment = action({
// //   args: {
// //     productId: v.id("products"),
// //     quantity: v.number(),
// //     email: v.string(),
// //   },
// //   returns: v.object({
// //     authorizationUrl: v.string(),
// //     reference: v.string(),
// //   }),
// //   handler: async (
// //     ctx,
// //     args,
// //   ): Promise<{ authorizationUrl: string; reference: string }> => {
// //     const product = await ctx.runQuery(api.products.getById, {
// //       id: args.productId,
// //     });
// //     if (!product) throw new Error("Product not found");
// //     if (product.stock < args.quantity) throw new Error("Not enough stock");

// //     const amount = product.price * args.quantity * 100;

// //     const res = await fetch("https://api.paystack.co/transaction/initialize", {
// //       method: "POST",
// //       headers: {
// //         Authorization: `Bearer ${process.env.PAYSTACK_SECRET_KEY}`,
// //         "Content-Type": "application/json",
// //       },
// //       body: JSON.stringify({
// //         email: args.email,
// //         amount,
// //         metadata: { productId: args.productId, quantity: args.quantity },
// //       }),
// //     });

// //     const data = await res.json();
// //     if (!data.status) throw new Error(data.message);

// //     return {
// //       authorizationUrl: data.data.authorization_url as string,
// //       reference: data.data.reference as string,
// //     };
// //   },
// // });
// export const initializeCartPayment = action({
//   args: {
//     items: v.array(
//       v.object({
//         productId: v.id("products"),
//         quantity: v.number(),
//       }),
//     ),
//     email: v.string(),
//   },
//   returns: v.object({
//     authorizationUrl: v.string(),
//     reference: v.string(),
//   }),
//   handler: async (
//     ctx,
//     args,
//   ): Promise<{ authorizationUrl: string; reference: string }> => {
//     let totalAmount = 0;

//     for (const item of args.items) {
//       const product = await ctx.runQuery(api.products.getById, {
//         id: item.productId,
//       });
//       if (!product) throw new Error("Product not found");
//       if (product.stock < item.quantity) {
//         throw new Error(`Not enough stock for ${product.name}`);
//       }
//       totalAmount += product.price * item.quantity * 100;
//     }

//     const res = await fetch("https://api.paystack.co/transaction/initialize", {
//       method: "POST",
//       headers: {
//         Authorization: `Bearer ${process.env.PAYSTACK_SECRET_KEY}`,
//         "Content-Type": "application/json",
//       },
//       body: JSON.stringify({
//         email: args.email,
//         amount: totalAmount,
//         metadata: { items: args.items },
//       }),
//     });

//     const data = await res.json();
//     if (!data.status) throw new Error(data.message);

//     return {
//       authorizationUrl: data.data.authorization_url as string,
//       reference: data.data.reference as string,
//     };
//   },
// });
"use node";
import { v } from "convex/values";
import { action } from "./_generated/server";
import { api } from "./_generated/api";

export const initializeCartPayment = action({
  args: {
    orderId: v.id("orders"), // add this
    items: v.array(
      v.object({
        productId: v.id("products"),
        quantity: v.number(),
      }),
    ),
    email: v.string(),
  },
  returns: v.object({
    authorizationUrl: v.string(),
    reference: v.string(),
  }),
  handler: async (
    ctx,
    args,
  ): Promise<{ authorizationUrl: string; reference: string }> => {
    let totalAmount = 0;

    for (const item of args.items) {
      const product = await ctx.runQuery(api.products.getById, {
        id: item.productId,
      });
      if (!product) throw new Error("Product not found");
      if (product.stock < item.quantity) {
        throw new Error(`Not enough stock for ${product.name}`);
      }
      totalAmount += product.price * item.quantity * 100;
    }

    const res = await fetch("https://api.paystack.co/transaction/initialize", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${process.env.PAYSTACK_SECRET_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        email: args.email,
        amount: totalAmount,
        reference: args.orderId, // use the order id as the Paystack reference
        metadata: { items: args.items, orderId: args.orderId },
        callback_url: `${process.env.NEXT_PUBLIC_SITE_URL}/order-success`,
      }),
    });

    const data = await res.json();
    if (!data.status) throw new Error(data.message);

    return {
      authorizationUrl: data.data.authorization_url as string,
      reference: data.data.reference as string,
    };
  },
});
