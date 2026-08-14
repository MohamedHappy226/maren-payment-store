import { site } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="border-t border-border px-6 py-10">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 text-sm text-muted sm:flex-row">
        <p>© {new Date().getFullYear()} {site.name}. Demo store — test-mode checkout only, no real charges.</p>
        <p>Built with Next.js, Prisma &amp; Stripe.</p>
      </div>
    </footer>
  );
}
