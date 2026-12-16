"use client";

import { useEffect, useState } from "react";
import { KELOMPOK } from "@/lib/katalogKelompok";

function terapkanFilter(kata: string, kelompok: string) {
  const bagian = document.getElementById("contoh");
  const daftar = bagian?.querySelector("details");
  const ringkasan = daftar?.querySelector("summary");
  const kosong = document.getElementById("cari-kosong");
  if (!bagian || !daftar || !ringkasan || !kosong) return;
  const q = kata.trim().toLowerCase();
  let jumlah = 0;
  bagian.querySelectorAll<HTMLElement>("li[data-cari]").forEach((li) => {
    const cocok =
      (li.dataset.cari ?? "").includes(q) &&
      (kelompok === "semua" || li.dataset.kelompok === kelompok);
    li.hidden = !cocok;
    if (cocok) jumlah++;
  });
  const aktif = q !== "" || kelompok !== "semua";
  daftar.open = aktif;
  ringkasan.hidden = aktif;
  kosong.hidden = jumlah > 0;
}

export default function DemoSearch() {
  const [kata, setKata] = useState("");
  const [kelompok, setKelompok] = useState("semua");

  useEffect(() => {
    terapkanFilter(kata, kelompok);
  }, [kata, kelompok]);

  const chips = [{ id: "semua", label: "Semua" }, ...KELOMPOK.map(({ id, label }) => ({ id, label }))];

  return (
    <div className="mt-5">
      <input
        type="search"
        value={kata}
        onChange={(e) => setKata(e.target.value)}
        placeholder="Cari jenis usaha, misal: laundry"
        aria-label="Cari jenis usaha"
        className="w-full rounded-full border border-blue-400/60 bg-blue-950/40 px-5 py-3 text-base text-white placeholder:text-blue-200/60 focus:border-cyan-300 focus:outline-none"
      />
      <div
        role="group"
        aria-label="Filter jenis usaha"
        className="-mx-6 mt-4 flex gap-2 overflow-x-auto px-6 pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {chips.map((c) => (
          <button
            key={c.id}
            type="button"
            aria-pressed={kelompok === c.id}
            onClick={() => setKelompok(c.id)}
            className={`shrink-0 rounded-full border px-4 py-2.5 font-mono text-xs transition-colors ${
              kelompok === c.id
                ? "border-cyan-300 bg-cyan-400 font-bold text-black"
                : "border-blue-400/50 text-blue-100 hover:border-cyan-300"
            }`}
          >
            {c.label}
          </button>
        ))}
      </div>
      <p id="cari-kosong" hidden className="mt-3 text-sm text-neutral-400">
        Belum ada contohnya. Tetap bisa dibuatkan, konsultasikan lewat WhatsApp.
      </p>
    </div>
  );
}
