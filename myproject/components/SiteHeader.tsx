"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { openLucky } from "@/lib/lucky-events";

const NAV = [
  { href: "/", label: "Home", match: (p: string) => p === "/" },
  { href: "/#about", label: "About", match: () => false },
  { href: "/projects", label: "Projects", match: (p: string) => p.startsWith("/projects") },
  { href: "/blogs", label: "Blogs", match: (p: string) => p.startsWith("/blogs") },
  { href: "/contacts", label: "Contact", match: (p: string) => p.startsWith("/contacts") },
];

export default function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  // close the drawer on navigation (state adjustment during render, no effect needed)
  const [lastPath, setLastPath] = useState(pathname);
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    if (!open) return;
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", esc);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", esc);
      document.body.style.overflow = "";
    };
  }, [open]);

  const isActive = (n: (typeof NAV)[number]) => n.match(pathname);

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-white/10 bg-ink/95 text-zinc-100 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
          <button
            className="grid size-10 place-items-center rounded-full hover:bg-white/10 lg:hidden"
            onClick={() => setOpen(true)}
            aria-label="Open menu"
            aria-expanded={open}
            aria-controls="mobile-menu"
          >
            <Menu className="size-5" />
          </button>

          <nav aria-label="Primary" className="hidden lg:block">
            <ul className="flex items-center gap-0.5">
              {NAV.map((n) => (
                <li key={n.href}>
                  <Link
                    href={n.href}
                    aria-current={isActive(n) ? "page" : undefined}
                    className={`block px-3 py-2 text-[14.5px] font-medium transition-colors ${
                      isActive(n) ? "text-amber-300" : "text-zinc-300 hover:text-white"
                    }`}
                  >
                    {n.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <button
            onClick={() => openLucky()}
            className="flex items-center gap-2 rounded-md py-1 pl-1 pr-2 text-sm font-medium text-zinc-100 transition-colors hover:text-amber-300"
          >
            <Image src="/images/mascot.jpeg" alt="" width={28} height={28} className="size-7 rounded-full object-cover" />
            Ask Lucky
          </button>
        </div>
      </header>

      {/* mobile drawer */}
      <div
        className={`fixed inset-0 z-[60] bg-black/60 transition-opacity duration-300 lg:hidden ${open ? "opacity-100" : "pointer-events-none opacity-0"}`}
        onClick={() => setOpen(false)}
        aria-hidden
      />
      <aside
        id="mobile-menu"
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
        inert={!open}
        className={`fixed inset-y-0 left-0 z-[61] flex w-[80vw] max-w-xs flex-col bg-navy p-5 text-zinc-100 shadow-2xl transition-transform duration-300 ease-[cubic-bezier(.2,.8,.2,1)] lg:hidden ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="mb-8 flex items-center justify-end">
          <button onClick={() => setOpen(false)} aria-label="Close menu" className="grid size-10 place-items-center rounded-full hover:bg-white/10">
            <X className="size-5" />
          </button>
        </div>
        <ul className="space-y-1">
          {NAV.map((n) => (
            <li key={n.href}>
              <Link
                href={n.href}
                onClick={() => setOpen(false)}
                className={`block rounded-xl px-4 py-3 text-lg font-medium transition-colors ${
                  isActive(n) ? "bg-amber-300 text-navy" : "hover:bg-white/10"
                }`}
              >
                {n.label}
              </Link>
            </li>
          ))}
        </ul>
        <button
          onClick={() => {
            setOpen(false);
            openLucky();
          }}
          className="mt-auto flex items-center justify-center gap-2 rounded-xl bg-amber-300 px-4 py-3 font-semibold text-navy"
        >
          Ask Lucky
        </button>
      </aside>
    </>
  );
}
