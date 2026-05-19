import type { Metadata } from "next";
import { Suspense } from "react";
import { PageHeader } from "@/components/layout/PageHeader";
import { SearchClient } from "./SearchClient";
import { breadcrumbSchema } from "@/lib/schema";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Cari",
  description: "Cari album, berita, produk, anggota, atau event di seluruh situs NOAH.",
  path: "/search",
});

export default function SearchPage() {
  const breadcrumb = breadcrumbSchema([
    { name: "Beranda", href: "/" },
    { name: "Cari", href: "/search" },
  ]);
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />
      <PageHeader
        eyebrow="Cari"
        title="Temukan apa pun di dunia NOAH."
        description="Telusuri album, berita, merchandise, anggota band, dan event historis. Hasil muncul saat kamu mengetik."
        crumbs={[{ label: "Beranda", href: "/" }, { label: "Cari" }]}
      />
      <Suspense fallback={<SearchSkeleton />}>
        <SearchClient />
      </Suspense>
    </>
  );
}

function SearchSkeleton() {
  return (
    <section className="container-wide py-section">
      <div className="h-14 w-full max-w-2xl rounded-md bg-paper-200 animate-pulse" />
    </section>
  );
}
