// import { api } from "./_generated/api";
// import { Webhook } from "./../node_modules/svix/src/webhook";
// import { WebhookEvent } from "./../node_modules/@clerk/backend/dist/api/resources/Webhooks.d";
// import { httpRouter } from "convex/server";
// import { httpAction } from "./_generated/server";
// import { internal } from "./_generated/api";
// import crypto from "crypto";
// const http = httpRouter();

// const clerkwebhook = httpAction(async (ctx, request) => {
//   const webhookSecret = process.env.CLERK_WEBHOOK_SECRET;
//   if (!webhookSecret) {
//     throw new Error("Missing CLERK_WEBHOOK_SECRET environment variable ");
//   }

//   const svix_id = request.headers.get("svix-id");
//   const svix_signature = request.headers.get("svix-signature");
//   const svix_timestamp = request.headers.get("svix-timestamp");
//   if (!svix_id || !svix_signature || !svix_timestamp) {
//     return new Response("Error occured --- no svix headers", { status: 400 });
//   }

//   const payload = await request.json();
//   const body = JSON.stringify(payload);

//   const wh = new Webhook(webhookSecret);
//   let evt: WebhookEvent;

//   try {
//     evt = wh.verify(body, {
//       "svix-id": svix_id,
//       "svix-signature": svix_signature,
//       "svix-timestamp": svix_timestamp,
//     }) as WebhookEvent;
//   } catch (error) {
//     console.log("error verifying the webhook", error);
//     return new Response("error occured", { status: 400 });
//   }

//   const eventType = evt.type;

//   if (eventType === "user.created") {
//     const { email_addresses, first_name, id, last_name, image_url, username } =
//       evt.data;
//     // const eventData = evt.data;
//     const email = email_addresses[0]?.email_address;
//     const name = `${first_name || ""} ${last_name || ""}`.trim();

//     try {
//       await ctx.runMutation(api.users.createUser, {
//         email,
//         name,
//         clerkId: id,
//         imageUrl: image_url || "",
//         username: username || email.split("@")[0],
//       });
//     } catch (error) {
//       console.log("error creating user in convex", error);
//       return new Response("error occured", { status: 500 });
//     }
//   }

//   return new Response("Webhook processed successfully", { status: 200 });
// });

// http.route({
//   path: "/clerk-webhook",
//   method: "POST",
//   handler: clerkwebhook,
// });

// export default http;

// // ...keep your existing clerkwebhook handler as-is...

// const paystackWebhook = httpAction(async (ctx, request) => {
//   const secret = process.env.PAYSTACK_SECRET_KEY;
//   if (!secret) throw new Error("Missing PAYSTACK_SECRET_KEY");

//   const body = await request.text();
//   const signature = request.headers.get("x-paystack-signature");

//   const hash = crypto.createHmac("sha512", secret).update(body).digest("hex");
//   if (hash !== signature) {
//     return new Response("Invalid signature", { status: 401 });
//   }

//   const event = JSON.parse(body);

//   if (event.event === "charge.success") {
//     const { productId, quantity } = event.data.metadata;
//     await ctx.runMutation(internal.products.decrementStock, {
//       productId,
//       quantity: Number(quantity),
//     });
//   }

//   return new Response("OK", { status: 200 });
// });

// http.route({
//   path: "/paystack-webhook",
//   method: "POST",
//   handler: paystackWebhook,
// });

// export default http;

import { api, internal } from "./_generated/api";
import { Webhook } from "./../node_modules/svix/src/webhook";
import { WebhookEvent } from "./../node_modules/@clerk/backend/dist/api/resources/Webhooks.d";
import { httpRouter } from "convex/server";
import { httpAction } from "./_generated/server";

const http = httpRouter();

const clerkwebhook = httpAction(async (ctx, request) => {
  const webhookSecret = process.env.CLERK_WEBHOOK_SECRET;
  if (!webhookSecret) {
    throw new Error("Missing CLERK_WEBHOOK_SECRET environment variable ");
  }

  const svix_id = request.headers.get("svix-id");
  const svix_signature = request.headers.get("svix-signature");
  const svix_timestamp = request.headers.get("svix-timestamp");
  if (!svix_id || !svix_signature || !svix_timestamp) {
    return new Response("Error occured --- no svix headers", { status: 400 });
  }

  const payload = await request.json();
  const body = JSON.stringify(payload);

  const wh = new Webhook(webhookSecret);
  let evt: WebhookEvent;

  try {
    evt = wh.verify(body, {
      "svix-id": svix_id,
      "svix-signature": svix_signature,
      "svix-timestamp": svix_timestamp,
    }) as WebhookEvent;
  } catch (error) {
    console.log("error verifying the webhook", error);
    return new Response("error occured", { status: 400 });
  }

  const eventType = evt.type;

  if (eventType === "user.created") {
    const { email_addresses, first_name, id, last_name, image_url, username } =
      evt.data;
    const email = email_addresses[0]?.email_address;
    const name = `${first_name || ""} ${last_name || ""}`.trim();

    try {
      await ctx.runMutation(api.users.createUser, {
        email,
        name,
        clerkId: id,
        imageUrl: image_url || "",
        username: username || email.split("@")[0],
      });
    } catch (error) {
      console.log("error creating user in convex", error);
      return new Response("error occured", { status: 500 });
    }
  }

  return new Response("Webhook processed successfully", { status: 200 });
});

// const paystackWebhook = httpAction(async (ctx, request) => {
//   const secret = process.env.PAYSTACK_SECRET_KEY;
//   if (!secret) throw new Error("Missing PAYSTACK_SECRET_KEY");

//   const body = await request.text();
//   const signature = request.headers.get("x-paystack-signature");

//   const hash = crypto.createHmac("sha512", secret).update(body).digest("hex");
//   if (hash !== signature) {
//     return new Response("Invalid signature", { status: 401 });
//   }

//   const event = JSON.parse(body);

//   if (event.event === "charge.success") {
//     const { productId, quantity } = event.data.metadata;
//     await ctx.runMutation(internal.products.decrementStock, {
//       productId,
//       quantity: Number(quantity),
//     });
//   }

//   return new Response("OK", { status: 200 });
// });

const paystackWebhook = httpAction(async (ctx, request) => {
  const secret = process.env.PAYSTACK_SECRET_KEY;
  if (!secret) throw new Error("Missing PAYSTACK_SECRET_KEY");

  const body = await request.text();
  const signature = request.headers.get("x-paystack-signature");

  const key = await crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(secret),
    { name: "HMAC", hash: "SHA-512" },
    false,
    ["sign"],
  );

  const signatureBuffer = await crypto.subtle.sign(
    "HMAC",
    key,
    new TextEncoder().encode(body),
  );

  const hash = Array.from(new Uint8Array(signatureBuffer))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");

  if (hash !== signature) {
    return new Response("Invalid signature", { status: 401 });
  }

  const event = JSON.parse(body);

  // if (event.event === "charge.success") {
  //   const { productId, quantity } = event.data.metadata;
  //   await ctx.runMutation(internal.products.decrementStock, {
  //     productId,
  //     quantity: Number(quantity),
  //   });
  // }

  if (event.event === "charge.success") {
    const metadata = event.data.metadata;

    if (metadata.items) {
      // cart checkout
      for (const item of metadata.items) {
        await ctx.runMutation(internal.products.decrementStock, {
          productId: item.productId,
          quantity: Number(item.quantity),
        });
      }
    } else {
      // single "Buy Now" checkout
      await ctx.runMutation(internal.products.decrementStock, {
        productId: metadata.productId,
        quantity: Number(metadata.quantity),
      });
    }
  }

  return new Response("OK", { status: 200 });
});

http.route({
  path: "/clerk-webhook",
  method: "POST",
  handler: clerkwebhook,
});

http.route({
  path: "/paystack-webhook",
  method: "POST",
  handler: paystackWebhook,
});

export default http;
