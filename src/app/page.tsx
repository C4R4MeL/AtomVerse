import { ThemeToggle } from "@/components/ui/ThemeToggle";

const BLOCK_TOKENS = [
  { label: "Blok s", className: "bg-blok-s" },
  { label: "Blok p", className: "bg-blok-p" },
  { label: "Blok d", className: "bg-blok-d" },
  { label: "Blok f", className: "bg-blok-f" },
] as const;

export default function HomePage() {
  return (
    <div className="min-h-screen bg-kertas text-tinta">
      <header className="border-b border-garis bg-panel">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-4 py-3">
          <div>
            <h1 className="text-lg font-extrabold tracking-tight text-tinta">
              AtomVerse
            </h1>
            <p className="text-xs text-tinta-pudar">
              Simulasi struktur atom dan sistem periodik
            </p>
          </div>
          <ThemeToggle />
        </div>
      </header>

      <main className="mx-auto grid max-w-5xl gap-6 px-4 py-6 md:grid-cols-[1.35fr_1fr]">
        <section
          aria-label="Contoh panggung atom"
          className="flex flex-col justify-between gap-6 rounded-panel border border-stage-line bg-stage-bg p-6"
        >
          <div className="flex items-center justify-between gap-3">
            <h2 className="text-xl font-bold text-elektron">Panggung gelap</h2>
            <span className="rounded-chip border border-stage-line bg-stage-bg-2 px-3 py-1 font-mono text-xs text-elektron">
              ₁₁Na · 2, 8, 1
            </span>
          </div>

          <div
            role="img"
            aria-label="Pratinjau partikel atom: proton bermuatan positif, neutron netral, dan elektron bermuatan negatif"
            className="flex min-h-48 items-center justify-center rounded-panel border border-stage-line bg-stage-bg-2 p-6"
          >
            <div className="flex flex-wrap items-center justify-center gap-6">
              <div className="flex items-center gap-2">
                <span
                  aria-hidden="true"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-chip bg-proton font-mono text-sm font-medium text-stage-bg"
                >
                  +
                </span>
                <span className="text-sm text-proton">Proton</span>
              </div>

              <div className="flex items-center gap-2">
                <span
                  aria-hidden="true"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-control bg-neutron font-mono text-sm font-medium text-stage-bg"
                >
                  0
                </span>
                <span className="text-sm text-neutron">Neutron</span>
              </div>

              <div className="flex items-center gap-2">
                <span
                  aria-hidden="true"
                  className="inline-flex h-6 w-6 rotate-45 items-center justify-center border border-elektron bg-elektron font-mono text-xs font-medium text-stage-bg"
                >
                  <span className="-rotate-45">−</span>
                </span>
                <span className="text-sm text-elektron">Elektron</span>
              </div>
            </div>
          </div>

          <p className="text-sm text-neutron">
            Partikel dibedakan oleh warna, bentuk, dan simbol agar tetap jelas
            bagi semua siswa.
          </p>
        </section>

        <section
          aria-label="Contoh lembar kerja"
          className="flex flex-col gap-4 rounded-panel border border-garis bg-panel p-6"
        >
          <h2 className="text-lg font-bold text-tinta">Lembar kerja</h2>
          <p className="text-sm text-tinta-pudar">
            Contoh tampilan teks, konfigurasi elektron, status umpan balik,
            dan warna blok periodik memakai token desain.
          </p>

          <div className="rounded-control border border-garis bg-kertas p-3">
            <p className="text-xs text-tinta-pudar">Konfigurasi natrium</p>
            <p className="mt-1 font-mono text-base font-medium text-tinta">
              1s² 2s² 2p⁶ 3s¹
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {BLOCK_TOKENS.map((block) => (
              <span
                key={block.label}
                className={`rounded-chip border border-garis px-3 py-1 text-xs font-medium text-tinta ${block.className}`}
              >
                {block.label}
              </span>
            ))}
          </div>

          <div className="space-y-2 text-sm">
            <div className="rounded-control border-l-4 border-benar bg-kertas px-3 py-2 text-tinta">
              Benar: elektron mengisi 3s¹ sesuai aturan Aufbau.
            </div>
            <div className="rounded-control border-l-4 border-sorot bg-kertas px-3 py-2 text-tinta">
              Petunjuk: periksa urutan energi 4s sebelum 3d.
            </div>
            <div className="rounded-control border-l-4 border-salah bg-kertas px-3 py-2 text-tinta">
              Perlu diperbaiki: satu orbital maksimal berisi 2 elektron (Pauli).
            </div>
          </div>

          <button
            type="button"
            className="mt-auto min-h-[44px] rounded-control bg-aksen px-4 py-2 text-sm font-medium text-aksen-teks"
          >
            Cek jawaban
          </button>
        </section>
      </main>
    </div>
  );
}
