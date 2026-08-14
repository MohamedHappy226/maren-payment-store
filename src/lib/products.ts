import { prisma } from "@/lib/prisma";

export type ProductView = {
  id: string;
  slug: string;
  name: string;
  brand: string;
  category: string;
  description: string;
  priceCents: number;
  compareAtCents: number | null;
  image: string;
  sizes: string[];
  colors: string[];
  stock: number;
  featured: boolean;
};

function toView(p: {
  id: string;
  slug: string;
  name: string;
  brand: string;
  category: string;
  description: string;
  priceCents: number;
  compareAtCents: number | null;
  images: string;
  sizes: string;
  colors: string;
  stock: number;
  featured: boolean;
}): ProductView {
  const images: string[] = JSON.parse(p.images);
  return {
    id: p.id,
    slug: p.slug,
    name: p.name,
    brand: p.brand,
    category: p.category,
    description: p.description,
    priceCents: p.priceCents,
    compareAtCents: p.compareAtCents,
    image: images[0],
    sizes: JSON.parse(p.sizes),
    colors: JSON.parse(p.colors),
    stock: p.stock,
    featured: p.featured,
  };
}

export async function getAllProducts(): Promise<ProductView[]> {
  const products = await prisma.product.findMany({ orderBy: { createdAt: "asc" } });
  return products.map(toView);
}

export async function getFeaturedProducts(): Promise<ProductView[]> {
  const products = await prisma.product.findMany({ where: { featured: true }, orderBy: { createdAt: "asc" } });
  return products.map(toView);
}

export async function getProductBySlug(slug: string): Promise<ProductView | null> {
  const product = await prisma.product.findUnique({ where: { slug } });
  return product ? toView(product) : null;
}
