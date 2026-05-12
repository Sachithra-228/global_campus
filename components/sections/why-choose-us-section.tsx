import Image from "next/image";
import { Reveal } from "@/components/animations/reveal";
import { Container } from "@/components/container";
import { fallbackIcon, iconMap } from "@/components/icon-map";
import { siteData } from "@/data/siteData";

export function WhyChooseUsSection() {
  return (
    <section className="section-padding">
      <Container>
        <div className="rounded-3xl bg-brand-navy px-6 py-12 text-white md:px-10">
          <div className="grid items-center gap-8 lg:grid-cols-[1.1fr_0.9fr]">
            <Reveal>
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.16em] text-brand-gold">
                  Why Choose Us
                </p>
                <h2 className="mt-3 text-3xl font-bold md:text-4xl">
                  Reliable Support for Every Step
                </h2>
                <p className="mt-4 max-w-2xl text-base leading-7 text-blue-100 md:text-lg">
                  Students and parents trust us for clear, practical, and ethical guidance.
                </p>
              </div>
            </Reveal>
            <Reveal delay={100}>
              <div className="overflow-hidden rounded-2xl bg-white/10 p-2">
                <Image
                  src={siteData.sectionImages.whyChoose}
                  alt="Sri Lankan consultancy team"
                  width={760}
                  height={460}
                  unoptimized
                  className="float-soft-delay h-auto w-full rounded-xl"
                />
              </div>
            </Reveal>
          </div>
          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {siteData.whyChooseUs.map((item, index) => {
              const Icon = iconMap[item.icon as keyof typeof iconMap] ?? fallbackIcon;
              return (
                <Reveal
                  key={item.title}
                  delay={index * 80}
                  className="rounded-2xl bg-white/10 p-5 backdrop-blur"
                >
                  <Icon className="h-5 w-5 text-brand-gold" />
                  <h3 className="mt-4 text-lg font-semibold">{item.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-blue-100">{item.description}</p>
                </Reveal>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
}
