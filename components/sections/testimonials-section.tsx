import Image from "next/image";
import { Quote } from "lucide-react";
import { Reveal } from "@/components/animations/reveal";
import { Container } from "@/components/container";
import { SectionHeading } from "@/components/section-heading";
import { siteData } from "@/data/siteData";

export function TestimonialsSection() {
  return (
    <section className="section-padding bg-gradient-to-b from-white/90 to-blue-50/55">
      <Container>
        <div className="grid items-center gap-8 lg:grid-cols-[1.05fr_0.95fr]">
          <Reveal>
            <SectionHeading
              eyebrow="Testimonials"
              title="What Our Students Say"
              description="Real student experiences from their study journey with our team."
            />
          </Reveal>
          <Reveal delay={100}>
            <div className="overflow-hidden rounded-3xl border border-blue-100 bg-white p-3 shadow-sm">
              <Image
                src={siteData.sectionImages.testimonials}
                alt="Students sharing success stories"
                width={760}
                height={460}
                unoptimized
                className="float-soft h-auto w-full rounded-2xl"
              />
            </div>
          </Reveal>
        </div>
        <div className="mt-12 grid gap-5 lg:grid-cols-3">
          {siteData.testimonials.map((item, index) => (
            <Reveal
              key={item.name}
              delay={index * 90}
              className="rounded-2xl border border-blue-100 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-soft"
            >
              <Quote className="h-6 w-6 text-brand-gold" />
              <p className="mt-4 text-sm leading-7 text-slate-600">
                &ldquo;{item.quote}&rdquo;
              </p>
              <div className="mt-6">
                <p className="font-semibold text-brand-navy">{item.name}</p>
                <p className="text-sm text-slate-500">{item.program}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
