import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/PageHeader";
import { CheckoutClient } from "./CheckoutClient";
import { breadcrumbSchema } from "@/lib/schema";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Checkout",
  description: "Selesaikan pesanan Anda dengan aman.",
  path: "/checkout",
  noIndex: true,
});

export default function CheckoutPage() {
  const breadcrumb = breadcrumbSchema([
    { name: "Beranda", href: "/" },
    { name: "Toko", href: "/toko" },
    { name: "Keranjang", href: "/keranjang" },
    { name: "Checkout", href: "/checkout" },
  ]);
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />
      <PageHeader
        eyebrow="Checkout"
        title="Selesaikan pesanan Anda."
        description="Tiga langkah singkat: pengiriman, pembayaran, konfirmasi."
        crumbs={[
          { label: "Beranda", href: "/" },
          { label: "Keranjang", href: "/keranjang" },
          { label: "Checkout" },
        ]}
      />
      <CheckoutClient />
    </>
  );
}
