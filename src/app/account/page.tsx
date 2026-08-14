import { redirect } from "next/navigation";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { formatPrice } from "@/lib/format";

export default async function AccountPage() {
  const session = await auth();
  if (!session?.user) redirect("/login?callbackUrl=/account");

  const orders = await prisma.order.findMany({
    where: { userId: (session.user as { id: string }).id },
    include: { items: { include: { product: true } } },
    orderBy: { createdAt: "desc" },
  });

  return (
    <div className="mx-auto max-w-4xl px-6 py-12">
      <h1 className="text-3xl font-semibold tracking-tight">My Orders</h1>
      <p className="mt-1 text-sm text-muted">Signed in as {session.user.email}</p>

      {orders.length === 0 ? (
        <p className="mt-12 text-sm text-muted">No orders yet.</p>
      ) : (
        <div className="mt-8 space-y-4">
          {orders.map((order) => (
            <div key={order.id} className="rounded-lg border border-border bg-surface p-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <p className="font-medium">Order #{order.id.slice(-8).toUpperCase()}</p>
                  <p className="text-xs text-muted">{order.createdAt.toLocaleDateString()}</p>
                </div>
                <span
                  className={`rounded-full px-3 py-1 text-xs font-semibold ${
                    order.status === "PAID" ? "bg-foreground text-background" : "bg-surface-2 text-muted"
                  }`}
                >
                  {order.status}
                </span>
              </div>
              <div className="mt-4 space-y-1.5 border-t border-border pt-4 text-sm">
                {order.items.map((item) => (
                  <div key={item.id} className="flex justify-between text-muted">
                    <span>
                      {item.product.name} · {item.size} · {item.color} × {item.quantity}
                    </span>
                    <span>{formatPrice(item.priceCents * item.quantity)}</span>
                  </div>
                ))}
              </div>
              <div className="mt-3 flex justify-between border-t border-border pt-3 text-sm font-semibold">
                <span>Total</span>
                <span>{formatPrice(order.totalCents)}</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
