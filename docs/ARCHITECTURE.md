# ARCHITECTURE — AtomVerse

## 1. Prinsip

1. **Logika kimia terpisah dari UI.** Semua aturan kimia adalah fungsi murni yang bisa dites tanpa browser.
2. **Data terpisah dari kode.** Unsur, soal, dan kurikulum ada di `src/data/`.
3. **Statis dulu.** MVP tanpa backend dan tanpa akun; semua berjalan di browser.
4. **Ringan.** Canvas 2D, sedikit dependensi, cocok untuk ponsel menengah.

## 2. Stack (usulan, boleh diganti)

| Lapisan | Pilihan | Alasan |
|---|---|---|
| Framework | Next.js (App Router) + TypeScript strict | Rute per modul, ekspor statis, ekosistem luas |
| Gaya | Tailwind CSS + token CSS dari `DESIGN.md` | Cepat, konsisten |
| Panggung atom | Canvas 2D | Ringan; three.js ditunda ke v2 (orbital 3D) |
| State | React state + Zustand untuk progres | Sederhana |
| Tes | Vitest (+ Playwright untuk alur utama, opsional) | Logika kimia wajib teruji |
| Penyimpanan | `localStorage` (dibungkus try/catch) | Tanpa backend di MVP |
| Analitik | Plausible atau Umami (ramah privasi) | Mengukur metrik di PRD bagian 9 |
| Umpan balik | Tautan ke Google Form atau endpoint serverless kecil | Paling murah |
| Hosting | Vercel atau Cloudflare Pages | Cek batas paket gratis saat ini |

v2 (kelas guru): tambah backend (mis. Supabase atau Firebase), autentikasi, dan tabel kelas, tugas, serta hasil.

## 3. Struktur folder

```
atomverse/
├── AGENTS.md
├── docs/                    # dokumen ini
├── prototype/atomverse.html # prototipe acuan logika
├── public/
├── src/
│   ├── app/                 # rute: /, /belajar/[modul], /tantangan/[modul]
│   ├── components/
│   │   ├── stage/AtomStage.tsx
│   │   ├── periodic/PeriodicTable.tsx
│   │   ├── config/OrbitalBoxes.tsx
│   │   ├── challenge/{ChallengeCard,Feedback,HintButton}.tsx
│   │   └── ui/{Stepper,ProgressBar}.tsx
│   ├── lib/
│   │   ├── chemistry/
│   │   │   ├── configuration.ts   # aufbau, pengecualian, ion
│   │   │   ├── periodic.ts        # posisi tabel, golongan, periode, blok
│   │   │   ├── quantum.ts         # bilangan kuantum elektron terakhir
│   │   │   ├── validate.ts        # cek Pauli, Hund, Aufbau
│   │   │   └── parse.ts           # normalisasi teks konfigurasi
│   │   ├── progress.ts            # simpan/baca progres
│   │   └── analytics.ts
│   ├── data/
│   │   ├── elements.json
│   │   ├── exceptions.json
│   │   └── questions/{m1,m3,m4,m5}.json
│   └── styles/tokens.css
└── tests/chemistry/*.test.ts
```

## 4. Model data (TypeScript)

```ts
type Element = {
  z: number; symbol: string; nameId: string;      // nameId = nama Indonesia
  massNumber: number;                              // nomor massa isotop umum
  period: number; groupLabel: string;              // mis. "VIIA", "VIIIB"
  block: "s" | "p" | "d" | "f";
  gridRow: number; gridCol: number;                // posisi di tabel
};

type Subshell = { n: number; l: 0|1|2|3; electrons: number };
type Configuration = Subshell[];                   // terurut n lalu l

type Question = {
  id: string; module: "M1"|"M3"|"M4"|"M5";
  type: "C1"|"C2"|"C3"|"C4"|"C5"|"C6";
  element?: number; charge?: number; prompt: string;
  accept?: string[]; hints: string[]; explanation: string;
  difficulty: 1|2|3; reviewed: boolean;
};

type Progress = Record<string, { done: boolean; score: number; attempts: number }>;
```

## 5. Algoritma inti

**Konfigurasi netral:** isi subkulit sesuai urutan Aufbau sampai elektron habis, lalu terapkan pengecualian dari `exceptions.json` (Cr, Cu wajib; lainnya hanya mode lanjutan).

**Kation:** lepas elektron satu per satu dari subkulit dengan n terbesar; bila n sama, dari l terbesar. **Anion:** isi konfigurasi dengan jumlah elektron Z + |muatan| menurut Aufbau.

**Jumlah elektron per kulit:** jumlahkan elektron semua subkulit dengan n yang sama.

**Periode dan golongan:** ikuti aturan `CONTENT_SPEC.md` bagian M5 (A untuk blok s/p, B untuk blok d, kasus He).

**Bilangan kuantum elektron terakhir:** isi subkulit terakhir dengan Hund (semua panah naik dulu dari m terkecil, lalu berpasangan dari m terkecil), ambil elektron terakhir yang ditempatkan.

**Validasi kotak orbital (C2):** periksa (1) tidak ada orbital berisi dua spin sama, (2) tidak ada pasangan sebelum semua orbital setingkat terisi satu, (3) subkulit berenergi rendah terisi penuh sebelum yang berikutnya, (4) total elektron sama dengan target. Kembalikan daftar pelanggaran bertipe `pauli | hund | aufbau | count`.

**Normalisasi teks (C3):** terima `1s2 2s2`, `1s² 2s²`, dan `[Ne] 3s2 3p5`; abaikan spasi/kapital berlebih; ubah notasi gas mulia menjadi notasi penuh sebelum membandingkan.

## 6. Panggung atom (canvas)

- Inti: proton dan neutron disusun dengan pola spiral (sunflower) dan diacak dengan benih tetap supaya jumlah tepat.
- Kulit: lingkaran konsentris, jarak menyesuaikan jumlah kulit.
- Elektron: bergerak melingkar dengan kecepatan berbeda per kulit; berhenti bila jeda atau reduced motion.
- Warna dibaca dari token CSS; ukuran kanvas menyesuaikan `devicePixelRatio`.
- Target 60 fps di perangkat menengah; hentikan animasi saat tab tidak terlihat.

## 7. Data unsur

Pilih **satu sumber** dan catat di `docs/DATA_SOURCES.md`: nama, URL, lisensi, tanggal ambil, dan siapa yang memverifikasi. Contoh kandidat: dataset tabel periodik terbuka yang tersedia di GitHub atau data publik seperti PubChem. **Cek lisensi dan akurasi sebelum dipakai.** Nama unsur dalam bahasa Indonesia perlu dicocokkan dengan sumber baku (Tabel Periodik IUPAC versi Indonesia atau buku teks).

Prototipe `prototype/atomverse.html` memuat daftar nomor massa dan pengecualian konfigurasi yang diketik tangan: **perlakukan sebagai draf yang harus diverifikasi**, bukan sumber data.

## 8. Rute

`/` beranda · `/belajar/m1` jelajah atom · `/belajar/m3` pembangun konfigurasi · `/tantangan/[modul]` soal · `/tentang` · tautan langsung ke satu soal: `/tantangan/m3?q=m3-c3-001`.

## 9. Pengujian

- Unit test untuk semua fungsi di `lib/chemistry/` memakai vektor uji di `CONTENT_SPEC.md` bagian 4.
- Tes properti sederhana: jumlah elektron konfigurasi selalu sama dengan Z − muatan.
- Tes komponen untuk `OrbitalBoxes` dan `ChallengeCard`.
- Uji manual di setidaknya satu ponsel Android murah dan satu iPhone/Safari.

## 10. Keamanan dan privasi

- Tanpa data pribadi di MVP. Progres hanya di perangkat.
- Jangan mengirim jawaban siswa ke server tanpa pemberitahuan dan persetujuan.
- Saat menambah akun (v2), siswa SMA kebanyakan di bawah 18 tahun: rancang minim data dan sesuai peraturan perlindungan data pribadi yang berlaku.
