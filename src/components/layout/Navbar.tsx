"use client";

import Link from "next/link";
import { useState } from "react";
import { Button } from "@/components/ui";
import { CloseIcon, MenuIcon } from "@/components/ui/Icons";
import { navLinks, siteConfig } from "@/lib/homepage-data";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-brand-100 bg-white/95 backdrop-blur-md">
      <nav
        className="mx-auto flex max-w-[1180px] items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8"
        aria-label="Primary navigation"
      >
        <Link
          href="/"
          className="text-2xl font-extrabold tracking-tight text-brand-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-700"
          aria-label="Rupyz home"
        >
          Rupyz
        </Link>

        <div className="hidden items-center gap-8 md:flex">
          <ul className="flex items-center gap-6">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="text-sm font-medium text-slate-700 transition-colors hover:text-brand-700"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="flex items-center gap-3">
            <Button href={siteConfig.aiCallUrl} variant="outline">
              Hear AI Call
            </Button>
            <Button href={siteConfig.demoUrl}>Book a Demo</Button>
          </div>
        </div>

        <button
          type="button"
          className="inline-flex items-center justify-center rounded-md p-2 text-brand-700 hover:bg-brand-50 md:hidden"
          aria-expanded={mobileOpen}
          aria-controls="mobile-menu"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          onClick={() => setMobileOpen((open) => !open)}
        >
          {mobileOpen ? <CloseIcon /> : <MenuIcon />}
        </button>
      </nav>

      <div
        id="mobile-menu"
        className={cn(
          "border-t border-brand-100 bg-white md:hidden",
          mobileOpen ? "block" : "hidden"
        )}
      >
        <ul className="space-y-1 px-4 py-4">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="block rounded-md px-3 py-2 text-sm font-medium text-slate-700 hover:bg-brand-50 hover:text-brand-700"
                onClick={() => setMobileOpen(false)}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="flex flex-col gap-3 border-t border-brand-100 px-4 py-4">
          <Button href={siteConfig.aiCallUrl} variant="outline" className="w-full">
            Hear AI Call
          </Button>
          <Button href={siteConfig.demoUrl} className="w-full">
            Book a Demo
          </Button>
        </div>
      </div>
    </header>
  );
}
