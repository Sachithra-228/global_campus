import Link from "next/link";
import { Container } from "@/components/container";
import { siteData } from "@/data/siteData";

export function Footer() {
  return (
    <footer className="bg-white/90">
      <Container className="py-12">
        <div className="grid gap-10 md:grid-cols-3">
          <div>
            <p className="text-xl font-semibold text-brand-navy">{siteData.brand.name}</p>
            <p className="mt-3 max-w-sm text-sm leading-6 text-slate-600">
              Supporting Sri Lankan students with local and international education
              pathways through practical, transparent guidance.
            </p>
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
          © {new Date().getFullYear()} {siteData.brand.name}. All rights reserved.
        </div>
      </Container>
    </footer>
  );
}
