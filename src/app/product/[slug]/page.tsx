import { notFound } from "next/navigation";
import { getProductBySlug } from "@/lib/products";
import { formatPrice } from "@/lib/format";
import ProductPhoto from "@/components/ProductPhoto";
import AddToCart from "./AddToCart";

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) notFound();

  return (
    <div className="mx-auto max-w-6xl px-6 py-12">
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-2">
        <ProductPhoto
          src={product.image}
          name={product.name}
          brand={product.brand}
          className="aspect-[4/5] rounded-lg"
          sizes="(min-width: 1024px) 50vw, 100vw"
          priority
        />

        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">{product.category}</p>
          <h1 className="mt-2 text-2xl font-semibold tracking-tight">{product.name}</h1>

          <div className="mt-3 flex items-center gap-3">
            <span className="text-xl">{formatPrice(product.priceCents)}</span>
            {product.compareAtCents && (
              <span className="text-base text-muted line-through">{formatPrice(product.compareAtCents)}</span>
            )}
          </div>

          <p className="mt-6 leading-relaxed text-muted">{product.description}</p>

          <AddToCart product={product} />
        </div>
      </div>
    </div>
  );
}
