import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Guardião Administrativo - Sistema de Defesas Militares",
  description:
    "Sistema profissional para geração automática de Defesas Administrativas Militares em PDF.",
  keywords: [
    "defesa administrativa militar",
    "PDF",
    "jurídico militar",
    "guardião administrativo",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className={`${inter.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
