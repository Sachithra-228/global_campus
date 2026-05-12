import Image from "next/image";
import { CheckCircle2 } from "lucide-react";
import { Reveal } from "@/components/animations/reveal";
import { Container } from "@/components/container";
import { SectionHeading } from "@/components/section-heading";
import { siteData } from "@/data/siteData";

export function AboutSection() {
  return (
    <section
      id="about"
      className="relative overflow-hidden section-padding bg-gradient-to-br from-[#e7efff] via-[#dde8ff] to-[#d3e1ff]"
    >
      <div className="pointer-events-none absolute left-0 right-0 top-0 -translate-y-full overflow-hidden">
        <svg viewBox="0 0 1440 120" preserveAspectRatio="none" className="block h-16 w-full">
          <path
            d="M0,48 C240,120 420,8 720,48 C1000,88 1180,120 1440,56 L1440,120 L0,120 Z"
            fill="#e7efff"
          />
        </svg>
      </div>
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-20 top-10 h-56 w-56 rounded-full bg-brand-gold/22 blur-3xl" />
        <div className="absolute right-0 top-20 h-72 w-72 rounded-full bg-brand-blue/28 blur-3xl" />
        <div className="absolute bottom-0 left-1/3 h-44 w-44 rounded-full bg-white/70 blur-2xl" />
      </div>
      <Container>
        <div className="relative grid items-center gap-12 lg:grid-cols-[1fr_1.05fr]">
          <Reveal className="order-2 lg:order-1">
            <SectionHeading
              eyebrow="About Us"
              title={siteData.about.title}
              description={siteData.about.description}
            />
            <ul className="mt-7 space-y-4">
              {siteData.about.highlights.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 text-brand-gold" />
                  <span className="text-sm leading-6 text-slate-700 md:text-base">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={120} className="order-1 lg:order-2">
            <div className="float-soft rounded-3xl border border-blue-100 bg-white p-3 shadow-soft">
              <Image
                src={siteData.about.image}
                alt="Education consultants helping students"
                width={720}
                height={540}
                unoptimized
                className="h-auto w-full rounded-2xl object-cover"
              />
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
