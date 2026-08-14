import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { getStripe } from "@/lib/stripe";
import { formatPrice } from "@/lib/format";

export default async function CheckoutSuccessPage({
  searchParams,
}: {
  searchParams: Promise<{ session_id?: string }>;
}) {
  const { session_id } = await searchParams;

  if (!session_id) {
    return (
      <div className="mx-auto max-w-2xl px-6 py-24 text-center">
        <h1 className="text-2xl font-semibold">Missing checkout session</h1>
        <Link href="/shop" className="mt-6 inline-block text-sm font-semibold text-accent">
          Back to shop →
        </Link>
      </div>
    );
  }

  const stripe = getStripe();
  let order = await prisma.order.findUnique({
    where: { stripeSessionId: session_id },
    include: { items: { include: { product: true } } },
  });

  if (stripe && order && order.status !== "PAID") {
    const checkoutSession = await stripe.checkout.sessions.retrieve(session_id);
    if (checkoutSession.payment_status === "paid") {
      const shipping = checkoutSession.collected_information?.shipping_details;
      order = await prisma.order.update({
        where: { id: order.id },
        data: {
          status: "PAID",
          shippingName: shipping?.name ?? checkoutSession.customer_details?.name ?? undefined,
          shippingAddress: shipping?.address
            ? [shipping.address.line1, shipping.address.line2].filter(Boolean).join(", ")
            : undefined,
          shippingCity: shipping?.address?.city ?? undefined,
        },
        include: { items: { include: { product: true } } },
      });
    }
  }

  if (!order) {
    return (
      <div className="mx-auto max-w-2xl px-6 py-24 text-center">
        <h1 className="text-2xl font-semibold">Order not found</h1>
        <Link href="/shop" className="mt-6 inline-block text-sm font-semibold text-accent">
          Back to shop →
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-2xl px-6 py-20">
      <div className="text-center">
        <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-foreground text-background">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} className="h-7 w-7">
            <path d="m5 13 4 4L19 7" />
          </svg>
        </span>
        <h1 className="mt-6 text-3xl font-semibold">
          {order.status === "PAID" ? "Order confirmed!" : "Order received"}
        </h1>
        <p className="mt-2 text-sm text-muted">
          Order #{order.id.slice(-8).toUpperCase()} — a confirmation has been &ldquo;sent&rdquo; to your email (demo mode).
        </p>
      </div>

      <div className="mt-10 space-y-3 rounded-lg border border-border bg-surface p-6">
        {order.items.map((item) => (
          <div key={item.id} className="flex items-center justify-between text-sm">
            <span>
              {item.product.name} <span className="text-muted">· {item.size} · {item.color} × {item.quantity}</span>
            </span>
            <span className="font-medium">{formatPrice(item.priceCents * item.quantity)}</span>
          </div>
        ))}
        <div className="flex items-center justify-between border-t border-border pt-3 text-base font-semibold">
          <span>Total</span>
          <span>{formatPrice(order.totalCents)}</span>
        </div>
      </div>

      <div className="mt-8 flex justify-center gap-4">
        <Link href="/shop" className="rounded-md border border-border px-6 py-3 text-sm font-semibold hover:border-foreground/50">
          Continue shopping
        </Link>
        <Link href="/account" className="rounded-md bg-foreground px-6 py-3 text-sm font-semibold text-background">
          View orders
        </Link>
      </div>
    </div>
  );
}
