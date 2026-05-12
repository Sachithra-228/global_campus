"use client";

import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useRef } from "react";
import { Reveal } from "@/components/animations/reveal";
import { Container } from "@/components/container";
import { fallbackIcon, iconMap } from "@/components/icon-map";
import { siteData } from "@/data/siteData";

export function ServicesSection() {
  const carouselRef = useRef<HTMLDivElement | null>(null);

  const scrollCarousel = (direction: "left" | "right") => {
    const target = carouselRef.current;
    if (!target) {
      return;
    }

    const moveBy = target.clientWidth * 0.88;
    target.scrollBy({
      left: direction === "left" ? -moveBy : moveBy,
      behavior: "smooth"
    });
  };

  return (
    <section
      id="services"
      className="section-padding bg-gradient-to-br from-brand-navy via-[#123974] to-[#0a2550] text-white"
    >
      <Container>
        <div className="grid items-center gap-8 lg:grid-cols-[1.15fr_0.85fr]">
          <Reveal direction="left">
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-brand-gold">
              Services
            </p>
            <h2 className="text-3xl font-bold md:text-4xl">
              End-to-End Education Consultancy Services
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-7 text-blue-100 md:text-lg">
              A complete guidance model designed for Sri Lankan students and parents.
            </p>
          </Reveal>
          <Reveal direction="right" delay={100}>
            <div className="overflow-hidden rounded-3xl border border-white/25 bg-white/10 p-3 shadow-soft backdrop-blur">
              <Image
                src={siteData.sectionImages.services}
                alt="Student support and consultancy services"
                width={760}
                height={460}
                unoptimized
                className="float-soft-delay h-56 w-full rounded-2xl object-cover"
              />
            </div>
          </Reveal>
        </div>

        <div className="mt-12 flex items-center justify-between">
          <h3 className="text-lg font-semibold text-white/95">Our Core Services</h3>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => scrollCarousel("left")}
              className="rounded-full border border-white/30 bg-white/10 p-2 text-white transition hover:bg-white/20"
              aria-label="Previous services"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={() => scrollCarousel("right")}
              className="rounded-full border border-white/30 bg-white/10 p-2 text-white transition hover:bg-white/20"
              aria-label="Next services"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>

        <Reveal className="mt-5">
          <div
            ref={carouselRef}
            className="hide-scrollbar flex snap-x snap-mandatory gap-5 overflow-x-auto pb-3"
          >
            {siteData.services.map((service) => {
              const Icon = iconMap[service.icon as keyof typeof iconMap] ?? fallbackIcon;
              return (
                <article
                  key={service.title}
                  className="group w-[88%] shrink-0 snap-start rounded-[22px] border border-white/20 bg-white/10 p-6 shadow-sm backdrop-blur transition duration-300 hover:-translate-y-1 hover:bg-white/20 sm:w-[46%] lg:w-[31.2%]"
                >
                  <div className="inline-flex rounded-xl bg-white/90 p-3 text-brand-blue transition group-hover:bg-brand-gold group-hover:text-brand-navy">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-5 text-lg font-semibold text-white">{service.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-blue-100">{service.description}</p>
                </article>
              );
            })}
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
