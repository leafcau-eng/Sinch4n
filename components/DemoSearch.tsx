"use client";

export default function DemoSearch() {
  function cari(nilai: string) {
    const bagian = document.getElementById("contoh");
    const daftar = bagian?.querySelector("details");
    if (!bagian || !daftar) return;
    const kata = nilai.trim().toLowerCase();
    let jumlah = 0;
    bagian.querySelectorAll<HTMLElement>("li[data-cari]").forEach((li) => {
      const cocok = (li.dataset.cari ?? "").includes(kata);
      li.hidden = !cocok;
      if (cocok) jumlah++;
    });
    daftar.open = kata !== "";
    daftar.querySelector("summary")!.hidden = kata !== "";
    document.getElementById("cari-kosong")!.hidden = jumlah > 0;
  }

  return (
    <div className="mt-5">
      <input
        type="search"
        onChange={(e) => cari(e.target.value)}
        placeholder="Cari jenis usaha, misal: laundry"
        aria-label="Cari jenis usaha"
        className="w-full rounded-full border border-blue-400/60 bg-blue-950/40 px-5 py-3 text-base text-white placeholder:text-blue-200/60 focus:border-cyan-300 focus:outline-none"
      />
      <p id="cari-kosong" hidden className="mt-3 text-sm text-neutral-400">
        Belum ada contohnya. Tetap bisa dibuatkan, konsultasikan lewat WhatsApp.
      </p>
    </div>
  );
}
