import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, ShieldCheck, Truck, Undo2 } from "lucide-react";
import { Reveal, RevealItem } from "@/components/animation/Reveal";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { ProductCard } from "@/components/cards/ProductCard";
import { products, limitedEditions } from "@/data/products";
import { breadcrumbSchema } from "@/lib/schema";
import { buildMetadata } from "@/lib/seo";
import { formatRupiah } from "@/lib/utils";
import { ProductPurchase } from "./ProductPurchase";

const ALL_PRODUCTS = [...products, ...limitedEditions];

const PERKS = [
  { icon: Truck, label: "Gratis ongkir di atas Rp 500.000" },
  { icon: ShieldCheck, label: "100% produk resmi bergaransi" },
  { icon: Undo2, label: "30 hari pengembalian mudah" },
];

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return ALL_PRODUCTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const product = ALL_PRODUCTS.find((p) => p.slug === slug);
  if (!product) return buildMetadata({ title: "Produk tidak ditemukan", noIndex: true });
  return buildMetadata({
    title: product.name,
    description: `${product.description} ${formatRupiah(product.price)} — merchandise resmi NOAH.`,
    path: `/toko/${product.slug}`,
    image: product.image,
  });
}

export default async function ProductDetailPage({ params }: Props) {
  const { slug } = await params;
  const product = ALL_PRODUCTS.find((p) => p.slug === slug);
  if (!product) notFound();

  const related = ALL_PRODUCTS.filter(
    (p) => p.id !== product.id && p.category === product.category
  ).slice(0, 4);
  const fallback = ALL_PRODUCTS.filter((p) => p.id !== product.id).slice(0, 4);
  const relatedFinal = related.length >= 3 ? related : fallback;

  // Build a small gallery: cover + 2 cropped variants (deterministic)
  const gallery = [
    product.image,
    `${product.image}&sat=-100`,
    `${product.image}&blur=200`,
  ];

  const breadcrumb = breadcrumbSchema([
    { name: "Beranda", href: "/" },
    { name: "Toko", href: "/toko" },
    { name: product.name, href: `/toko/${product.slug}` },
  ]);

  const productSchema = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.description,
    image: [product.image],
    brand: { "@type": "Brand", name: "NOAH" },
    offers: {
      "@type": "Offer",
      url: `https://noah-band.com/toko/${product.slug}`,
      priceCurrency: "IDR",
      price: product.price,
      availability:
        product.badge === "SOLD OUT"
          ? "https://schema.org/OutOfStock"
          : "https://schema.org/InStock",
    },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(productSchema) }} />

      <section className="relative pt-28 lg:pt-36 pb-section bg-paper border-b border-line">
        <div className="container-wide space-y-8">
          <Link
            href="/toko"
            className="inline-flex items-center gap-2 text-label uppercase tracking-[0.18em] text-muted hover:text-brand transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> Kembali ke Toko
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
            {/* Gallery */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-[1fr_auto] gap-4">
              <Reveal>
                <RevealItem className="relative aspect-square overflow-hidden rounded-md bg-paper-200">
                  <Image
                    src={gallery[0]}
                    alt={product.name}
                    fill
                    sizes="(min-width:1024px) 50vw, 100vw"
                    priority
                    className="object-cover"
                  />
                  {product.badge && (
                    <div className="absolute top-4 left-4">
                      <Badge variant={product.badge === "LIMITED" ? "limited" : "brand"}>
                        {product.badge}
                      </Badge>
                    </div>
                  )}
                </RevealItem>
              </Reveal>
              <div className="flex sm:flex-col gap-3 order-first sm:order-none">
                {gallery.map((src, i) => (
                  <div
                    key={src}
                    className="relative h-20 w-20 overflow-hidden rounded-md border border-line bg-paper-200 cursor-pointer hover:border-brand transition-colors"
                  >
                    <Image
                      src={src}
                      alt={`${product.name} — view ${i + 1}`}
                      fill
                      sizes="80px"
                      className="object-cover"
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* Info + buy */}
            <div className="lg:col-span-5 space-y-7">
              <Reveal staggerChildren={0.05} className="space-y-7">
                <RevealItem className="space-y-3">
                  <p className="label-eyebrow text-muted-fg">
                    {product.category.replace("-", " · ").toUpperCase()}
                  </p>
                  <h1 className="font-display text-h1 sm:text-h1 leading-[1.05] tracking-[-0.02em] text-balance">
                    {product.name}
                  </h1>
                  <p className="text-body-lg text-muted leading-relaxed text-pretty">
                    {product.description}
                  </p>
                  {product.remaining != null && (
                    <p className="text-label uppercase tracking-[0.18em] text-brand">
                      Hanya tersisa {product.remaining} item
                    </p>
                  )}
                </RevealItem>
                <RevealItem>
                  <ProductPurchase product={product} />
                </RevealItem>
                <RevealItem>
                  <ul className="grid grid-cols-1 gap-3 pt-6 border-t border-line">
                    {PERKS.map((p) => (
                      <li key={p.label} className="flex items-center gap-3 text-body-sm text-muted">
                        <p.icon className="h-4 w-4 text-brand shrink-0" />
                        {p.label}
                      </li>
                    ))}
                  </ul>
                </RevealItem>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* Detail accordion-like info */}
      <section className="container-wide py-section">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12">
          <DetailBlock
            title="Bahan & Detail"
            items={[
              "Katun premium 100% combed 24s",
              "Cetakan plastisol kualitas eksport",
              "Jahitan double-stitch tahan lama",
              "Pre-shrunk untuk meminimalisir penyusutan",
            ]}
          />
          <DetailBlock
            title="Pengiriman"
            items={[
              "Diproses dalam 2-3 hari kerja",
              "Gratis ongkir untuk pembelian Rp 500.000+",
              "Pengiriman ke seluruh Indonesia",
              "Internasional tersedia berdasarkan permintaan",
            ]}
          />
          <DetailBlock
            title="Pengembalian"
            items={[
              "Pengembalian dalam 30 hari",
              "Produk harus dalam kondisi asli",
              "Tag dan kemasan tetap utuh",
              "Pengembalian dana 7 hari kerja",
            ]}
          />
        </div>
      </section>

      {/* Related */}
      {relatedFinal.length > 0 && (
        <section className="bg-paper-200/60 py-section border-t border-line">
          <div className="container-wide space-y-12">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
              <div className="space-y-3">
                <p className="label-eyebrow flex items-center gap-3">
                  <span className="editorial-rule" /> Mungkin Anda Suka
                </p>
                <h2 className="font-display text-h2 leading-tight tracking-tight">
                  Produk Terkait
                </h2>
              </div>
              <Button asChild variant="secondary">
                <Link href="/toko">
                  Semua Produk <ArrowUpRight className="h-4 w-4" />
                </Link>
              </Button>
            </div>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
              {relatedFinal.map((p, i) => (
                <ProductCard key={p.id} product={p} index={i} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}

function DetailBlock({ title, items }: { title: string; items: string[] }) {
  return (
    <div className="space-y-4 border-t-2 border-ink pt-5">
      <h3 className="font-display text-h3 leading-tight tracking-tight">{title}</h3>
      <ul className="space-y-2 text-body text-ink/80">
        {items.map((item) => (
          <li key={item} className="flex gap-3">
            <span className="text-brand">·</span>
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
