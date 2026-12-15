# DATA_SOURCES — Sumber Data Unsur

Dokumen ini mencatat asal, lisensi, cara transformasi, dan status verifikasi data unsur kimia untuk AtomVerse.

## 1. Sumber Data Primer (Unsur 1–118 & Konfigurasi Pengecualian)

- **Nama sumber:** PubChem Periodic Table (National Library of Medicine / National Center for Biotechnology Information, NIH)
- **URL pengambilan:** `https://pubchem.ncbi.nlm.nih.gov/rest/pug/periodictable/JSON`
- **Snapshot lokal:** `scripts/sources/pubchem-periodictable.json`
- **Lisensi:** Domain publik (karya pemerintah AS NIH/NLM/NCBI; bebas dipakai untuk tujuan pendidikan dan sumber terbuka dengan mencantumkan atribusi sumber)
- **Tanggal ambil:** 2026-12-15
- **Script transformasi:** `scripts/generate-elements.mjs` → menghasilkan `src/data/elements.json` dan `src/data/exceptions.json`
- **Kolom yang dipakai:** `AtomicNumber`, `Symbol`, `AtomicWeight`, `ElectronConfiguration`
- **Kolom yang dihitung oleh script (aturan posisi periodik):** `gridRow`, `gridCol`, `period`, `block`, `groupLabel` (sistem golongan A/B sesuai `docs/CONTENT_SPEC.md`)

## 2. Referensi Nama Unsur Bahasa Indonesia (`nameId`)

- **Referensi yang dipakai:** Wikipedia Bahasa Indonesia (*Daftar unsur menurut nomor atom*), Ptable Bahasa Indonesia, serta penyesuaian ejaan Badan Pengembangan dan Pembinaan Bahasa Kemdikbud (mis. *Tenesin*, *Oganeson*).
- **Pemetaan lokal:** `scripts/data/indonesian-names.mjs`

## 3. Verifikasi Manusia & Catatan `TODO(REVIEW-KIMIA)`

- **Penanggung jawab verifikasi:** Guru/dosen kimia SMA (belum direview; status: **menunggu review kimia**).
- **Hal yang perlu dicek saat review:**
  1. **Variasi ejaan nama Indonesia (`nameId`):**
     - Z=9 (`Fluorin` vs `Fluor`)
     - Z=15 (`Fosfor` vs `Fosforus`)
     - Z=16 (`Belerang` vs `Sulfur`)
     - Z=17 (`Klorin` vs `Klor`)
     - Z=35 (`Bromin` vs `Brom`)
     - Z=53 (`Iodin` vs `Yodium`)
     - Z=74 (`Wolfram` vs `Tungsten`)
     - Z=78 (`Platina` vs `Platinum`)
     - Z=104 (`Ruterfordium` vs `Rutherfordium`)
     - Z=108 (`Hasium` vs `Hassium`)
  2. **Nomor massa (`massNumber`):** diturunkan dengan membulatkan `AtomicWeight` dari PubChem ke bilangan bulat terdekat (`Math.round`). Untuk sebagian unsur dengan dua isotop melimpah, nilai pembulatan berat atom standar dapat berbeda dari isotop paling melimpah (mis. Cu berat atom `63,55` dibulatkan `64`, sedangkan isotop paling melimpah Cu-63).
  3. **Konvensi blok f dan golongan IIIB:** seluruh deret Lantanida (Z=57–71) dan Aktinida (Z=89–103) ditempatkan pada baris terpisah (`gridRow` 9 dan 10) dengan `block: "f"` dan `groupLabel: "IIIB"` (termasuk La, Lu, Ac, Lr).
  4. **Pengecualian konfigurasi (`src/data/exceptions.json`):** `Cr` (Z=24) dan `Cu` (Z=29) ditandai `mode: "core"`; 17 unsur lain yang berbeda dari urutan Aufbau menurut `ElectronConfiguration` PubChem (Nb, Mo, Ru, Rh, Pd, Ag, La, Ce, Gd, Pt, Au, Ac, Th, Pa, U, Np, Cm) ditandai `mode: "advanced"`.
