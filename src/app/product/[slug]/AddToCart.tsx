"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import type { ProductView } from "@/lib/products";
import { useCartStore } from "@/lib/cart-store";

export default function AddToCart({ product }: { product: ProductView }) {
  const [size, setSize] = useState(product.sizes[0]);
  const [color, setColor] = useState(product.colors[0]);
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);
  const addItem = useCartStore((s) => s.addItem);
  const router = useRouter();

  function handleAdd() {
    addItem({
      productId: product.id,
      slug: product.slug,
      name: product.name,
      brand: product.brand,
      image: product.image,
      priceCents: product.priceCents,
      size,
      color,
      quantity,
    });
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  }

  return (
    <div className="mt-8 space-y-6">
      <div>
        <p className="mb-2 text-sm font-medium">Size</p>
        <div className="flex flex-wrap gap-2">
          {product.sizes.map((s) => (
            <button
              key={s}
              onClick={() => setSize(s)}
              className={`rounded-md border px-3 py-2 text-sm ${
                size === s ? "border-foreground bg-foreground text-background font-semibold" : "border-border text-foreground hover:border-foreground/50"
              }`}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      <div>
        <p className="mb-2 text-sm font-medium">Color</p>
        <div className="flex flex-wrap gap-2">
          {product.colors.map((c) => (
            <button
              key={c}
              onClick={() => setColor(c)}
              className={`rounded-md border px-3 py-2 text-sm ${
                color === c ? "border-foreground bg-foreground text-background font-semibold" : "border-border text-foreground hover:border-foreground/50"
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      <div className="flex items-center gap-4">
        <div className="flex items-center rounded-md border border-border">
          <button
            onClick={() => setQuantity((q) => Math.max(1, q - 1))}
            className="px-3 py-2 text-lg text-muted hover:text-foreground"
            aria-label="Decrease quantity"
          >
            −
          </button>
          <span className="w-8 text-center text-sm">{quantity}</span>
          <button
            onClick={() => setQuantity((q) => q + 1)}
            className="px-3 py-2 text-lg text-muted hover:text-foreground"
            aria-label="Increase quantity"
          >
            +
          </button>
        </div>

        <button
          onClick={handleAdd}
          className="flex-1 rounded-md bg-foreground px-6 py-3 text-sm font-semibold text-background transition-opacity hover:opacity-90"
        >
          {added ? "Added ✓" : "Add to cart"}
        </button>
      </div>

      <button onClick={() => router.push("/cart")} className="text-sm font-medium text-muted underline hover:text-foreground">
        View cart
      </button>
    </div>
  );
}
