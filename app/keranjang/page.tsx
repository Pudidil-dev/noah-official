import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/PageHeader";
import { CartClient } from "./CartClient";
import { breadcrumbSchema } from "@/lib/schema";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Keranjang",
  description: "Tinjau pesanan Anda — merchandise resmi NOAH yang akan masuk ke checkout.",
  path: "/keranjang",
  noIndex: true,
});

export default function KeranjangPage() {
  const breadcrumb = breadcrumbSchema([
    { name: "Beranda", href: "/" },
    { name: "Toko", href: "/toko" },
    { name: "Keranjang", href: "/keranjang" },
  ]);
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />
      <PageHeader
        eyebrow="Keranjang"
        title="Tinjau pesanan Anda."
        description="Periksa kembali item, ukuran, dan jumlah sebelum melanjutkan ke checkout."
        crumbs={[
          { label: "Beranda", href: "/" },
          { label: "Toko", href: "/toko" },
          { label: "Keranjang" },
        ]}
      />
      <CartClient />
    </>
  );
}
