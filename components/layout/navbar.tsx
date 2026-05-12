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
        <div className="flex h-24 items-center justify-between">
          <Link href="#home" className="group">
            <div className="flex items-center gap-3">
              <Image
                src="/images/globallogo.png"
                alt={`${siteData.brand.name} logo`}
                width={88}
                height={88}
                className="h-20 w-20 object-contain"
                priority
              />
            </div>
          </Link>

          <nav className="hidden items-center gap-8 lg:flex">
            {siteData.navLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-sm font-medium text-white/90 transition hover:text-brand-gold"
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="#contact"
              className="rounded-full bg-brand-gold px-5 py-2.5 text-sm font-semibold text-brand-navy transition hover:bg-white"
            >
              Apply Now
            </Link>
          </nav>

          <button
            type="button"
            onClick={() => setIsOpen((prev) => !prev)}
            className="rounded-lg border border-white/30 p-2 text-white lg:hidden"
            aria-label="Toggle mobile menu"
          >
            {isOpen ? <X size={22} /> : <Menu size={22} />}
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
                  className="rounded-lg px-3 py-2 text-sm font-medium text-white/90 transition hover:bg-white/10 hover:text-brand-gold"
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
