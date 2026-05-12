"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Reveal } from "@/components/animations/reveal";
import { Container } from "@/components/container";
import { siteData } from "@/data/siteData";

export function HeroSection() {
  const heroSlides = siteData.hero.slides ?? [siteData.hero.image];
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % heroSlides.length);
    }, 4200);

    return () => window.clearInterval(interval);
  }, [heroSlides.length]);

  return (
    <section id="home" className="relative overflow-hidden py-24 md:py-28">
      <div className="absolute inset-0">
        {heroSlides.map((slide, index) => (
          <div
            key={slide}
            className={`absolute inset-0 bg-cover bg-center transition-opacity duration-1000 ${
              index === activeSlide ? "opacity-100" : "opacity-0"
            }`}
            style={{ backgroundImage: `url(${slide})` }}
          />
        ))}
      </div>
      <div className="absolute inset-0 bg-[linear-gradient(102deg,rgba(11,42,91,0.62)_0%,rgba(11,42,91,0.48)_55%,rgba(11,42,91,0.58)_100%)]" />
      <Container className="relative">
        <div className="max-w-3xl">
          <Reveal>
            <p className="mb-4 inline-flex rounded-full bg-white/20 px-4 py-1.5 text-sm font-medium text-white">
              Sri Lanka to Global Classrooms
            </p>
            <h1 className="text-4xl font-bold leading-tight text-white md:text-6xl">
              {siteData.hero.headline}
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-7 text-blue-50 md:text-xl">
              {siteData.hero.description}
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href={siteData.hero.primaryCta.href}
                className="rounded-full bg-brand-gold px-6 py-3 text-sm font-semibold text-brand-navy transition hover:-translate-y-0.5 hover:bg-yellow-300"
              >
                {siteData.hero.primaryCta.label}
              </Link>
              <Link
                href={siteData.hero.secondaryCta.href}
                className="rounded-full border border-white px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/15"
              >
                {siteData.hero.secondaryCta.label}
              </Link>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
