import { Counter } from "@/components/animations/counter";
import { Reveal } from "@/components/animations/reveal";
import { Container } from "@/components/container";
import { fallbackIcon, iconMap } from "@/components/icon-map";
import { siteData } from "@/data/siteData";

export function StatsSection() {
  return (
    <section className="bg-gradient-to-b from-[#d7e5ff] to-[#e7efff] pb-20 pt-10 md:pb-24 md:pt-12">
      <Container>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {siteData.stats.map((stat, index) => {
            const Icon = iconMap[stat.icon as keyof typeof iconMap] ?? fallbackIcon;
            return (
              <Reveal
                key={stat.label}
                delay={index * 90}
                className="group rounded-2xl border border-blue-100/70 bg-white/95 p-7 shadow-sm transition duration-300 hover:-translate-y-1.5 hover:border-brand-blue/35 hover:bg-gradient-to-br hover:from-white hover:to-brand-sky hover:shadow-soft"
              >
                <Icon className="h-7 w-7 text-brand-gold transition duration-300 group-hover:scale-110 group-hover:text-brand-blue" />
                <Counter
                  value={stat.value}
                  className="mt-4 text-4xl font-bold text-brand-navy transition duration-300 group-hover:text-brand-blue md:text-5xl"
                />
                <p className="mt-1 text-base font-medium text-slate-600 transition duration-300 group-hover:text-slate-700">
                  {stat.label}
                </p>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
