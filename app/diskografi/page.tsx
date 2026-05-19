import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/PageHeader";
import { DiskografiClient } from "./DiskografiClient";
import { buildMetadata } from "@/lib/seo";
import { breadcrumbSchema } from "@/lib/schema";

export const metadata: Metadata = buildMetadata({
  title: "Diskografi",
  description:
    "Koleksi lengkap album dan singles NOAH dan Peterpan. Filter berdasarkan era, tipe, dan tahun.",
  path: "/diskografi",
});

export default function DiskografiPage() {
  const breadcrumb = breadcrumbSchema([
    { name: "Beranda", href: "/" },
    { name: "Diskografi", href: "/diskografi" },
  ]);
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}
      />
      <PageHeader
        eyebrow="Diskografi"
        title="Koleksi Lengkap Musik NOAH dan Peterpan."
        description="Dua dekade dalam karya — dari rilisan studio, soundtrack, hingga kompilasi yang membentuk cerita musikal NOAH."
        crumbs={[{ label: "Beranda", href: "/" }, { label: "Diskografi" }]}
      />
      <DiskografiClient />
    </>
  );
}
