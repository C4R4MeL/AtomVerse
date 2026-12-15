# CONTENT_SPEC — Isi Kimia dan Aturan Pemeriksaan

Dokumen ini adalah **sumber kebenaran isi kimia**. Semua aturan di sini harus punya unit test. Seluruhnya **perlu direview orang yang paham kimia** sebelum rilis (tandai review di bagian akhir).

Acuan kurikulum: Kurikulum Merdeka, Fase E (kelas X), elemen struktur atom dan sistem periodik. Cocokkan istilah dengan buku teks yang dipakai target sekolah.

## 1. Modul dan tujuan belajar

### M1 Partikel Penyusun Atom
- Nomor atom (Z) = jumlah proton; nomor massa (A) = proton + neutron.
- Atom netral: elektron = proton. Ion: muatan = proton − elektron.
- Isotop: Z sama, neutron berbeda.
- **Miskonsepsi yang disasar:** jumlah neutron ikut menentukan jenis unsur (salah); muatan ion mengubah jumlah proton (salah).
- **Tantangan:** "Bangun ¹⁶₈O²⁻" (atur proton, neutron, elektron); "Berapa neutron pada ⁵⁶Fe?"

### M3 Konfigurasi Elektron
- **Aufbau:** subkulit diisi dari energi terendah. Urutan: 1s 2s 2p 3s 3p 4s 3d 4p 5s 4d 5p 6s 4f 5d 6p 7s 5f 6d 7p.
- **Pauli:** satu orbital maksimum 2 elektron dengan spin berlawanan.
- **Hund:** elektron mengisi orbital setingkat satu per satu dengan spin sejajar dulu, baru berpasangan.
- Kapasitas subkulit: s = 2, p = 6, d = 10, f = 14.
- Notasi penuh dan notasi gas mulia (mis. [Ne] 3s² 3p⁵).
- Pengecualian: **Cr** ([Ar] 4s¹ 3d⁵) dan **Cu** ([Ar] 4s¹ 3d¹⁰) wajib diajarkan. Pengecualian lain (Mo, Ag, Au, dan sebagainya) disimpan sebagai data tambahan dan hanya aktif di mode "lanjutan".
- **Ion:** kation melepas elektron dari **kulit terluar (n terbesar) dulu**; jika n sama, dari subkulit dengan l terbesar. Contoh Fe³⁺ = [Ar] 3d⁵. Anion menambah elektron mengikuti Aufbau.
- **Miskonsepsi:** orbital sama dengan orbit; 4s terisi dulu sehingga "terlepas dulu" pada ion; elektron mengorbit seperti planet (model Bohr hanya penyederhanaan, tampilkan catatan ini di UI).

### M4 Bilangan Kuantum
- n = nomor kulit; l = 0,1,2,3 untuk s,p,d,f; m = −l … +l; s = +½ atau −½.
- **Konvensi (tampilkan di UI):** panah ke atas = +½, ke bawah = −½. Orbital diisi dari m terkecil ke terbesar. Pengisian mengikuti Hund: semua orbital diisi satu panah ke atas dulu, baru berpasangan dari m terkecil.
- Soal inti: bilangan kuantum **elektron terakhir** suatu unsur.

### M5 Sistem Periodik
- **Periode** = nomor kulit terluar (n terbesar yang terisi).
- **Golongan A (blok s dan p)** = jumlah elektron valensi (elektron pada kulit terluar): blok s → IA–IIA; blok p → IIIA–VIIIA (jumlah elektron s+p kulit terluar: 3 → IIIA, … 8 → VIIIA). Kasus khusus: He (1s²) ditempatkan di golongan VIIIA.
- **Golongan B (blok d):** jumlah elektron ns + (n−1)d: 3→IIIB, 4→IVB, 5→VB, 6→VIB, 7→VIIB, 8–10→VIIIB, 11→IB, 12→IIB.
- **Blok f:** lantanida dan aktinida, ditampilkan terpisah di bawah tabel.
- **Tren sifat periodik (bagian atas ke bawah golongan, kiri ke kanan periode):** jari-jari atom, energi ionisasi, keelektronegatifan, afinitas elektron. Tampilkan sebagai tren umum dengan catatan pengecualian bila perlu. *Review kimia:* pastikan penjelasan tren cocok dengan buku teks target.

## 2. Jenis tantangan

| Kode | Nama | Input | Cara cek |
|---|---|---|---|
| C1 | Bangun atom | proton, neutron, elektron | cocokkan dengan target (simbol, A, muatan) |
| C2 | Isi orbital | kotak orbital dengan panah | periksa Pauli, Hund, Aufbau, jumlah elektron |
| C3 | Tulis konfigurasi | teks/pilihan | normalisasi lalu bandingkan (penuh = gas mulia) |
| C4 | Golongan dan periode | pilihan | hitung dari konfigurasi |
| C5 | Bilangan kuantum | n, l, m, s | hitung dengan konvensi di M4 |
| C6 | Urutkan sifat periodik | drag urutan | bandingkan dengan data atau tren |

## 3. Aturan umpan balik

Setiap jawaban salah harus menyebut aturan dan cara memperbaikinya, bukan hanya "salah". Contoh teks (bahasa kamu):

- Pelanggaran Pauli: "Satu orbital hanya boleh berisi 2 elektron dengan spin berlawanan."
- Pelanggaran Hund: "Isi dulu tiap orbital dengan satu elektron sebelum berpasangan."
- Pelanggaran Aufbau: "Isi subkulit berenergi lebih rendah dulu. 4s diisi sebelum 3d."
- Jumlah elektron tidak cocok: "Unsur ini punya {e} elektron, kamu baru menaruh {k}."
- Petunjuk bertahap: (1) arah umum, (2) aturan terkait, (3) jawaban sebagian. Jawaban penuh hanya setelah dua kali gagal.

## 4. Vektor uji (wajib lulus)

| Kasus | Hasil yang benar |
|---|---|
| ₁₁Na | 1s² 2s² 2p⁶ 3s¹ · kulit 2,8,1 · periode 3 · golongan IA |
| ₁₇Cl | [Ne] 3s² 3p⁵ · kulit 2,8,7 · periode 3 · golongan VIIA |
| ₂₆Fe | [Ar] 4s² 3d⁶ · periode 4 · golongan VIIIB |
| Fe³⁺ | [Ar] 3d⁵ |
| ₂₄Cr | [Ar] 4s¹ 3d⁵ |
| ₂₉Cu | [Ar] 4s¹ 3d¹⁰ |
| O²⁻ | 1s² 2s² 2p⁶ |
| K⁺ | [Ar] (sama dengan konfigurasi Ar) |
| Mg²⁺ | [Ne] |
| ₂He | 1s² · periode 1 · golongan VIIIA (kasus khusus) |
| Elektron terakhir Na | n=3, l=0, m=0, s=+½ |
| Elektron terakhir Cl | n=3, l=1, m=0, s=−½ |
| Elektron terakhir Fe | n=3, l=2, m=−2, s=−½ |

## 5. Skema soal (JSON)

```json
{
  "id": "m3-c3-001",
  "module": "M3",
  "type": "C3",
  "element": 17,
  "charge": 0,
  "prompt": "Tulis konfigurasi elektron atom klorin.",
  "accept": ["1s2 2s2 2p6 3s2 3p5", "[Ne] 3s2 3p5"],
  "hints": ["Hitung dulu jumlah elektronnya.", "Isi dengan urutan Aufbau.", "Klorin punya 17 elektron."],
  "explanation": "Cl punya 17 elektron. Isi 1s, 2s, 2p, 3s, lalu 3p hingga 5 elektron.",
  "difficulty": 1,
  "reviewed": false
}
```

## 6. Glosarium (istilah Indonesia)

kulit (shell) · subkulit (subshell) · orbital · konfigurasi elektron · elektron valensi · isotop · ion (kation, anion) · golongan · periode · blok · jari-jari atom · energi ionisasi · keelektronegatifan · afinitas elektron · gas mulia · spin

## 7. Proses review

1. Setiap soal baru ditandai `reviewed: false`.
2. Reviewer kimia mengecek soal, jawaban, dan penjelasan, lalu menandai `reviewed: true`.
3. Soal yang belum direview **tidak ditampilkan** di build produksi.
4. Catat nama reviewer dan tanggal di `docs/REVIEW_LOG.md` (buat saat review pertama).
