import Link from "next/link";
import { formatPrice } from "@/lib/format";
import type { ProductView } from "@/lib/products";
import ProductPhoto from "./ProductPhoto";

export default function ProductCard({ product }: { product: ProductView }) {
  return (
    <Link href={`/product/${product.slug}`} className="group flex flex-col">
      <ProductPhoto src={product.image} name={product.name} brand={product.brand} className="aspect-[4/5]" />
      <div className="pt-3">
        <p className="text-xs uppercase tracking-wide text-muted">{product.category}</p>
        <h3 className="mt-1 text-sm font-medium text-foreground group-hover:text-accent">{product.name}</h3>
        <div className="mt-1 flex items-center gap-2">
          <span className="text-sm text-foreground">{formatPrice(product.priceCents)}</span>
          {product.compareAtCents && (
            <span className="text-xs text-muted line-through">{formatPrice(product.compareAtCents)}</span>
          )}
        </div>
      </div>
    </Link>
  );
}
