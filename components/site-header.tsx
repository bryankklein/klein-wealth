"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { navItems } from "./nav-items";

function isCurrent(pathname: string, href: string) {
  return href === "/" ? pathname === "/" : pathname.startsWith(href);
}

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 bg-background border-b border-border">
      <a
        href="#main"
        className="sr-only bg-navy px-5 py-3 text-white focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-50"
      >
        Skip to main content
      </a>
      <nav
        aria-label="Main navigation"
        className="mx-auto max-w-7xl px-6 lg:px-8"
      >
        <div className="flex h-20 items-center justify-between gap-6">
          <Link href="/" className="shrink-0" onClick={() => setOpen(false)}>
            <Image
              src="/images/klein-wealth-logo.png"
              alt="Klein Wealth Management home"
              width={900}
              height={291}
              sizes="160px"
              className="h-auto w-36 lg:w-40"
              priority
            />
          </Link>

          <div className="hidden lg:flex items-center gap-8">
            <ul className="flex items-center gap-8">
              {navItems.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={
                      isCurrent(pathname, item.href) ? "page" : undefined
                    }
                    className="border-b border-transparent pb-1 text-sm font-medium text-ink transition-colors hover:text-accent aria-[current=page]:border-gold"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
            <Link
              href="/contact"
              className="inline-flex min-h-12 items-center border border-navy bg-navy px-6 text-sm font-medium text-white transition-colors hover:border-accent hover:bg-accent"
            >
              Schedule a Meeting
            </Link>
          </div>

          <button
            type="button"
            className="-mr-2 p-2 text-ink lg:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((v) => !v)}
          >
            <svg
              className="h-6 w-6"
              fill="none"
              stroke="currentColor"
              strokeLinecap="round"
              strokeWidth={1.5}
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path
                d={open ? "M6 6l12 12M6 18L18 6" : "M4 6h16M4 12h16M4 18h16"}
              />
            </svg>
          </button>
        </div>

        {open && (
          <ul id="mobile-nav" className="space-y-1 pb-6 lg:hidden">
            {navItems.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={
                    isCurrent(pathname, item.href) ? "page" : undefined
                  }
                  className="block border-l-2 border-transparent px-3 py-3 text-base text-ink transition-colors hover:bg-muted aria-[current=page]:border-gold"
                  onClick={() => setOpen(false)}
                >
                  {item.label}
                </Link>
              </li>
            ))}
            <li className="pt-2">
              <Link
                href="/contact"
                className="block bg-navy px-3 py-3 text-center text-base font-medium text-white transition-colors hover:bg-accent"
                onClick={() => setOpen(false)}
              >
                Schedule a Meeting
              </Link>
            </li>
          </ul>
        )}
      </nav>
    </header>
  );
}
