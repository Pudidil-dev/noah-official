import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, MapPin, Music2, Calendar } from "lucide-react";
import { Reveal, RevealItem } from "@/components/animation/Reveal";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { MemberCard } from "@/components/cards/MemberCard";
import { members } from "@/data/members";
import { breadcrumbSchema } from "@/lib/schema";
import { buildMetadata } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return members.map((m) => ({ slug: m.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const member = members.find((m) => m.slug === slug);
  if (!member) return buildMetadata({ title: "Anggota tidak ditemukan", noIndex: true });
  return buildMetadata({
    title: `${member.name} — ${member.role}`,
    description: member.bio,
    path: `/cerita-band/${member.slug}`,
    image: member.heroImage ?? member.image,
    type: "article",
  });
}

export default async function MemberDetailPage({ params }: Props) {
  const { slug } = await params;
  const member = members.find((m) => m.slug === slug);
  if (!member) notFound();

  const others = members.filter((m) => m.id !== member.id && m.era === member.era).slice(0, 3);
  const breadcrumb = breadcrumbSchema([
    { name: "Beranda", href: "/" },
    { name: "Cerita Band", href: "/cerita-band" },
    { name: member.name, href: `/cerita-band/${member.slug}` },
  ]);

  const personSchema = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: member.fullName ?? member.name,
    alternateName: member.name,
    jobTitle: member.role,
    image: member.heroImage ?? member.image,
    birthDate: member.bornYear ? String(member.bornYear) : undefined,
    birthPlace: member.hometown
      ? { "@type": "Place", name: member.hometown }
      : undefined,
    memberOf: { "@type": "MusicGroup", name: "NOAH" },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }} />

      {/* Hero — split portrait + meta */}
      <section className="relative pt-28 lg:pt-36 pb-section bg-paper">
        <div className="container-wide grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          <div className="lg:col-span-6">
            <Link
              href="/cerita-band"
              className="inline-flex items-center gap-2 text-label uppercase tracking-[0.18em] text-muted hover:text-brand transition-colors mb-6"
            >
              <ArrowLeft className="h-3.5 w-3.5" /> Kembali ke Cerita Band
            </Link>
            <Reveal>
              <RevealItem className="relative aspect-[4/5] overflow-hidden rounded-md bg-ink-900 shadow-card">
                <Image
                  src={member.heroImage ?? member.image}
                  alt={`Portrait ${member.name} — ${member.role}`}
                  fill
                  sizes="(min-width:1024px) 50vw, 100vw"
                  priority
                  style={{ objectPosition: member.imagePosition ?? "center top" }}
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink-900/70 via-transparent to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8 text-paper-100">
                  <p className="text-label uppercase tracking-[0.2em] text-paper-100/70 mb-2">
                    {member.role}
                  </p>
                  <p className="font-display text-display leading-[0.85] tracking-[-0.04em] font-extrabold">
                    {member.name}
                  </p>
                </div>
              </RevealItem>
            </Reveal>
          </div>

          <div className="lg:col-span-6 space-y-7 lg:pt-12">
            <Reveal staggerChildren={0.05} className="space-y-7">
              <RevealItem className="flex flex-wrap items-center gap-3">
                <Badge variant={member.era === "active" ? "brand" : "muted"}>
                  {member.era === "active" ? "Active Member" : "Alumni"}
                </Badge>
                {member.joined && (
                  <span className="inline-flex items-center gap-2 text-label uppercase tracking-[0.18em] text-muted-fg">
                    <Calendar className="h-3.5 w-3.5" /> Bergabung {member.joined}
                  </span>
                )}
              </RevealItem>

              {member.fullName && (
                <RevealItem>
                  <p className="font-display text-h2 leading-tight tracking-tight text-balance">
                    {member.fullName}
                  </p>
                </RevealItem>
              )}

              <RevealItem className="space-y-5">
                {member.longBio.map((para, i) => (
                  <p
                    key={i}
                    className={
                      i === 0
                        ? "text-body-lg sm:text-lead text-ink/85 leading-relaxed text-pretty"
                        : "text-body-lg text-muted leading-relaxed text-pretty"
                    }
                  >
                    {para}
                  </p>
                ))}
              </RevealItem>

              <RevealItem className="grid grid-cols-2 gap-5 pt-5 border-t border-line">
                {member.bornYear && (
                  <Stat label="Tahun lahir" value={String(member.bornYear)} />
                )}
                {member.hometown && (
                  <Stat label="Asal" value={member.hometown} icon={MapPin} />
                )}
              </RevealItem>

              {member.social && member.social.length > 0 && (
                <RevealItem className="flex flex-wrap gap-2 pt-2">
                  {member.social.map((s) => (
                    <a
                      key={s.label}
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-10 items-center gap-2 rounded-full border border-line bg-white px-4 text-label uppercase tracking-[0.18em] text-ink hover:border-brand hover:text-brand cursor-pointer transition-colors"
                    >
                      {s.label}
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  ))}
                </RevealItem>
              )}
            </Reveal>
          </div>
        </div>
      </section>

      {/* Signature songs */}
      <section className="bg-paper-200/60 py-section border-y border-line">
        <div className="container-wide grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          <div className="lg:col-span-5 lg:sticky lg:top-32 space-y-5">
            <p className="label-eyebrow flex items-center gap-3">
              <span className="editorial-rule" /> Signature Songs
            </p>
            <h2 className="font-display text-h2 sm:text-h1 leading-[1.05] tracking-tight text-balance">
              Lagu-lagu yang membawa nama {member.name}.
            </h2>
            <p className="text-body-lg text-muted text-pretty">
              Karya-karya yang paling diingat dari kontribusinya di band.
            </p>
          </div>
          <ol className="lg:col-span-7 divide-y divide-line border-y border-line">
            {member.signatureSongs.map((song, i) => (
              <li
                key={song}
                className="group grid grid-cols-[3rem_1fr_auto] items-center gap-4 py-5 cursor-pointer hover:bg-white/50 transition-colors"
              >
                <span className="text-muted-fg tabular-nums text-body-sm">
                  {(i + 1).toString().padStart(2, "0")}
                </span>
                <span className="font-display text-h3 leading-tight tracking-tight group-hover:text-brand transition-colors">
                  {song}
                </span>
                <Music2 className="h-5 w-5 text-ink/30 group-hover:text-brand transition-colors" />
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Gear */}
      {member.gear && member.gear.length > 0 && (
        <section className="container-wide py-section">
          <div className="flex flex-col lg:flex-row gap-10 lg:gap-16 items-start">
            <div className="lg:w-1/3 space-y-4">
              <p className="label-eyebrow flex items-center gap-3">
                <span className="editorial-rule" /> Gear & Setup
              </p>
              <h2 className="font-display text-h2 leading-tight tracking-tight">
                Peralatan signature.
              </h2>
              <p className="text-body-lg text-muted text-pretty">
                Pilihan instrumen dan perangkat yang menemani perjalanan musik {member.name}.
              </p>
            </div>
            <dl className="lg:w-2/3 grid grid-cols-1 sm:grid-cols-2 gap-5">
              {member.gear.map((g) => (
                <div
                  key={g.label}
                  className="border-t-2 border-ink pt-4 space-y-1.5"
                >
                  <dt className="text-label uppercase tracking-[0.18em] text-muted-fg">{g.label}</dt>
                  <dd className="font-display text-h4 leading-tight tracking-tight">{g.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>
      )}

      {/* Other members */}
      {others.length > 0 && (
        <section className="bg-paper-200/60 py-section border-t border-line">
          <div className="container-wide space-y-12">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
              <div className="space-y-3">
                <p className="label-eyebrow flex items-center gap-3">
                  <span className="editorial-rule" /> Personil Lainnya
                </p>
                <h2 className="font-display text-h2 leading-tight tracking-tight">
                  {member.era === "active" ? "Active Members" : "Alumni & Sahabat"}
                </h2>
              </div>
              <Button asChild variant="secondary">
                <Link href="/cerita-band">
                  Cerita Lengkap Band <ArrowUpRight className="h-4 w-4" />
                </Link>
              </Button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
              {others.map((m, i) => (
                <MemberCard key={m.id} member={m} index={i} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}

function Stat({
  label,
  value,
  icon: Icon,
}: {
  label: string;
  value: string;
  icon?: typeof MapPin;
}) {
  return (
    <div className="space-y-1.5">
      <p className="text-label uppercase tracking-[0.18em] text-muted-fg flex items-center gap-2">
        {Icon && <Icon className="h-3.5 w-3.5" />}
        {label}
      </p>
      <p className="font-display text-h3 leading-none tracking-tight tabular-nums">{value}</p>
    </div>
  );
}
