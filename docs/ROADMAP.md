# ROADMAP — AtomVerse

Satu tugas per sesi agen. Centang `[x]` setelah semua kriteria penerimaan terpenuhi dan `lint`, `test`, `build` lolos. Estimasi waktu adalah perkiraan kasar untuk pengerjaan paruh waktu, bukan janji.

## Tahap 0 — Fondasi (sekitar 1–2 hari)

- [x] **T0.1 Inisialisasi proyek.** Next.js + TypeScript strict + Tailwind + Vitest + ESLint. Salin `docs/` dan `AGENTS.md`, taruh prototipe di `prototype/`.
  *Penerimaan:* `npm run dev`, `test`, `lint`, `build` berjalan; ada satu tes contoh.
- [ ] **T0.2 Token desain.** Buat `src/styles/tokens.css` dari `DESIGN.md`, muat font, sediakan mode terang dan gelap.
  *Penerimaan:* halaman contoh memakai token; tidak ada warna hardcode.

## Tahap 1 — Mesin kimia (sekitar 3–5 hari)

- [ ] **T1.1 Data unsur.** `elements.json` 118 unsur (sumber dan lisensi dicatat di `DATA_SOURCES.md`), `exceptions.json` (Cr, Cu wajib).
  *Penerimaan:* skema tervalidasi; Z 1–118 lengkap; nama Indonesia ada.
- [ ] **T1.2 Konfigurasi.** `configuration.ts`: netral, kation, anion, jumlah elektron per kulit.
  *Penerimaan:* semua vektor uji di `CONTENT_SPEC.md` bagian 4 yang terkait konfigurasi lulus.
- [ ] **T1.3 Sistem periodik.** `periodic.ts`: posisi grid, periode, golongan A/B, blok, kasus He.
  *Penerimaan:* Na, Cl, Fe, He lulus; semua 118 unsur punya posisi unik.
- [ ] **T1.4 Bilangan kuantum.** `quantum.ts`.
  *Penerimaan:* vektor uji Na, Cl, Fe lulus.
- [ ] **T1.5 Validasi dan parsing.** `validate.ts` dan `parse.ts`.
  *Penerimaan:* pelanggaran Pauli, Hund, Aufbau, dan jumlah terdeteksi benar; `[Ne] 3s2 3p5` setara notasi penuh.

## Tahap 2 — Jelajah atom, M1 (sekitar 4–6 hari)

- [ ] **T2.1 AtomStage.** Canvas inti, kulit, elektron, jeda, reduced motion.
  *Penerimaan:* jumlah partikel tepat; 60 fps di perangkat uji; label aksesibel.
- [ ] **T2.2 PeriodicTable.** Grid 18 kolom, gulir horizontal, pilih unsur, warna blok.
  *Penerimaan:* bisa dipakai keyboard; unsur terpilih ditandai.
- [ ] **T2.3 Halaman Jelajah (M1).** Stepper neutron dan muatan, info Z/A/elektron, konfigurasi.
  *Penerimaan:* U1 dan U2 di PRD terpenuhi.

## Tahap 3 — Konfigurasi dan tantangan, M3 dan M4 (sekitar 5–8 hari)

- [ ] **T3.1 OrbitalBoxes (C2).** Kotak orbital, ketuk untuk panah, penanda pelanggaran.
  *Penerimaan:* U3 terpenuhi; pesan aturan sesuai `CONTENT_SPEC.md`.
- [ ] **T3.2 ChallengeCard dan Feedback.** Alur soal, petunjuk bertahap, umpan balik.
  *Penerimaan:* petunjuk maksimum 3 tingkat; jawaban penuh setelah 2 kali gagal.
- [ ] **T3.3 Soal M3 (C3) dan M4 (C5).** Minimal 8 soal per modul di JSON.
  *Penerimaan:* semua soal lolos skema; `reviewed:false` tidak tampil di produksi.

## Tahap 4 — Sistem periodik dan progres, M5 (sekitar 3–5 hari)

- [ ] **T4.1 Soal M5 (C4, C6).** Golongan, periode, urutan sifat.
  *Penerimaan:* minimal 8 soal; tren sesuai buku acuan (review kimia).
- [ ] **T4.2 Progres lokal.** Simpan skor dan modul selesai.
  *Penerimaan:* U6 terpenuhi; aman bila `localStorage` tidak tersedia.
- [ ] **T4.3 Beranda.** Kartu modul berurutan dengan status.
  *Penerimaan:* tautan langsung ke tiap modul dan soal (U7).

## Tahap 5 — Poles dan rilis (sekitar 4–6 hari)

- [ ] **T5.1 Umpan balik dan analitik.** Tombol umpan balik di tiap modul; analitik ramah privasi.
  *Penerimaan:* U8 terpenuhi; metrik PRD bagian 9 bisa dibaca.
- [ ] **T5.2 Aksesibilitas dan kinerja.** Audit keyboard, kontras, reduced motion; ukur di ponsel nyata.
  *Penerimaan:* tidak ada pelanggaran serius; angka kinerja dicatat.
- [ ] **T5.3 Review kimia.** Reviewer mengecek seluruh soal dan penjelasan.
  *Penerimaan:* semua soal produksi `reviewed:true`; `REVIEW_LOG.md` terisi.
- [ ] **T5.4 Rilis awal.** Deploy, domain, halaman Tentang.
  *Penerimaan:* situs publik; tautan dibagikan ke kelompok kecil (guru dan siswa).

## Tahap 6 — Evaluasi (sekitar 3 minggu setelah rilis)

- [ ] **T6.1 Keputusan lanjut atau berhenti** memakai kriteria di `PRD.md` bagian 9.

## Backlog (v1.1 dan v2)

M2 Perkembangan Model Atom · M6 Ikatan Kimia · PWA offline · kelas guru dan tugas (backend) · orbital 3D (three.js) · modul stoikiometri.

## Prompt awal untuk Antigravity (salin ke panel agen)

> Baca `AGENTS.md` dan semua file di `docs/`. Kerjakan tugas **T0.1** dari `docs/ROADMAP.md` saja. Setelah selesai, jalankan lint, test, dan build, lalu ringkas apa yang diubah dan apa yang perlu saya cek.
