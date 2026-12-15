# PRD — AtomVerse

Versi 0.1 · Status: draf awal, belum divalidasi dengan pengguna

## 1. Ringkasan

AtomVerse adalah situs simulasi kimia interaktif berbahasa Indonesia untuk siswa SMA. Berbeda dari simulator yang hanya menampilkan, AtomVerse mengajak siswa **membuat lalu diuji**: menyusun atom, mengisi orbital, menentukan letak unsur, dan langsung mendapat umpan balik yang menjelaskan aturan yang dilanggar. Terinspirasi dari AutomataVerse (simulator automata).

## 2. Masalah

- Struktur atom, konfigurasi elektron, dan sistem periodik bersifat abstrak dan sering dihafal tanpa dipahami.
- Simulator yang sudah ada (misalnya PhET) sangat baik untuk eksplorasi, tetapi tidak dirancang mengikuti urutan Kurikulum Merdeka, tidak seluruhnya berbahasa Indonesia, dan tidak berfokus pada latihan dengan umpan balik per aturan.
- Guru belum punya cara mudah membagikan tantangan dan melihat progres siswa (fitur kelas ditunda ke v2).

> Catatan: poin di atas berasal dari riset awal dan sebagian adalah dugaan. Lihat bagian Asumsi.

## 3. Tujuan dan non-tujuan

**Tujuan MVP**
1. Siswa kelas X bisa memahami dan berlatih: partikel penyusun atom, konfigurasi elektron, bilangan kuantum, dan sistem periodik.
2. Setiap jawaban mendapat umpan balik yang menyebut aturan kimia terkait.
3. Berjalan lancar di ponsel Android kelas menengah dan koneksi lambat.
4. Isi kimia akurat dan sesuai Fase E.

**Non-tujuan MVP**
- Bukan pengganti PhET dan tidak menyaingi cakupannya.
- Tidak ada akun, kelas guru, atau basis data (v2).
- Tidak mencakup seluruh materi kimia, hanya satu bab.
- Tidak ada simulasi reaksi, termodinamika, atau mekanika kuantum lanjut.

## 4. Pengguna

**Rani, siswa kelas X (utama).** Belajar lewat ponsel, sering mengerjakan PR kimia di rumah. Bingung dengan konfigurasi elektron dan menentukan golongan/periode. Butuh latihan yang tidak membosankan dan penjelasan yang singkat.

**Pak Dedi, guru kimia SMA (sekunder).** Ingin media yang bisa ditampilkan di kelas dan dikirim tautannya ke siswa. Butuh isi yang akurat dan sesuai kurikulum.

## 5. Ruang lingkup MVP (bab Struktur Atom dan Sistem Periodik)

| Modul | Isi | MVP |
|---|---|---|
| M1 Partikel Atom | Z, A, neutron, isotop, ion; bangun atom | Ya |
| M2 Perkembangan Model Atom | Dalton → Thomson → Rutherford → Bohr → kuantum | Tidak (v1.1) |
| M3 Konfigurasi Elektron | Aufbau, Hund, Pauli; pembangun orbital; notasi gas mulia; ion | Ya |
| M4 Bilangan Kuantum | n, l, m, s untuk elektron terakhir | Ya |
| M5 Sistem Periodik | golongan, periode, blok; tren sifat periodik | Ya |
| M6 Ikatan Kimia | oktet, ion vs kovalen, Lewis | Tidak (v1.1) |

Detail isi ada di `CONTENT_SPEC.md`.

## 6. Cerita pengguna dan kriteria penerimaan

- **U1.** Sebagai siswa, saya memilih unsur dari tabel periodik dan melihat atomnya beranimasi beserta jumlah proton, neutron, elektron. *Penerimaan:* semua 118 unsur bisa dipilih; angka sama dengan data; animasi tidak lag di perangkat menengah.
- **U2.** Sebagai siswa, saya mengubah neutron dan muatan untuk membentuk isotop dan ion. *Penerimaan:* batas muatan dan neutron dijaga; label berubah (misalnya Na⁺).
- **U3.** Sebagai siswa, saya mengisi elektron ke kotak orbital dan diberi tahu jika melanggar Aufbau, Hund, atau Pauli. *Penerimaan:* setiap pelanggaran menampilkan penjelasan spesifik.
- **U4.** Sebagai siswa, saya menulis konfigurasi elektron dan dicek otomatis, baik notasi penuh maupun gas mulia. *Penerimaan:* kedua notasi dianggap benar bila setara.
- **U5.** Sebagai siswa, saya menentukan golongan, periode, dan bilangan kuantum elektron terakhir dari sebuah unsur. *Penerimaan:* sesuai aturan di `CONTENT_SPEC.md`.
- **U6.** Sebagai siswa, saya melihat progres saya (modul selesai, skor) setelah menutup dan membuka lagi. *Penerimaan:* tersimpan di perangkat.
- **U7.** Sebagai guru, saya bisa membagikan tautan langsung ke satu modul atau tantangan. *Penerimaan:* setiap modul punya URL tetap.
- **U8.** Sebagai pengguna, saya bisa mengirim umpan balik singkat dari dalam situs. *Penerimaan:* tombol umpan balik di setiap modul.

## 7. Kebutuhan fungsional ringkas

F1 Panggung atom (canvas) · F2 Tabel periodik interaktif · F3 Pembangun atom · F4 Pembangun konfigurasi (kotak orbital) · F5 Pemeriksa jawaban dengan penjelasan aturan · F6 Mode tantangan (urutan soal per modul) · F7 Progres lokal · F8 Umpan balik · F9 Petunjuk bertahap (hint)

## 8. Kebutuhan non-fungsional

- **Kinerja:** halaman awal di bawah 200 KB JS terkompresi sebagai target; animasi 60 fps pada ponsel menengah (target, perlu diukur).
- **Aksesibilitas:** WCAG 2.2 AA sebagai target; bisa dipakai dengan keyboard; mendukung reduced motion.
- **Ketersediaan:** statis dan bisa di-cache; PWA offline di v1.1.
- **Privasi:** tanpa akun dan tanpa data pribadi di MVP; analitik ramah privasi.
- **Bahasa:** seluruh antarmuka bahasa Indonesia.

## 9. Metrik keberhasilan dan titik keputusan

Karena survei awal dilewati, ukuran ini menjadi pengganti validasi. Angka di bawah adalah usulan awal, bukan standar baku.

- Dalam 3 minggu setelah rilis ke kelompok kecil: minimal 30 siswa mencoba dan minimal 3 guru membuka tautan.
- Minimal 40% pengguna yang memulai tantangan menyelesaikan satu modul.
- Minimal 10 komentar umpan balik yang bisa ditindaklanjuti.
- **Lanjut** bila ketiganya mendekati target dan umpan balik menunjukkan nilai nyata. **Ubah arah atau berhenti** bila hampir tidak ada yang kembali memakai.

## 10. Asumsi dan risiko

| Asumsi / risiko | Dampak | Mitigasi |
|---|---|---|
| Siswa dan guru benar-benar mau memakai situs baru | Tidak ada pengguna | Titik keputusan pada bagian 9; bagikan lewat guru dan grup kelas |
| Isi kimia keliru | Merusak kepercayaan | Review oleh guru/dosen kimia sebelum rilis; tes unit untuk semua aturan |
| Tumpang tindih dengan PhET Build an Atom | Dianggap tidak perlu | Fokus pada tantangan, umpan balik per aturan, dan urutan Fase E |
| Data unsur tidak akurat atau berlisensi tidak jelas | Salah informasi/masalah hukum | Pilih satu sumber, cek lisensinya, catat sumbernya |
| Kinerja buruk di ponsel murah | Siswa berhenti | Canvas 2D sederhana, uji di perangkat nyata |

## 11. Di luar MVP (v1.1 dan v2)

v1.1: M2 dan M6, PWA offline, mode gelap penuh. v2: kelas guru dengan kode kelas, tugas dan progres siswa (perlu backend), orbital 3D (three.js), modul lain (stoikiometri, larutan).

## 12. Pertanyaan terbuka

1. Siapa yang akan mereview isi kimia (guru, dosen, atau teman jurusan kimia)?
2. Sumber data unsur mana yang dipakai dan apa lisensinya?
3. Nama final dan domain situs.
4. Apakah sistem golongan A/B (gaya buku SMA Indonesia) dipakai penuh? Rekomendasi: ya, karena itu yang diajarkan di sekolah.
