import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import CtaButton from "@/components/CtaButton";
import WaButton from "@/components/WaButton";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import { DEMO_GROUPS, type DemoGroup } from "@/lib/demoLinks";
import { getIndustryContent } from "@/lib/industries";

const TITLE = "Jasa Pembuatan Website Bisnis";
const DESCRIPTION =
  "Jasa pembuatan website bisnis mulai Rp799.000. Lihat contoh demo sesuai jenis usaha Anda, lalu konsultasi lewat WhatsApp.";
const WA_MESSAGE = "Halo, saya ingin konsultasi pembuatan website.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/jasa-website" },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: "/jasa-website",
    images: [{ url: "/images/rian-portrait.png", alt: "SCH Digital Agency" }],
  },
};

const PACKAGES = [
  { nama: "Starter", harga: "Rp799.000", isi: "Website sederhana menggunakan subdomain.", utama: false },
  { nama: "Landing Page", harga: "Rp1.200.000", isi: "Domain .com, hosting 12 bulan, dan SSL.", utama: true },
  { nama: "Website Bisnis", harga: "Rp2.200.000", isi: "Website multi-halaman untuk kebutuhan bisnis.", utama: false },
];

const ADVANCED = [
  { nama: "Toko Online", harga: "Rp4,9 juta" },
  { nama: "Company Profile", harga: "Rp5,5 juta" },
];

const STEPS = [
  { judul: "Konsultasi kebutuhan", isi: "Ceritakan bisnis Anda dan apa yang ingin ditampilkan." },
  { judul: "Konsep dan desain", isi: "Pilih contoh atau gaya yang paling cocok sebagai titik awal." },
  { judul: "Pengembangan", isi: "Website dibuat dengan isi dan identitas bisnis Anda. DP 50%." },
  { judul: "Review dan publikasi", isi: "Anda cek dan setujui, pelunasan, lalu website dipublikasikan." },
];

const REASONS = [
  "Desain menyesuaikan karakter bisnis Anda",
  "Tampilan responsif di HP",
  "Tombol WhatsApp dan kontak yang jelas",
  "Struktur halaman sesuai kebutuhan",
  "Contoh demo bisa dicoba sebelum memesan",
  "Panduan penggunaan setelah website selesai",
];

const FAQS = [
  {
    q: "Berapa lama pengerjaannya?",
    a: "Tergantung jenis website dan kelengkapan materi. Estimasi waktu saya sampaikan saat konsultasi.",
  },
  {
    q: "Apakah domain dan hosting sudah termasuk?",
    a: "Paket Landing Page sudah termasuk domain .com, hosting 12 bulan, dan SSL. Paket Starter menggunakan subdomain. Untuk paket lain, rinciannya dijelaskan saat konsultasi.",
  },
  {
    q: "Bagaimana sistem pembayarannya?",
    a: "DP 50% di awal, pelunasan setelah website selesai dan Anda setujui.",
  },
  {
    q: "Apakah bisa revisi?",
    a: "Ada tahap review sebelum website dipublikasikan. Batas revisi disepakati di awal.",
  },
  {
    q: "Jenis usaha saya tidak ada di daftar contoh, bagaimana?",
    a: "Tetap bisa. Contoh yang paling mendekati dipakai sebagai titik awal, lalu disesuaikan dengan usaha Anda.",
  },
];

const H2 = "border-l-4 border-cyan-400 pl-3 font-display text-xl font-bold text-white md:text-2xl";
const FEATURED = 6;

function DemoCard({ group }: { group: DemoGroup }) {
  const intro = getIndustryContent(group.industri)?.intro;
  return (
    <li>
      <Link
        href={`/jasa-website/${group.industri}`}
        className="group flex h-full flex-col overflow-hidden rounded-xl border border-white/10 transition-colors hover:border-cyan-400"
      >
        {group.thumbnail && (
          <div className="relative h-36 w-full overflow-hidden bg-neutral-800">
            <img
              src={group.thumbnail}
              alt={group.label}
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
            />
          </div>
        )}
        <div className="flex flex-1 flex-col px-4 py-3">
          <span className="font-mono text-sm font-bold text-white group-hover:text-cyan-400">{group.label}</span>
          {intro && <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-neutral-400">{intro}</p>}
          <span className="mt-3 font-mono text-[11px] uppercase tracking-wide text-cyan-400">Lihat contoh →</span>
        </div>
      </Link>
    </li>
  );
}

export default function JasaWebsitePage() {
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQS.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  return (
    <main className="min-h-screen bg-[#0a0a0a] text-neutral-200">
      <Navbar />
      <div className="mx-auto max-w-5xl px-6 pt-32 pb-24">
        {/* Hero */}
        <section className="grid items-center gap-10 md:grid-cols-2">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.3em] text-cyan-400/70">Jasa Pembuatan Website</p>
            <h1 className="mt-4 bg-gradient-to-r from-white via-cyan-300 to-purple-400 bg-clip-text font-display text-3xl font-bold leading-tight text-transparent md:text-5xl">
              Bisnis Anda Layak Tampil Lebih Profesional
            </h1>
            <p className="mt-5 leading-relaxed text-neutral-300">
              Saya bantu bisnis punya website yang membangun kepercayaan, menampilkan layanan dengan jelas, dan
              memudahkan calon pelanggan menghubungi Anda. Mulai Rp799.000.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <WaButton message={WA_MESSAGE} trackLabel="Jasa Website Hero">
                Konsultasi Gratis
              </WaButton>
              <CtaButton href="#contoh" variant="secondary" external={false}>
                Lihat Contoh
              </CtaButton>
            </div>
          </div>

          <div className="overflow-hidden rounded-2xl border border-cyan-400/30 shadow-[0_0_40px_rgba(0,245,255,0.15)]">
            <div className="flex items-center justify-between bg-[#1c1410] px-4 py-3">
              <span className="text-sm font-bold text-amber-100">Roti Hangat</span>
              <span className="font-mono text-[10px] text-amber-100/60">Menu · Galeri · Kontak</span>
            </div>
            <div className="relative aspect-video">
              <img src={DEMO_GROUPS[0].thumbnail} alt="Contoh tampilan website bakery" className="h-full w-full object-cover" />
              <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-black/90 via-black/40 to-transparent p-4">
                <p className="text-lg font-bold text-white">Roti segar setiap pagi</p>
                <p className="text-xs text-neutral-300">Pesan hari ini, ambil besok.</p>
                <span className="mt-2 self-start rounded-full bg-amber-400 px-3 py-1 text-xs font-bold text-black">Pesan via WhatsApp</span>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-2 bg-[#1c1410] p-3 text-center text-[11px] text-amber-100">
              {["Roti Gandum", "Croissant", "Kue Ulang Tahun"].map((m) => (
                <span key={m} className="rounded-lg border border-amber-100/15 px-1 py-2">{m}</span>
              ))}
            </div>
          </div>
        </section>

        {/* Contoh website */}
        <section id="contoh" className="mt-20 scroll-mt-28">
          <h2 className={H2}>Contoh Website per Jenis Usaha</h2>
          <p className="mt-3 text-neutral-400">Pilih yang paling dekat dengan bisnis Anda, lalu coba demonya.</p>
          <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {DEMO_GROUPS.slice(0, FEATURED).map((g) => (
              <DemoCard key={g.industri} group={g} />
            ))}
          </ul>
          {/* <details> menjaga semua link tetap ada di HTML untuk SEO */}
          <details className="group/all mt-4">
            <summary className="cursor-pointer list-none rounded-full border border-cyan-400/40 px-6 py-3 text-center font-mono text-sm uppercase tracking-wide text-cyan-400 hover:bg-cyan-400/10">
              <span className="group-open/all:hidden">Lihat semua {DEMO_GROUPS.length} kategori</span>
              <span className="hidden group-open/all:inline">Tutup daftar</span>
            </summary>
            <ul className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {DEMO_GROUPS.slice(FEATURED).map((g) => (
                <DemoCard key={g.industri} group={g} />
              ))}
            </ul>
          </details>
        </section>

        {/* Layanan dan harga */}
        <section className="mt-20">
          <h2 className={H2}>Paket dan Harga</h2>
          <ul className="mt-6 grid gap-4 md:grid-cols-3">
            {PACKAGES.map((p) => (
              <li
                key={p.nama}
                className={`flex flex-col rounded-2xl border p-6 ${p.utama ? "border-cyan-400 bg-cyan-400/[0.06]" : "border-white/10"}`}
              >
                {p.utama && (
                  <span className="mb-3 self-start rounded-full bg-cyan-400 px-3 py-1 font-mono text-[10px] font-bold uppercase text-black">
                    Rekomendasi
                  </span>
                )}
                <h3 className="font-mono text-sm uppercase tracking-wide text-neutral-300">{p.nama}</h3>
                <p className="mt-2 font-display text-2xl font-bold text-white">{p.harga}</p>
                <p className="mt-3 mb-6 text-sm text-neutral-400">{p.isi}</p>
                <WaButton
                  message={`Halo, saya tertarik dengan paket ${p.nama} (${p.harga}).`}
                  trackLabel={`Jasa Website Paket ${p.nama}`}
                  variant={p.utama ? "primary" : "secondary"}
                  className="mt-auto"
                  fullWidth
                >
                  Pilih Paket
                </WaButton>
              </li>
            ))}
          </ul>
          <ul className="mt-4 grid gap-4 md:grid-cols-2">
            {ADVANCED.map((p) => (
              <li key={p.nama} className="flex justify-between rounded-xl border border-white/10 px-5 py-4 font-mono text-sm">
                <span className="text-white">{p.nama}</span>
                <span className="text-cyan-400">mulai {p.harga}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Proses */}
        <section className="mt-20">
          <h2 className={H2}>Proses Pengerjaan</h2>
          <ol className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {STEPS.map((s, i) => (
              <li key={s.judul} className="rounded-xl border border-white/10 p-5">
                <span className="font-display text-sm text-cyan-400">0{i + 1}</span>
                <h3 className="mt-2 font-bold text-white">{s.judul}</h3>
                <p className="mt-2 text-sm text-neutral-400">{s.isi}</p>
              </li>
            ))}
          </ol>
        </section>

        {/* Keunggulan */}
        <section className="mt-20">
          <h2 className={H2}>Yang Anda Dapatkan</h2>
          <ul className="mt-6 grid gap-3 font-mono text-sm sm:grid-cols-2">
            {REASONS.map((r) => (
              <li key={r}>
                <span className="text-cyan-400">▸</span> {r}
              </li>
            ))}
          </ul>
          <Link href="/about" className="mt-6 inline-block font-mono text-xs text-cyan-400 underline underline-offset-2">
            Kenalan dengan Rian, developer di balik SCH →
          </Link>
        </section>

        {/* FAQ */}
        <section className="mt-20">
          <h2 className={H2}>Pertanyaan Umum</h2>
          <div className="mt-6 grid gap-3">
            {FAQS.map((f) => (
              <details key={f.q} className="rounded-xl border border-white/10 px-5 py-4">
                <summary className="cursor-pointer text-white">{f.q}</summary>
                <p className="mt-3 text-sm leading-relaxed text-neutral-400">{f.a}</p>
              </details>
            ))}
          </div>
        </section>

        {/* CTA penutup */}
        <section id="cta" className="mt-20 rounded-2xl border border-cyan-400/20 p-8 text-center">
          <h2 className="font-display text-xl font-bold text-white md:text-2xl">Siap Punya Website untuk Bisnis Anda?</h2>
          <p className="mt-3 text-sm text-neutral-400">Ceritakan kebutuhan Anda, saya bantu pilih paket yang sesuai.</p>
          <WaButton message={WA_MESSAGE} trackLabel="Jasa Website CTA" className="mt-6">
            Konsultasi via WhatsApp
          </WaButton>
        </section>

        <FloatingWhatsApp phone="6283870880997" message={WA_MESSAGE} hideWhenVisibleId="cta" />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      </div>
    </main>
  );
}
