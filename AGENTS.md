# AGENTS.md — AtomVerse

Aturan kerja untuk agen AI (Antigravity) di proyek ini. Taruh file ini di **root proyek**. Antigravity membaca `AGENTS.md` di root secara otomatis; `GEMINI.md` (jika ada) diutamakan di atasnya.

## Tentang proyek

AtomVerse adalah situs simulasi kimia interaktif berbahasa Indonesia untuk siswa SMA (Kurikulum Merdeka, Fase E / kelas X). MVP berfokus pada **struktur atom dan sistem periodik**. Terinspirasi dari AutomataVerse: pengguna tidak hanya melihat, tetapi **membuat lalu diuji** (build and check).

## Baca dulu sebelum mengerjakan tugas apa pun

1. `docs/PRD.md` — apa dan mengapa
2. `docs/CONTENT_SPEC.md` — isi kimia dan aturan pemeriksaan jawaban
3. `docs/DESIGN.md` — token desain dan komponen
4. `docs/ARCHITECTURE.md` — stack, struktur folder, algoritma
5. `docs/ROADMAP.md` — urutan tugas dan kriteria selesai

## Stack

Next.js (App Router) + TypeScript (strict) + Tailwind CSS. Canvas 2D untuk panggung atom. Vitest untuk unit test. Tanpa backend di MVP.

## Perintah

```bash
npm install
npm run dev        # server pengembangan
npm run test       # Vitest
npm run lint
npm run build
```

## Aturan kode

- Identifier, nama file, dan komentar kode memakai bahasa Inggris. **Semua teks yang tampil ke pengguna memakai bahasa Indonesia** (sapaan "kamu").
- Logika kimia ditulis sebagai **fungsi murni** di `src/lib/chemistry/` dan **wajib punya unit test**. Jangan menaruh logika kimia di dalam komponen React.
- Data unsur, soal, dan kurikulum disimpan di `src/data/` (JSON/TS), bukan ditulis langsung di komponen.
- Jangan menambah dependensi baru tanpa menyebut alasannya di ringkasan tugas.
- Komponen kecil dan fokus. Hindari file lebih dari sekitar 250 baris.

## Aturan akurasi kimia (penting)

- Jangan mengarang fakta kimia. Ambil dari `src/data/` atau `docs/CONTENT_SPEC.md`.
- Jika ragu, beri komentar `TODO(REVIEW-KIMIA): <pertanyaan>` agar diperiksa orang yang paham kimia, dan jangan menyembunyikan keraguan.
- Penjelasan salah/benar harus menyebut **aturan yang dilanggar** (Aufbau, Hund, Pauli, oktet, dan sebagainya), bukan hanya "salah".

## Aturan UI

- Ikuti `docs/DESIGN.md`. Gunakan token CSS, jangan hardcode warna.
- Mobile-first (lebar 360px). Target sentuh minimal 44px.
- Hormati `prefers-reduced-motion`. Warna tidak boleh menjadi satu-satunya pembeda (proton, neutron, elektron juga berbeda bentuk/simbol).
- Semua kontrol bisa dipakai dengan keyboard dan punya label aksesibel.

## Cara bekerja

- Kerjakan **satu tugas dari `docs/ROADMAP.md` per sesi**. Centang tugas yang selesai.
- Sebelum menyatakan selesai: `npm run lint`, `npm run test`, dan `npm run build` harus lolos, dan kriteria penerimaan tugas terpenuhi.
- Akhiri dengan ringkasan singkat: apa yang diubah, apa yang belum, dan hal yang perlu direview manusia.
- Prototipe awal ada di `prototype/atomverse.html` sebagai referensi logika. Jangan disalin mentah: pindahkan logikanya ke `src/lib/chemistry/` beserta test-nya.

## Git dan commit

- **Jangan commit semuanya sekaligus.** Satu commit = satu perubahan logis yang utuh dan bisa dijelaskan dalam satu kalimat. Satu tugas ROADMAP biasanya menghasilkan beberapa commit kecil (misalnya data, logika, tes, UI).
- **Satu branch per tugas:** `feat/T1-2-configuration`, `fix/...`, `docs/...`. Jangan commit langsung ke `main`. Gabungkan ke `main` hanya setelah saya menyetujui.
- **Format pesan: Conventional Commits** dalam bahasa Inggris:
  `<type>(<scope>): <ringkasan singkat, huruf kecil, tanpa titik>`
  Tipe: `feat`, `fix`, `test`, `refactor`, `docs`, `style`, `chore`, `build`.
  Scope contoh: `chemistry`, `stage`, `periodic`, `config`, `ui`, `data`, `docs`.
  Badan pesan (opsional) menjelaskan alasan dan menyebut ID tugas, misalnya `Refs: T1.2`.
- Contoh: `feat(chemistry): add aufbau configuration for neutral atoms`
- **Setiap commit harus meninggalkan proyek dalam keadaan hijau:** `npm run lint`, `npm run test`, dan `npm run build` lolos. Tes dan implementasinya masuk commit yang sama (atau tes ditulis dulu di working tree saja).
- **Stage file secara spesifik** (`git add <file>`). Jangan `git add .` atau `git add -A` tanpa memeriksa `git status` dan `git diff --staged` lebih dulu.
- **Jangan commit** `.env`, kunci API, `node_modules`, atau berkas hasil build.
- **Jangan** `git push`, `git push --force`, `git reset --hard`, `git rebase`, atau menulis ulang riwayat tanpa izin saya yang eksplisit.
- Perubahan dokumen (`docs/`, `AGENTS.md`) dipisah dari perubahan kode.
- Sebelum mulai tugas: pastikan working tree bersih (`git status`). Setelah selesai: tampilkan `git log --oneline` untuk commit tugas itu dalam ringkasan.