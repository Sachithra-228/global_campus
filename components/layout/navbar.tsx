"use client";

import { Menu, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Container } from "@/components/container";
import { siteData } from "@/data/siteData";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-brand-navy/95 shadow-[0_8px_30px_-24px_rgba(11,42,91,0.65)] backdrop-blur">
      <Container>
        <div className="flex h-28 items-center justify-between">
          <Link href="#home" className="group">
            <div className="flex items-center gap-3">
              <Image
                src="/images/globallogo.png"
                alt={`${siteData.brand.name} logo`}
                width={116}
                height={116}
                className="h-24 w-24 object-contain md:h-28 md:w-28"
                priority
              />
            </div>
          </Link>

          <nav className="hidden items-center gap-4 lg:flex xl:gap-6">
            {siteData.navLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="rounded-full px-4 py-2 text-base font-semibold text-white/95 transition hover:bg-white/10 hover:text-brand-gold"
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="#contact"
              className="rounded-full bg-brand-gold px-7 py-3 text-base font-bold text-brand-navy transition hover:bg-white"
            >
              Apply Now
            </Link>
          </nav>

          <button
            type="button"
            onClick={() => setIsOpen((prev) => !prev)}
            className="rounded-xl border border-white/30 p-2.5 text-white lg:hidden"
            aria-label="Toggle mobile menu"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </Container>

      {isOpen ? (
        <div className="bg-brand-navy/95 shadow-[0_20px_45px_-32px_rgba(11,42,91,0.8)] lg:hidden">
          <Container className="py-4">
            <nav className="flex flex-col gap-4">
              {siteData.navLinks.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="rounded-xl px-4 py-3 text-base font-semibold text-white/95 transition hover:bg-white/10 hover:text-brand-gold"
                  onClick={() => setIsOpen(false)}
                >
                  {item.label}
                </Link>
              ))}
              <Link
                href="#contact"
                className="mt-1 rounded-full bg-brand-gold px-5 py-3 text-center text-base font-bold text-brand-navy transition hover:bg-white"
                onClick={() => setIsOpen(false)}
              >
                Apply Now
              </Link>
            </nav>
          </Container>
        </div>
      ) : null}
    </header>
  );
}
