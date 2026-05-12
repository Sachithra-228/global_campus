import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/animations/reveal";
import { Container } from "@/components/container";
import { CountriesFlagsGallery } from "@/components/sections/countries-flags-gallery";
import { SectionHeading } from "@/components/section-heading";
import { siteData } from "@/data/siteData";

export function CountriesSection() {
  return (
    <section
      id="countries"
      className="section-padding bg-gradient-to-b from-white/90 to-blue-50/55"
    >
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="Study Destinations"
            title="Popular Countries for Sri Lankan Students"
            description="Choose from globally respected education systems with diverse pathways."
            centered
          />
        </Reveal>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {siteData.countries.map((country, index) => (
            <Reveal
              key={country.name}
              delay={index * 90}
              className="group rounded-2xl border border-blue-100 bg-white p-6 transition duration-300 hover:-translate-y-1 hover:shadow-soft"
            >
              <div className="relative mb-5 overflow-hidden rounded-xl">
                <Image
                  src={country.image}
                  alt={`${country.name} study destination`}
                  width={520}
                  height={300}
                  unoptimized
                  className="h-36 w-full object-cover transition duration-300 group-hover:scale-105"
                />
                <div className="absolute left-3 top-3 rounded-lg bg-white/90 p-1.5 shadow-sm">
                  <Image
                    src={country.flag}
                    alt={`${country.name} flag`}
                    width={28}
                    height={20}
                    unoptimized
                    className="h-5 w-7 rounded-sm object-cover"
                  />
                </div>
              </div>
              <div className="flex items-start justify-between">
                <h3 className="text-xl font-semibold text-brand-navy">{country.name}</h3>
                <ArrowUpRight className="h-4 w-4 text-brand-gold transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </div>
              <p className="mt-3 text-sm leading-6 text-slate-600">{country.summary}</p>
            </Reveal>
          ))}
        </div>

        <Reveal delay={120}>
          <CountriesFlagsGallery
            items={siteData.countries.map((country) => ({
              image: country.flag.replace("/w80/", "/w320/"),
              text: ""
            }))}
          />
        </Reveal>
      </Container>
    </section>
  );
}
