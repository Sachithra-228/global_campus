"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { Container } from "@/components/container";
import { siteData } from "@/data/siteData";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white/90 shadow-[0_8px_30px_-24px_rgba(11,42,91,0.65)] backdrop-blur">
      <Container>
        <div className="flex h-20 items-center justify-between">
          <Link href="#home" className="group">
            <div className="flex items-center gap-3">
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-brand-navy text-base font-bold text-brand-gold">
                LP
              </span>
              <div>
                <p className="text-lg font-semibold text-brand-navy group-hover:text-brand-blue">
                  {siteData.brand.name}
                </p>
                <p className="text-xs text-slate-500">{siteData.brand.tagline}</p>
              </div>
            </div>
          </Link>

          <nav className="hidden items-center gap-8 lg:flex">
            {siteData.navLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-sm font-medium text-slate-700 transition hover:text-brand-blue"
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="#contact"
              className="rounded-full bg-brand-blue px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-brand-navy"
            >
              Apply Now
            </Link>
          </nav>

          <button
            type="button"
            onClick={() => setIsOpen((prev) => !prev)}
            className="rounded-lg border border-slate-200 p-2 text-slate-700 lg:hidden"
            aria-label="Toggle mobile menu"
          >
            {isOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </Container>

      {isOpen ? (
        <div className="bg-white/95 shadow-[0_20px_45px_-32px_rgba(11,42,91,0.8)] lg:hidden">
          <Container className="py-4">
            <nav className="flex flex-col gap-4">
              {siteData.navLinks.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="rounded-lg px-3 py-2 text-sm font-medium text-slate-700 transition hover:bg-brand-sky hover:text-brand-blue"
                  onClick={() => setIsOpen(false)}
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </Container>
        </div>
      ) : null}
    </header>
  );
}
