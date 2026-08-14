import Link from "next/link";
import { getFeaturedProducts } from "@/lib/products";
import ProductCard from "@/components/ProductCard";
import ProductPhoto from "@/components/ProductPhoto";

const categories = [
  { name: "Women", image: "/products/women-1.jpg" },
  { name: "Men", image: "/products/men-1.jpg" },
  { name: "Accessories", image: "/products/accessories-1.jpg" },
];

export default async function Home() {
  const featured = await getFeaturedProducts();

  return (
    <>
      <section className="relative">
        <ProductPhoto
          src="/products/women-2.jpg"
          name="New season"
          brand="Maren"
          className="h-[70vh] min-h-[420px] w-full"
          sizes="100vw"
          priority
        />
        <div className="absolute inset-0 flex flex-col items-start justify-end bg-gradient-to-t from-black/50 via-black/10 to-transparent p-8 sm:p-14">
          <p className="text-xs font-medium uppercase tracking-[0.3em] text-white/80">New Season</p>
          <h1 className="mt-3 max-w-xl text-4xl font-semibold leading-tight text-white sm:text-5xl">
            Considered clothing for everyday wear.
          </h1>
          <Link
            href="/shop"
            className="mt-6 inline-block rounded-full bg-white px-7 py-3 text-sm font-semibold text-black transition-transform hover:scale-[1.03]"
          >
            Shop the collection
          </Link>
        </div>
      </section>

      <section className="px-6 py-14">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-4 sm:grid-cols-3">
          {categories.map((c) => (
            <Link key={c.name} href={`/shop?category=${encodeURIComponent(c.name)}`} className="group relative">
              <ProductPhoto src={c.image} name={c.name} brand="Maren" className="aspect-[3/4]" />
              <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/60 to-transparent p-5 text-lg font-semibold text-white">
                {c.name}
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section className="px-6 py-16">
        <div className="mx-auto max-w-7xl">
          <div className="flex items-end justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">Featured</p>
              <h2 className="mt-2 text-3xl font-semibold tracking-tight">New arrivals</h2>
            </div>
            <Link href="/shop" className="text-sm font-medium text-muted hover:text-foreground">
              View all →
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-4">
            {featured.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-border px-6 py-16">
        <div className="mx-auto max-w-7xl rounded-3xl border border-border bg-surface p-10 text-center sm:p-14">
          <h2 className="text-2xl font-semibold sm:text-3xl">Free shipping over $150. Free returns within 30 days.</h2>
          <p className="mt-3 text-sm text-muted">
            This is a demo storefront — checkout runs on Stripe test mode, so you can try the full flow without any
            real charges.
          </p>
        </div>
      </section>
    </>
  );
}
