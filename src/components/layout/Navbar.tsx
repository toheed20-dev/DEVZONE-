"use client"; // Needs state (mobile menu) and the current URL.

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { sections } from "@/config/sections";

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-10 border-b border-line bg-ink">
      <nav aria-label="Main" className="mx-auto flex max-w-6xl flex-wrap items-center justify-between px-5 py-3">
        <Link href="/" onClick={() => setOpen(false)} className="font-mono text-lg font-medium">
          DEVZONE
        </Link>
        <button
          type="button"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-controls="main-menu"
          className="rounded-md border border-line px-3 py-1.5 text-sm lg:hidden"
        >
          {open ? "Close" : "Menu"}
        </button>
        <ul id="main-menu" className={`${open ? "flex" : "hidden"} w-full flex-col pt-3 lg:flex lg:w-auto lg:flex-row lg:pt-0`}>
          {sections.map(({ slug, name }) => {
            const active = pathname === `/${slug}`;
            return (
              <li key={slug}>
                <Link
                  href={`/${slug}`}
                  onClick={() => setOpen(false)}
                  aria-current={active ? "page" : undefined}
                  className={`block rounded-md px-2.5 py-2 text-sm ${active ? "bg-surface text-text" : "text-muted hover:text-text"}`}
                >
                  {name}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </header>
  );
}
