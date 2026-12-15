import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AtomVerse — Simulasi Kimia Interaktif",
  description:
    "Belajar struktur atom, konfigurasi elektron, bilangan kuantum, dan sistem periodik secara interaktif.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body>{children}</body>
    </html>
  );
}
