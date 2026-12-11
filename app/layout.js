import { Lora, Nunito } from "next/font/google";
import "./globals.css";

const lora = Lora({ subsets: ["latin"], variable: "--font-lora", display: "swap" });
const nunito = Nunito({ subsets: ["latin"], variable: "--font-nunito", display: "swap" });

export const metadata = {
  title: "Cantinho da Noite — Organizadores de Cabeceira em Crochê",
  description:
    "Crie organizadores de cabeceira de crochê, mesmo sem nunca ter tocado em uma agulha. 5 receitas completas + 4 bônus exclusivos.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR" className={`${lora.variable} ${nunito.variable}`}>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
