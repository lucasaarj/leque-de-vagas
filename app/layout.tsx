import type { Metadata } from "next";
import Cabecalho from "@/components/Cabecalho";
import "./globals.css";

// Vira <title> e <meta name="description"> sozinho.
export const metadata: Metadata = {
  title: "Leque de Vagas",
  description: "Vagas de tecnologia para quem está migrando de carreira",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    // lang="pt-BR" importa: o leitor de tela usa para escolher a voz
    <html lang="pt-BR">
      <body>
        <a href="#conteudo" className="sr-only z-50 rounded-lg bg-fundo p-3 font-medium text-principal focus:not-sr-only focus:fixed focus:left-4 focus:top-4">
          Pular para o conteúdo
        </a>
        <Cabecalho />
        <main id="conteudo" className="mx-auto w-full max-w-5xl px-4 py-8">{children}</main>
        <footer className="border-t border-borda px-4 py-5 text-sm text-suave">Leque de Vagas · 2026</footer>
      </body>
    </html>
  );
}
