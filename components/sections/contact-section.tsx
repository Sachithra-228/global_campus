import Image from "next/image";
import { Mail, MapPin, Phone } from "lucide-react";
import { Reveal } from "@/components/animations/reveal";
import { Container } from "@/components/container";
import { SectionHeading } from "@/components/section-heading";
import { siteData } from "@/data/siteData";

export function ContactSection() {
  return (
    <section
      id="contact"
      className="section-padding bg-gradient-to-b from-blue-50/75 to-white/80"
    >
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="Contact"
            title="Speak With a Student Advisor"
            description="Share your study interests and our Sri Lanka team will guide you on the next steps."
            centered
          />
        </Reveal>
        <div className="mt-12 grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <Reveal className="rounded-3xl border border-blue-100 bg-white p-7 shadow-sm md:p-8">
            <form className="grid gap-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="text-sm font-medium text-slate-700">
                  Name
                  <input
                    type="text"
                    placeholder="Enter your name"
                    className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none ring-brand-blue transition focus:ring-2"
                  />
                </label>
                <label className="text-sm font-medium text-slate-700">
                  Phone
                  <input
                    type="tel"
                    placeholder="+94"
                    className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none ring-brand-blue transition focus:ring-2"
                  />
                </label>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="text-sm font-medium text-slate-700">
                  Email
                  <input
                    type="email"
                    placeholder="your@email.com"
                    className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none ring-brand-blue transition focus:ring-2"
                  />
                </label>
                <label className="text-sm font-medium text-slate-700">
                  Preferred Country
                  <select className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none ring-brand-blue transition focus:ring-2">
                    <option value="">Select country</option>
                    {siteData.countries.map((country) => (
                      <option key={country.name} value={country.name}>
                        {country.name}
                      </option>
                    ))}
                  </select>
                </label>
              </div>
              <label className="text-sm font-medium text-slate-700">
                Message
                <textarea
                  placeholder="Tell us about your study plans"
                  rows={5}
                  className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none ring-brand-blue transition focus:ring-2"
                />
              </label>
              <button
                type="button"
                className="mt-2 w-fit rounded-full bg-brand-blue px-7 py-3.5 text-base font-semibold text-white transition hover:bg-brand-navy"
              >
                Send Inquiry
              </button>
            </form>
          </Reveal>

          <div className="space-y-6">
            <Reveal delay={80}>
              <div className="overflow-hidden rounded-3xl border border-blue-100 bg-white p-3 shadow-sm">
                <Image
                  src={siteData.sectionImages.contact}
                  alt="Consultancy office help desk"
                  width={760}
                  height={460}
                  unoptimized
                  className="float-soft-delay h-auto w-full rounded-2xl"
                />
              </div>
            </Reveal>
            <Reveal delay={120} className="rounded-3xl border border-blue-100 bg-white p-6 shadow-sm">
              <div className="space-y-4 text-sm text-slate-600">
                <p className="flex items-center gap-3">
                  <Phone className="h-4 w-4 text-brand-blue" />
                  {siteData.contact.phone}
                </p>
                <p className="flex items-center gap-3">
                  <Mail className="h-4 w-4 text-brand-blue" />
                  {siteData.contact.email}
                </p>
                <p className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 text-brand-blue" />
                  {siteData.contact.address}
                </p>
              </div>
            </Reveal>
            <Reveal
              delay={150}
              className="overflow-hidden rounded-3xl border border-blue-100 bg-white p-2 shadow-sm"
            >
              <iframe
                title="Google Map Placeholder"
                src={siteData.contact.mapEmbed}
                className="h-72 w-full rounded-2xl border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </Reveal>
          </div>
        </div>
      </Container>
    </section>
  );
}
