"use client";

import { Menu, Phone, X } from "lucide-react";
import { useState } from "react";
import { brand, navItems } from "@/data/site";

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4">
      <nav className="mx-auto flex w-full max-w-6xl items-center justify-between rounded-full border border-white/70 bg-white/70 px-4 py-3 shadow-[0_18px_60px_rgba(76,35,58,0.12)] backdrop-blur-2xl">
        <a href="#top" className="flex items-center gap-3" aria-label="Go to top">
          <span className="grid size-10 place-items-center rounded-full bg-[#ff2e73] text-white shadow-lg shadow-pink-500/25">
            <Phone size={18} aria-hidden="true" />
          </span>
          <span className="leading-tight">
            <span className="block text-sm font-bold text-[#17131a]">APC Pets</span>
            <span className="block text-xs font-medium text-[#7b6670]">Kolkata care concept</span>
          </span>
        </a>

        <div className="hidden items-center gap-1 lg:flex">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-full px-4 py-2 text-sm font-medium text-[#574751] transition hover:bg-[#fff0f5] hover:text-[#ff2e73]"
            >
              {item.label}
            </a>
          ))}
        </div>

        <a
          href={brand.phoneHref}
          className="hidden items-center gap-2 rounded-full bg-[#17131a] px-5 py-3 text-sm font-semibold text-white shadow-xl shadow-zinc-900/15 transition hover:-translate-y-0.5 hover:bg-[#ff2e73] md:flex"
        >
          <Phone size={16} aria-hidden="true" />
          Call clinic
        </a>

        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          className="grid size-11 place-items-center rounded-full border border-[#f4d3de] bg-white text-[#17131a] lg:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>

      {open ? (
        <div className="mx-auto mt-3 w-full max-w-6xl rounded-3xl border border-white/70 bg-white/90 p-3 shadow-2xl backdrop-blur-2xl lg:hidden">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="block rounded-2xl px-4 py-3 text-sm font-semibold text-[#574751] hover:bg-[#fff0f5] hover:text-[#ff2e73]"
            >
              {item.label}
            </a>
          ))}
          <a
            href={brand.phoneHref}
            className="mt-2 flex items-center justify-center gap-2 rounded-2xl bg-[#ff2e73] px-4 py-3 text-sm font-bold text-white"
          >
            <Phone size={16} aria-hidden="true" />
            {brand.phone}
          </a>
        </div>
      ) : null}
    </header>
  );
}
