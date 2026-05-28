import Image from "next/image";
import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { Container } from "@/components/container";
import { siteData } from "@/data/siteData";

export function Footer() {
  return (
    <footer className="bg-white/90">
      <Container className="py-12">
        <div className="grid gap-10 md:grid-cols-3">
          <div>
            <div className="flex items-center">
              <Image
                src="/images/globallogo.png"
                alt={`${siteData.brand.name} logo`}
                width={104}
                height={104}
                className="h-24 w-24 object-contain"
              />
            </div>
            <div className="mt-5 space-y-2 text-sm text-slate-600">
              <p className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-brand-blue" />
                <a
                  href={`tel:${siteData.contact.phone.replace(/\s+/g, "")}`}
                  className="hover:text-brand-blue"
                >
                  {siteData.contact.phone}
                </a>
              </p>
              <p className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-brand-blue" />
                <a href={`mailto:${siteData.contact.email}`} className="hover:text-brand-blue">
                  {siteData.contact.email}
                </a>
              </p>
              <p className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 text-brand-blue" />
                <span>{siteData.contact.address}</span>
              </p>
              <a
                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(siteData.contact.address)}`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex rounded-full bg-brand-blue px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-brand-navy"
              >
                Open in Google Maps
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wide text-brand-navy">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2 text-sm text-slate-600">
              {siteData.footer.quickLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="transition hover:text-brand-blue">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wide text-brand-navy">
              Core Services
            </h3>
            <ul className="mt-4 space-y-2 text-sm text-slate-600">
              {siteData.footer.services.map((service) => (
                <li key={service}>{service}</li>
              ))}
            </ul>
          </div>
        </div>
        <div className="mt-10 pt-6 text-sm text-slate-500">
          (c) {new Date().getFullYear()} {siteData.brand.name}. All rights reserved.
        </div>
      </Container>
    </footer>
  );
}
