import type { Metadata } from "next";
import { Mail, MapPin, Phone } from "lucide-react";
import { PageHeader } from "@/components/layout/PageHeader";
import { Card } from "@/components/ui/Card";
import { ContactForm } from "@/components/forms/ContactForm";
import { breadcrumbSchema } from "@/lib/schema";
import { buildMetadata } from "@/lib/seo";
import { managementContact } from "@/data/events";

export const metadata: Metadata = buildMetadata({
  title: "Contact",
  description: "Hubungi tim NOAH untuk inquiry, kerjasama, dan permintaan media.",
  path: "/contact",
});

export default function ContactPage() {
  const breadcrumb = breadcrumbSchema([
    { name: "Beranda", href: "/" },
    { name: "Contact", href: "/contact" },
  ]);
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />
      <PageHeader
        eyebrow="Contact"
        title="Sapa, kolaborasi, atau hubungi kami."
        description="Untuk inquiry konser dan booking gunakan halaman Tur & Event. Untuk pertanyaan umum dan media, isi formulir di bawah."
        crumbs={[{ label: "Beranda", href: "/" }, { label: "Contact" }]}
      />

      <section className="container-wide py-section grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
        <div className="lg:col-span-7 space-y-8">
          <ContactForm />
        </div>
        <aside className="lg:col-span-5 space-y-6">
          <Card className="p-7 space-y-6">
            <div>
              <p className="label-eyebrow mb-2">Management</p>
              <h3 className="font-display text-h3 leading-tight tracking-tight">Booking & Inquiry</h3>
            </div>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <Mail className="h-5 w-5 text-brand mt-0.5 shrink-0" />
                <a href={`mailto:${managementContact.email}`} className="text-body font-medium hover:text-brand transition-colors">
                  {managementContact.email}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="h-5 w-5 text-brand mt-0.5 shrink-0" />
                <span className="text-body font-medium">{managementContact.phone}</span>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-brand mt-0.5 shrink-0" />
                <span className="text-body">Jakarta, Indonesia</span>
              </li>
            </ul>
          </Card>
          <Card className="p-7 space-y-3">
            <p className="label-eyebrow">Media</p>
            <p className="font-display text-h3 leading-tight tracking-tight">press@noah-band.com</p>
            <p className="text-body-sm text-muted">
              Press kit, foto hi-res, dan biografi resmi tersedia di halaman Berita & Media.
            </p>
          </Card>
        </aside>
      </section>
    </>
  );
}
