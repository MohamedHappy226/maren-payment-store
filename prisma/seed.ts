import { PrismaClient } from "../src/generated/prisma/client";
import { PrismaBetterSqlite3 } from "@prisma/adapter-better-sqlite3";

const adapter = new PrismaBetterSqlite3({ url: process.env.DATABASE_URL ?? "file:./dev.db" });
const prisma = new PrismaClient({ adapter });

const clothingSizes = ["XS", "S", "M", "L", "XL", "XXL"];
const oneSize = ["One Size"];

type Seed = {
  slug: string;
  name: string;
  category: "Women" | "Men" | "Accessories";
  description: string;
  priceCents: number;
  compareAtCents?: number;
  colors: string[];
  sizes?: string[];
  featured?: boolean;
};

const imagePool: Record<Seed["category"], string[]> = {
  Women: ["/products/women-1.jpg", "/products/women-2.jpg", "/products/women-3.jpg"],
  Men: ["/products/men-1.jpg", "/products/men-2.jpg", "/products/men-3.jpg"],
  Accessories: ["/products/accessories-1.jpg", "/products/accessories-2.jpg", "/products/accessories-3.jpg"],
};
const categoryCounters: Record<Seed["category"], number> = { Women: 0, Men: 0, Accessories: 0 };
function nextImage(category: Seed["category"]) {
  const pool = imagePool[category];
  const image = pool[categoryCounters[category] % pool.length];
  categoryCounters[category] += 1;
  return image;
}

const brand = "Maren";

const products: Seed[] = [
  {
    slug: "wool-blend-tailored-coat",
    name: "Wool-Blend Tailored Coat",
    category: "Women",
    description:
      "A structured double-breasted coat in a soft wool blend, cut for a clean silhouette that layers easily over knitwear.",
    priceCents: 24900,
    compareAtCents: 28900,
    colors: ["Camel", "Charcoal", "Black"],
    featured: true,
  },
  {
    slug: "silk-slip-midi-dress",
    name: "Silk Slip Midi Dress",
    category: "Women",
    description: "A bias-cut midi dress in fluid silk with adjustable straps — dresses up or down with ease.",
    priceCents: 13900,
    colors: ["Ivory", "Deep Green", "Black"],
    featured: true,
  },
  {
    slug: "ribbed-knit-turtleneck",
    name: "Ribbed Knit Turtleneck",
    category: "Women",
    description: "A fine-gauge ribbed turtleneck in a relaxed fit, made from a merino-cotton blend.",
    priceCents: 7900,
    colors: ["Oatmeal", "Black", "Rust"],
  },
  {
    slug: "high-rise-tailored-trousers",
    name: "High-Rise Tailored Trousers",
    category: "Women",
    description: "Wide-leg tailored trousers with a fluid drape and a high, waist-defining rise.",
    priceCents: 10900,
    colors: ["Black", "Stone"],
  },
  {
    slug: "linen-wrap-blouse",
    name: "Linen Wrap Blouse",
    category: "Women",
    description: "A breathable linen blouse with a soft wrap front and rolled sleeves, made for warm days.",
    priceCents: 8400,
    colors: ["White", "Sage"],
  },
  {
    slug: "cropped-denim-jacket",
    name: "Cropped Denim Jacket",
    category: "Women",
    description: "A boxy cropped jacket in rigid denim with a lightly distressed wash.",
    priceCents: 11400,
    compareAtCents: 12900,
    colors: ["Mid Wash", "Black Wash"],
  },
  {
    slug: "cotton-oxford-shirt",
    name: "Cotton Oxford Shirt",
    category: "Men",
    description: "A classic oxford shirt in brushed cotton with a soft button-down collar, tailored for a modern fit.",
    priceCents: 8900,
    colors: ["White", "Light Blue", "Navy"],
    featured: true,
  },
  {
    slug: "unstructured-wool-blazer",
    name: "Unstructured Wool Blazer",
    category: "Men",
    description: "A lightweight, half-canvas blazer with minimal padding for a relaxed shoulder line.",
    priceCents: 22900,
    colors: ["Charcoal", "Navy"],
    featured: true,
  },
  {
    slug: "straight-leg-selvedge-jeans",
    name: "Straight-Leg Selvedge Jeans",
    category: "Men",
    description: "Heavyweight selvedge denim cut straight through the leg, built to fade with wear.",
    priceCents: 12900,
    colors: ["Raw Indigo", "Washed Black"],
  },
  {
    slug: "merino-crewneck-sweater",
    name: "Merino Crewneck Sweater",
    category: "Men",
    description: "A fine-gauge merino wool sweater with a clean crewneck, layers well under a jacket.",
    priceCents: 9900,
    colors: ["Forest", "Charcoal", "Oatmeal"],
  },
  {
    slug: "garment-dyed-chino",
    name: "Garment-Dyed Chino",
    category: "Men",
    description: "A tapered chino in garment-dyed cotton twill, finished with a soft, broken-in hand feel.",
    priceCents: 8400,
    colors: ["Olive", "Sand", "Black"],
  },
  {
    slug: "waxed-cotton-overshirt",
    name: "Waxed Cotton Overshirt",
    category: "Men",
    description: "A shirt-jacket hybrid in waxed cotton canvas, built for shoulder-season layering.",
    priceCents: 15900,
    compareAtCents: 17900,
    colors: ["Olive", "Rust"],
  },
  {
    slug: "leather-crossbody-bag",
    name: "Leather Crossbody Bag",
    category: "Accessories",
    description: "A compact crossbody in full-grain leather with an adjustable strap and interior card slots.",
    priceCents: 14900,
    colors: ["Cognac", "Black"],
    sizes: oneSize,
    featured: true,
  },
  {
    slug: "minimalist-analog-watch",
    name: "Minimalist Analog Watch",
    category: "Accessories",
    description: "A slim-case analog watch with a sunray dial and an interchangeable leather strap.",
    priceCents: 12900,
    colors: ["Silver/Tan", "Black/Black"],
    sizes: oneSize,
  },
  {
    slug: "structured-tote-bag",
    name: "Structured Tote Bag",
    category: "Accessories",
    description: "A roomy structured tote in vegetable-tanned leather, sized for a laptop and a day's essentials.",
    priceCents: 16900,
    colors: ["Natural", "Espresso"],
    sizes: oneSize,
    featured: true,
  },
  {
    slug: "merino-wool-scarf",
    name: "Merino Wool Scarf",
    category: "Accessories",
    description: "An oversized scarf woven from soft merino wool, generous enough to double-wrap.",
    priceCents: 5900,
    colors: ["Camel", "Charcoal", "Forest"],
    sizes: oneSize,
  },
  {
    slug: "fine-chain-necklace",
    name: "Fine Chain Necklace",
    category: "Accessories",
    description: "A delicate gold-plated chain necklace designed to be worn alone or layered.",
    priceCents: 4900,
    colors: ["Gold", "Silver"],
    sizes: oneSize,
  },
  {
    slug: "woven-leather-belt",
    name: "Woven Leather Belt",
    category: "Accessories",
    description: "A hand-woven leather belt with a matte metal buckle, works with tailoring or denim.",
    priceCents: 6400,
    colors: ["Black", "Cognac"],
    sizes: ["S/M", "L/XL"],
  },
];

async function main() {
  console.log("Seeding database...");
  await prisma.orderItem.deleteMany();
  await prisma.order.deleteMany();
  await prisma.product.deleteMany();
  await prisma.user.deleteMany();

  for (const p of products) {
    await prisma.product.create({
      data: {
        slug: p.slug,
        name: p.name,
        brand,
        category: p.category,
        description: p.description,
        priceCents: p.priceCents,
        compareAtCents: p.compareAtCents,
        images: JSON.stringify([nextImage(p.category)]),
        sizes: JSON.stringify(p.sizes ?? clothingSizes),
        colors: JSON.stringify(p.colors),
        featured: p.featured ?? false,
        stock: 40 + Math.floor(Math.random() * 40),
      },
    });
  }

  console.log(`Seeded ${products.length} products.`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
