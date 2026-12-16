// Pengelompokan kategori untuk chip filter di /jasa-website.
// Hanya tampilan: data demo (lib/demoLinks.ts) tidak diubah.
// Kategori yang belum terdaftar di sini otomatis masuk "lainnya".

export const KELOMPOK = [
  { id: "makanan", label: "Makanan", isi: ["bakery", "kuliner", "kafe", "makanan-ringan", "martabak"] },
  { id: "kecantikan", label: "Kecantikan", isi: ["salon", "makeup-artist", "baby-spa", "parfum"] },
  { id: "kesehatan", label: "Kesehatan", isi: ["klinik", "klinik-gigi", "gym", "sports-club"] },
  { id: "hewan-tani", label: "Hewan & Tani", isi: ["petshop", "klinik-hewan", "peternakan", "agribisnis"] },
  { id: "otomotif", label: "Otomotif", isi: ["showroom-mobil", "bengkel", "carwash", "rental"] },
  { id: "properti", label: "Properti", isi: ["properti", "villa", "konstruksi-renovasi", "mebel", "las-fabrikasi"] },
  { id: "acara", label: "Acara & Kreatif", isi: ["wedding", "undangan", "fotografer", "florist", "percetakan"] },
  {
    id: "lainnya",
    label: "Toko & Lainnya",
    isi: ["fashion-aksesoris", "konter-hp", "marketplace", "kerajinan-rotan", "konveksi", "laundry", "kursus", "sekolah", "advokat", "umkm"],
  },
];

export const kelompokDari = (slug: string) => KELOMPOK.find((k) => k.isi.includes(slug))?.id ?? "lainnya";
