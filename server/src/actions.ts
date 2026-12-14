import {
defineAction,
z,
type ActionsModule,
} from "@hatch/space-sdk";
import { asc, desc, eq, and } from "drizzle-orm";
import * as schema from "./schema";

const cartItemSchema = z.object({
  id: z.number(),
  productId: z.string(),
  size: z.string(),
  qty: z.number(),
  design: z.string(),
});

const orderSchema = z.object({
  id: z.number(),
  code: z.string(),
  total: z.number(),
  payment: z.string(),
  itemCount: z.number(),
  createdAt: z.string(),
});

const stateResponse = z.object({
  cart: z.array(cartItemSchema),
  wishlist: z.array(z.string()),
  orders: z.array(orderSchema),
});

export const Actions = {
  getState: defineAction({
    description:
      "Returns the shopper's cart items, wishlist product ids and recent orders for the sneaker store.",
    request: z.object({}),
    response: stateResponse,
    async handler(ctx): Promise<z.infer<typeof stateResponse>> {
      const db = ctx.db<typeof schema>();
      const cart = await db
        .select()
        .from(schema.cartItems)
        .orderBy(asc(schema.cartItems.id));
      const wish = await db.select().from(schema.wishlist);
      const recent = await db
        .select()
        .from(schema.orders)
        .orderBy(desc(schema.orders.id))
        .limit(5);
      return {
        cart: cart.map((c) => ({
          id: c.id,
          productId: c.productId,
          size: c.size,
          qty: c.qty,
          design: c.design,
        })),
        wishlist: wish.map((w) => w.productId),
        orders: recent.map((o) => {
          let itemCount = 0;
          try {
            const parsed: unknown = JSON.parse(o.itemsJson);
            if (Array.isArray(parsed)) {
              itemCount = parsed.reduce(
                (sum: number, it: { qty?: number }) => sum + (it.qty ?? 0),
                0,
              );
            }
          } catch {
            itemCount = 0;
          }
          return {
            id: o.id,
            code: o.code,
            total: o.total,
            payment: o.payment,
            itemCount,
            createdAt: o.createdAt.toISOString(),
          };
        }),
      };
    },
  }),

  addToCart: defineAction({
    description:
      "Adds a sneaker (product id, UK size, quantity) to the cart, merging with an existing line of the same product and size.",
    request: z.object({
      productId: z.string().trim().min(1).max(64),
      size: z.string().trim().min(1).max(8),
      qty: z.number().int().min(1).max(10).default(1),
      design: z.string().trim().max(40)
        .regex(/^(#[0-9a-fA-F]{6}(,#[0-9a-fA-F]{6}){3})?$/)
        .default(""),
    }),
    response: z.object({ ok: z.literal(true) }),
    async handler(ctx, args): Promise<{ ok: true }> {
      const db = ctx.db<typeof schema>();
      const existing = await db
        .select()
        .from(schema.cartItems)
        .where(
          and(
            eq(schema.cartItems.productId, args.productId),
            eq(schema.cartItems.size, args.size),
            eq(schema.cartItems.design, args.design),
          ),
        );
      const line = existing[0];
      if (line) {
        await db
          .update(schema.cartItems)
          .set({ qty: Math.min(10, line.qty + args.qty) })
          .where(eq(schema.cartItems.id, line.id));
      } else {
        await db.insert(schema.cartItems).values({
          productId: args.productId,
          size: args.size,
          qty: args.qty,
          design: args.design,
        });
      }
      ctx.invalidateQueries();
      return { ok: true };
    },
  }),

  setCartQty: defineAction({
    description:
      "Sets a cart line's quantity; a quantity of zero removes the line.",
    request: z.object({
      id: z.number().int().positive(),
      qty: z.number().int().min(0).max(10),
    }),
    response: z.object({ ok: z.literal(true) }),
    async handler(ctx, args): Promise<{ ok: true }> {
      const db = ctx.db<typeof schema>();
      if (args.qty === 0) {
        await db
          .delete(schema.cartItems)
          .where(eq(schema.cartItems.id, args.id));
      } else {
        await db
          .update(schema.cartItems)
          .set({ qty: args.qty })
          .where(eq(schema.cartItems.id, args.id));
      }
      ctx.invalidateQueries();
      return { ok: true };
    },
  }),

  toggleWishlist: defineAction({
    description: "Adds a product to the wishlist, or removes it if already saved.",
    request: z.object({ productId: z.string().trim().min(1).max(64) }),
    response: z.object({ wishlisted: z.boolean() }),
    async handler(ctx, args) {
      const db = ctx.db<typeof schema>();
      const existing = await db
        .select()
        .from(schema.wishlist)
        .where(eq(schema.wishlist.productId, args.productId));
      let wishlisted: boolean;
      if (existing[0]) {
        await db
          .delete(schema.wishlist)
          .where(eq(schema.wishlist.productId, args.productId));
        wishlisted = false;
      } else {
        await db
          .insert(schema.wishlist)
          .values({ productId: args.productId });
        wishlisted = true;
      }
      ctx.invalidateQueries();
      return { wishlisted };
    },
  }),

  placeOrder: defineAction({
    description:
      "Places an order from the cart lines with delivery details and payment method, applies the STRYDE10 promo when given, clears the cart and returns the order code and totals.",
    request: z.object({
      name: z.string().trim().min(2).max(80),
      phone: z.string().trim().min(11).max(20),
      address: z.string().trim().min(8).max(300),
      payment: z.enum(["cod", "bkash", "nagad"]),
      promoCode: z.string().trim().max(24).default(""),
      vipTier: z.enum(["", "SILVER", "GOLD", "BLACK"]).default(""),
      items: z
        .array(
          z.object({
            productId: z.string().min(1).max(64),
            name: z.string().min(1).max(120),
            size: z.string().min(1).max(8),
            qty: z.number().int().min(1).max(10),
            price: z.number().int().min(1).max(1000000),
          }),
        )
        .min(1)
        .max(50),
    }),
    response: z.object({
      code: z.string(),
      subtotal: z.number(),
      discount: z.number(),
      delivery: z.number(),
      total: z.number(),
    }),
    async handler(ctx, args) {
      const db = ctx.db<typeof schema>();
      const subtotal = args.items.reduce(
        (sum, it) => sum + it.price * it.qty,
        0,
      );
      const prior = await db.select().from(schema.orders).where(eq(schema.orders.phone, args.phone));
      const lifetime = prior.reduce((sum, o) => sum + o.total, 0);
      const earnedTier = lifetime >= 40000 ? "BLACK" : lifetime >= 15000 ? "GOLD" : "SILVER";
      const tierRank = { "": 0, SILVER: 1, GOLD: 2, BLACK: 3 } as const;
      const effectiveTier = tierRank[args.vipTier] <= tierRank[earnedTier] ? args.vipTier : earnedTier;
      const vipRate = effectiveTier === "BLACK" ? 0.15 : effectiveTier === "GOLD" ? 0.1 : effectiveTier === "SILVER" ? 0.05 : 0;
      const promoRate = args.promoCode.toUpperCase() === "STRYDE10" ? 0.1 : 0;
      const discount = Math.round(subtotal * (vipRate + promoRate));
      const delivery =
        effectiveTier === "GOLD" || effectiveTier === "BLACK" || subtotal - discount >= 5000 ? 0 : 120;
      const total = subtotal - discount + delivery;
      const code = `STRYDE-${Math.floor(1000 + Math.random() * 9000)}`;
      await db.batch([
        db.insert(schema.orders).values({
          code,
          name: args.name,
          phone: args.phone,
          address: args.address,
          payment: args.payment,
          itemsJson: JSON.stringify(args.items),
          subtotal,
          discount,
          delivery,
          total,
        }),
        db.delete(schema.cartItems),
      ]);
      ctx.invalidateQueries();
      return { code, subtotal, discount, delivery, total };
    },
  }),

  subscribe: defineAction({
    description:
      "Saves an email or phone number for new-drop alerts; duplicates are accepted quietly.",
    request: z.object({ contact: z.string().trim().min(5).max(120) }),
    response: z.object({ ok: z.literal(true) }),
    async handler(ctx, args): Promise<{ ok: true }> {
      const db = ctx.db<typeof schema>();
      await db
        .insert(schema.subscribers)
        .values({ contact: args.contact })
        .onConflictDoNothing();
      return { ok: true };
    },
  }),
} satisfies ActionsModule;
