"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import { useCartStore } from "@/lib/cart-store";
import { formatPrice } from "@/lib/format";
import ProductPhoto from "@/components/ProductPhoto";

export default function CartPage() {
  const { status } = useSession();
  const router = useRouter();
  const items = useCartStore((s) => s.items);
  const removeItem = useCartStore((s) => s.removeItem);
  const setQuantity = useCartStore((s) => s.setQuantity);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const subtotal = items.reduce((sum, i) => sum + i.priceCents * i.quantity, 0);

  async function handleCheckout() {
    setError(null);
    if (status !== "authenticated") {
      router.push("/login?callbackUrl=/cart");
      return;
    }
    setLoading(true);
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ items }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error ?? "Something went wrong starting checkout.");
        setLoading(false);
        return;
      }
      window.location.href = data.url;
    } catch {
      setError("Could not reach the checkout service.");
      setLoading(false);
    }
  }

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-3xl px-6 py-24 text-center">
        <h1 className="text-2xl font-semibold">Your cart is empty</h1>
        <p className="mt-2 text-sm text-muted">Find your next piece in the shop.</p>
        <Link href="/shop" className="mt-6 inline-block rounded-md bg-foreground px-6 py-3 text-sm font-semibold text-background">
          Shop all
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-5xl px-6 py-12">
      <h1 className="text-3xl font-semibold tracking-tight">Your Cart</h1>

      <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-[1fr_320px]">
        <div className="space-y-4">
          {items.map((item) => (
            <div key={`${item.productId}-${item.size}-${item.color}`} className="flex gap-4 border-b border-border pb-4">
              <ProductPhoto
                src={item.image}
                name={item.name}
                brand={item.brand}
                className="h-28 w-24 shrink-0 rounded-md"
                sizes="96px"
              />
              <div className="flex flex-1 flex-col">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-xs text-muted">{item.brand}</p>
                    <Link href={`/product/${item.slug}`} className="font-medium hover:text-accent">
                      {item.name}
                    </Link>
                    <p className="mt-1 text-xs text-muted">
                      Size {item.size} · {item.color}
                    </p>
                  </div>
                  <button
                    onClick={() => removeItem(item.productId, item.size, item.color)}
                    className="text-xs text-muted hover:text-danger"
                  >
                    Remove
                  </button>
                </div>
                <div className="mt-auto flex items-center justify-between pt-3">
                  <div className="flex items-center rounded-md border border-border">
                    <button
                      onClick={() => setQuantity(item.productId, item.size, item.color, item.quantity - 1)}
                      className="px-2.5 py-1 text-muted hover:text-foreground"
                    >
                      −
                    </button>
                    <span className="w-7 text-center text-sm">{item.quantity}</span>
                    <button
                      onClick={() => setQuantity(item.productId, item.size, item.color, item.quantity + 1)}
                      className="px-2.5 py-1 text-muted hover:text-foreground"
                    >
                      +
                    </button>
                  </div>
                  <span className="font-medium">{formatPrice(item.priceCents * item.quantity)}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="h-fit rounded-lg border border-border bg-surface p-6">
          <h2 className="text-lg font-semibold">Order Summary</h2>
          <div className="mt-4 flex justify-between text-sm text-muted">
            <span>Subtotal</span>
            <span>{formatPrice(subtotal)}</span>
          </div>
          <div className="mt-2 flex justify-between text-sm text-muted">
            <span>Shipping</span>
            <span>{subtotal >= 15000 ? "Free" : formatPrice(900)}</span>
          </div>
          <div className="mt-4 flex justify-between border-t border-border pt-4 text-base font-semibold">
            <span>Total</span>
            <span>{formatPrice(subtotal >= 15000 ? subtotal : subtotal + 900)}</span>
          </div>

          {error && <p className="mt-4 text-sm text-danger">{error}</p>}

          <button
            onClick={handleCheckout}
            disabled={loading}
            className="mt-6 w-full rounded-md bg-foreground px-6 py-3 text-sm font-semibold text-background transition-opacity hover:opacity-90 disabled:opacity-60"
          >
            {loading ? "Redirecting..." : "Checkout"}
          </button>
          {status !== "authenticated" && (
            <p className="mt-3 text-center text-xs text-muted">
              You&apos;ll be asked to sign in before checkout.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
