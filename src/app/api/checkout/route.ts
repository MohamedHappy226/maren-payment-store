import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { getStripe } from "@/lib/stripe";

type CartLine = { productId: string; size: string; color: string; quantity: number };

export async function POST(req: Request) {
  const session = await auth();
  if (!session?.user) {
    return NextResponse.json({ error: "You must be signed in to check out." }, { status: 401 });
  }

  const stripe = getStripe();
  if (!stripe) {
    return NextResponse.json(
      {
        error:
          "Stripe isn't configured yet. Add STRIPE_SECRET_KEY and NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY to .env with your free test keys from the Stripe dashboard, then restart the server.",
      },
      { status: 501 }
    );
  }

  const body = await req.json().catch(() => null);
  const cartItems: CartLine[] = Array.isArray(body?.items) ? body.items : [];
  if (cartItems.length === 0) {
    return NextResponse.json({ error: "Your cart is empty." }, { status: 400 });
  }

  const products = await prisma.product.findMany({
    where: { id: { in: cartItems.map((i) => i.productId) } },
  });
  const productMap = new Map(products.map((p) => [p.id, p]));

  const orderItemsData = [];
  let subtotal = 0;
  for (const line of cartItems) {
    const product = productMap.get(line.productId);
    if (!product) continue;
    const quantity = Math.max(1, Math.min(10, Number(line.quantity) || 1));
    subtotal += product.priceCents * quantity;
    orderItemsData.push({
      productId: product.id,
      size: line.size,
      color: line.color,
      quantity,
      priceCents: product.priceCents,
      name: product.name,
      brand: product.brand,
    });
  }

  if (orderItemsData.length === 0) {
    return NextResponse.json({ error: "Those items are no longer available." }, { status: 400 });
  }

  const shippingCents = subtotal >= 15000 ? 0 : 900;
  const totalCents = subtotal + shippingCents;

  const order = await prisma.order.create({
    data: {
      userId: (session.user as { id: string }).id,
      status: "PENDING",
      totalCents,
      items: {
        create: orderItemsData.map((i) => ({
          productId: i.productId,
          size: i.size,
          color: i.color,
          quantity: i.quantity,
          priceCents: i.priceCents,
        })),
      },
    },
  });

  const appUrl = process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000";

  const checkoutSession = await stripe.checkout.sessions.create({
    mode: "payment",
    customer_email: session.user.email ?? undefined,
    line_items: orderItemsData.map((i) => ({
      quantity: i.quantity,
      price_data: {
        currency: "usd",
        unit_amount: i.priceCents,
        product_data: {
          name: `${i.brand} ${i.name}`,
          description: `Size ${i.size} · ${i.color}`,
        },
      },
    })),
    shipping_address_collection: { allowed_countries: ["US", "EG", "CA", "GB"] },
    shipping_options:
      shippingCents === 0
        ? [{ shipping_rate_data: { type: "fixed_amount", fixed_amount: { amount: 0, currency: "usd" }, display_name: "Free shipping" } }]
        : [
            {
              shipping_rate_data: {
                type: "fixed_amount",
                fixed_amount: { amount: shippingCents, currency: "usd" },
                display_name: "Standard shipping",
              },
            },
          ],
    success_url: `${appUrl}/checkout/success?session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${appUrl}/cart`,
    metadata: { orderId: order.id },
  });

  await prisma.order.update({
    where: { id: order.id },
    data: { stripeSessionId: checkoutSession.id },
  });

  return NextResponse.json({ url: checkoutSession.url });
}
