import Image from "next/image";
import { Reveal } from "@/components/animations/reveal";
import { Container } from "@/components/container";
import { fallbackIcon, iconMap } from "@/components/icon-map";
import { SectionHeading } from "@/components/section-heading";
import { siteData } from "@/data/siteData";

export function CoursesSection() {
  return (
    <section
      id="courses"
      className="section-padding bg-gradient-to-b from-blue-50/75 to-white/80"
    >
      <Container>
        <div className="grid items-center gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <Reveal delay={100} className="order-2 lg:order-1">
            <div className="overflow-hidden rounded-3xl border border-blue-100 bg-white p-3 shadow-sm">
              <Image
                src={siteData.sectionImages.courses}
                alt="Course pathways and programs"
                width={760}
                height={460}
                unoptimized
                className="float-soft h-auto w-full rounded-2xl"
              />
            </div>
          </Reveal>
          <Reveal className="order-1 lg:order-2">
            <SectionHeading
              eyebrow="Programs"
              title="Courses and Study Pathways"
              description="Explore high-demand programs for local and international progression."
            />
          </Reveal>
        </div>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {siteData.courses.map((course, index) => {
            const Icon = iconMap[course.icon as keyof typeof iconMap] ?? fallbackIcon;
            return (
              <Reveal
                key={course.name}
                delay={index * 80}
                className="rounded-2xl border border-blue-100 bg-white p-6 transition hover:border-brand-gold/50 hover:shadow-soft"
              >
                <div className="inline-flex rounded-xl bg-brand-sky p-3 text-brand-blue">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 text-lg font-semibold text-brand-navy">{course.name}</h3>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
