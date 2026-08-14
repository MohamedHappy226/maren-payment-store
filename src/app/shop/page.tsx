import { getAllProducts } from "@/lib/products";
import ShopClient from "./ShopClient";

export default async function ShopPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}) {
  const { category } = await searchParams;
  const products = await getAllProducts();

  return (
    <div className="mx-auto max-w-7xl px-6 py-12">
      <h1 className="text-3xl font-semibold tracking-tight">Shop All</h1>
      <p className="mt-2 text-sm text-muted">{products.length} pieces across women&apos;s, men&apos;s &amp; accessories.</p>
      <ShopClient products={products} initialCategory={category} />
    </div>
  );
}
