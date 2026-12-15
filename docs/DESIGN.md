# DESIGN — AtomVerse

Panduan desain untuk manusia dan agen. Semua nilai warna, jarak, dan tipografi harus lewat **token** di bawah, bukan ditulis langsung.

## 1. Konsep

**"Ruang gelap dan lembar kerja."** Ada dua zona yang kontras:

- **Panggung** (stage): ruang gelap seperti kamar mikroskop. Atom, elektron, dan orbital bersinar di atas latar biru malam. Inilah satu hal yang paling diingat dari AtomVerse.
- **Lembar kerja** (worksheet): area terang seperti kertas grafik tempat soal, kontrol, dan penjelasan berada. Tenang, mudah dibaca, tidak ramai.

Nada: ramah dan jelas untuk siswa SMA, tidak kekanak-kanakan, tidak seperti dasbor korporat. Sapaan "kamu".

## 2. Token warna

```css
:root {
  /* Panggung (sama di mode terang dan gelap) */
  --stage-bg: #0C1424;
  --stage-bg-2: #16213A;
  --stage-line: #2B3A5C;

  /* Partikel */
  --elektron: #3DA5F5;
  --proton: #E8456B;
  --neutron: #9AA3AD;

  /* Lembar kerja, mode terang */
  --kertas: #F4F6F2;
  --panel: #FFFFFF;
  --tinta: #14202B;
  --tinta-pudar: #5A6B78;
  --garis: #D5DCD6;

  /* Status dan aksen */
  --sorot: #F2B441;   /* petunjuk, penanda perhatian */
  --benar: #2E9E6B;
  --salah: #D9534F;
  --aksen: #0B6E6E;   /* tombol utama */
  --aksen-teks: #FFFFFF;

  /* Blok tabel periodik */
  --blok-s: #DFF1E4; --blok-p: #DCE8F8; --blok-d: #F6EBD0; --blok-f: #EADFF2;
}
@media (prefers-color-scheme: dark) {
  :root:not([data-theme="light"]) {
    --kertas: #0F1822; --panel: #17232F; --tinta: #E6EEF2; --tinta-pudar: #93A9B3;
    --garis: #26383F; --aksen: #3CC4C4; --aksen-teks: #0F1822;
    --blok-s: #1B3A2B; --blok-p: #1B2D47; --blok-d: #403517; --blok-f: #34223F;
  }
}
```

Catatan: periksa kontras teks terhadap latar dengan alat pengecek (target WCAG AA, rasio 4.5:1 untuk teks biasa). Ubah nilai di atas bila ada yang gagal.

## 3. Tipografi

- **Plus Jakarta Sans** (400, 500, 700, 800) untuk teks dan judul. Fallback: `system-ui, sans-serif`.
- **JetBrains Mono** (500) untuk konfigurasi elektron, bilangan kuantum, dan rumus. Fallback: `ui-monospace, Consolas, monospace`.
- Skala (px): 12 · 14 · 16 · 18 · 22 · 28 · 36. Teks isi 16, tinggi baris 1.55; judul tinggi baris 1.15.
- Lebar baris maksimum sekitar 65 karakter.
- Rumus kimia memakai `<sub>`/`<sup>` atau karakter Unicode yang benar. Tanda muatan memakai minus sebenarnya (−, U+2212), bukan tanda hubung.
- Tanpa teks huruf kapital semua dengan jarak huruf lebar untuk label kecil. Gunakan huruf biasa.

## 4. Jarak, bentuk, bayangan

- Skala jarak: 4 · 8 · 12 · 16 · 24 · 32 · 48.
- Radius: 6 (input, tombol), 14 (panggung, panel besar), penuh (chip). Jangan semua elemen berradius sama.
- Bayangan nyaris tidak dipakai. Pembeda panel lewat garis 1px (`--garis`) dan kontras latar.
- Panggung memakai radius 14 dan latar `--stage-bg` dengan lingkaran kulit tipis `--stage-line`.

## 5. Tata letak

**Mobile-first (360px).** Panggung di atas (maksimum 60% tinggi layar), lembar kerja di bawah dan bisa digulir. Kontrol utama berada dalam jangkauan jempol.

**Layar lebar (≥ 900px).** Dua kolom: panggung di kiri (sekitar 58%), lembar kerja di kanan.

```
MOBILE
┌───────────────────────┐
│ AtomVerse   [menu]    │
├───────────────────────┤
│  ┌─────────────────┐  │
│  │   PANGGUNG      │  │
│  │   (atom gelap)  │  │
│  └─────────────────┘  │
│ Na  natrium  Z=11     │
│ [− n +]  [− muatan +] │
│ Konfigurasi: 1s² ...  │
│ [ Cek jawaban ]       │
└───────────────────────┘

DESKTOP
┌────────────────┬──────────────┐
│   PANGGUNG     │ Lembar kerja │
│                │ soal/kontrol │
│                │ penjelasan   │
├────────────────┴──────────────┤
│  Tabel periodik (gulir-x)     │
└───────────────────────────────┘
```

## 6. Layar utama

1. **Beranda:** judul, satu kalimat tujuan, kartu modul berurutan (M1, M3, M4, M5) dengan status selesai. Tombol "Lanjut belajar".
2. **Jelajah atom:** panggung + tabel periodik + info unsur (M1).
3. **Pembangun konfigurasi (M3):** kotak orbital per subkulit, panah elektron, penunjuk Aufbau, tombol cek.
4. **Tantangan:** satu soal per layar, bilah progres, petunjuk bertahap, umpan balik.
5. **Ringkasan modul:** skor, soal yang salah, tombol ulang.

## 7. Komponen

| Komponen | Perilaku utama |
|---|---|
| `AtomStage` | Canvas 2D; proton, neutron, dan elektron berbeda **bentuk dan simbol** (+, 0, −) selain warna |
| `PeriodicTable` | Grid 18 kolom dengan gulir horizontal di ponsel; tombol dengan label aksesibel; warna per blok |
| `Stepper` | Tombol − dan + ukuran 44px dengan nilai di tengah |
| `OrbitalBoxes` | Kotak per orbital; ketuk untuk menambah panah naik, ketuk lagi untuk panah turun, tekan lama untuk hapus; menandai pelanggaran |
| `ConfigText` | Konfigurasi dengan huruf mono dan superskrip |
| `ChallengeCard` | Soal, input, tombol "Cek jawaban", area umpan balik |
| `Feedback` | Benar (`--benar`) atau salah (`--salah`) dengan ikon dan teks penjelasan aturan |
| `HintButton` | Membuka petunjuk bertahap, maksimum 3 tingkat |
| `ProgressBar` | Menunjukkan posisi soal dalam modul |

## 8. Gerak

- Gerak utama: elektron mengorbit di panggung (lambat, tidak mengganggu). Ada tombol jeda.
- Umpan balik singkat (kurang dari 250 ms): sorotan lembut saat benar, goyangan kecil saat salah.
- Dengan `prefers-reduced-motion`: elektron diam pada posisi tetap, tanpa goyangan, tetap ada indikator benar/salah.

## 9. Aksesibilitas

- Warna bukan satu-satunya pembeda (bentuk dan simbol juga).
- Semua kontrol bisa dioperasikan dengan keyboard; fokus terlihat jelas (kontur 3px `--aksen`).
- Teks alternatif dan `aria-label` yang menyebut jumlah partikel (contoh: "Model Bohr natrium: 11 proton, 12 neutron, 11 elektron").
- Target sentuh minimal 44×44px.
- Umpan balik tidak hanya lewat warna atau suara.

## 10. Gaya bahasa antarmuka

- Pendek, langsung, bersahabat: "Cek jawaban", "Coba lagi", "Lanjut", "Lihat petunjuk".
- Pesan salah menjelaskan aturan dan arah perbaikan, tidak menyalahkan.
- Hindari emoji berlebihan. Satu atau dua untuk perayaan kecil sudah cukup.

## 11. Hindari

- Gradien ungu-biru generik, kartu seragam berderet tanpa hierarki, dan ikon dekoratif tanpa fungsi.
- Panggung yang terang atau tanpa kontras (merusak konsep).
- Animasi yang terus bergerak di luar panggung.
- Menulis warna langsung di komponen.
