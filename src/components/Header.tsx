"use client";

import Link from "next/link";
import { useState } from "react";
import { useSession, signOut } from "next-auth/react";
import { useCartStore } from "@/lib/cart-store";
import { site } from "@/lib/site";

const categories = ["Women", "Men", "Accessories"];

export default function Header() {
  const { data: session, status } = useSession();
  const [open, setOpen] = useState(false);
  const count = useCartStore((s) => s.items.reduce((n, i) => n + i.quantity, 0));

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/90 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
        <Link href="/" className="text-xl font-semibold tracking-[0.15em]">
          {site.name.toUpperCase()}
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {categories.map((c) => (
            <Link
              key={c}
              href={`/shop?category=${encodeURIComponent(c)}`}
              className="text-sm text-muted transition-colors hover:text-foreground"
            >
              {c}
            </Link>
          ))}
          <Link href="/shop" className="text-sm text-muted transition-colors hover:text-foreground">
            All
          </Link>
        </nav>

        <div className="flex items-center gap-5">
          {status === "authenticated" ? (
            <div className="hidden items-center gap-4 md:flex">
              <Link href="/account" className="text-sm text-muted hover:text-foreground">
                {session.user?.name?.split(" ")[0] ?? "Account"}
              </Link>
              <button
                onClick={() => signOut({ callbackUrl: "/" })}
                className="text-sm text-muted hover:text-foreground"
              >
                Sign out
              </button>
            </div>
          ) : (
            <Link href="/login" className="hidden text-sm text-muted hover:text-foreground md:block">
              Sign in
            </Link>
          )}

          <Link href="/cart" className="relative text-sm font-medium" aria-label="Cart">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="h-5 w-5">
              <path d="M6 6h15l-1.5 9h-12L6 6Zm0 0-1-3H2" />
              <circle cx="9" cy="20" r="1.3" />
              <circle cx="17" cy="20" r="1.3" />
            </svg>
            {count > 0 && (
              <span className="absolute -right-2 -top-2 flex h-4 w-4 items-center justify-center rounded-full bg-accent text-[10px] font-bold text-accent-ink">
                {count}
              </span>
            )}
          </Link>

          <button
            className="flex h-9 w-9 items-center justify-center md:hidden"
            aria-label="Menu"
            onClick={() => setOpen((v) => !v)}
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="h-5 w-5">
              {open ? <path d="M6 6l12 12M18 6 6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
            </svg>
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-border px-6 py-4 md:hidden">
          <nav className="flex flex-col gap-3">
            {categories.map((c) => (
              <Link
                key={c}
                href={`/shop?category=${encodeURIComponent(c)}`}
                onClick={() => setOpen(false)}
                className="text-sm text-muted"
              >
                {c}
              </Link>
            ))}
            <Link href="/shop" onClick={() => setOpen(false)} className="text-sm text-muted">
              All
            </Link>
            <div className="mt-2 border-t border-border pt-3">
              {status === "authenticated" ? (
                <div className="flex items-center justify-between">
                  <Link href="/account" onClick={() => setOpen(false)} className="text-sm text-muted">
                    Account
                  </Link>
                  <button onClick={() => signOut({ callbackUrl: "/" })} className="text-sm text-muted">
                    Sign out
                  </button>
                </div>
              ) : (
                <Link href="/login" onClick={() => setOpen(false)} className="text-sm text-muted">
                  Sign in
                </Link>
              )}
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
