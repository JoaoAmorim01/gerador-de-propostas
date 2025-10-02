import type { Metadata } from "next";
import { Poppins, Bebas_Neue } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";
import { Toaster } from "react-hot-toast";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "600"],
  variable: "--font-poppins",
});

const bebasNeue = Bebas_Neue({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-bebas-neue",
});

const squarefont = localFont({
  src: "../../public/fonts/Square.ttf",
  variable: "--font-square",
});

export const metadata: Metadata = {
  title: "Ubuntu Tech - Gerador de Propostas Inteligente",
  description: "Plataforma para criação de propostas comerciais dinâmicas.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body
        className={`${poppins.variable} ${bebasNeue.variable} ${squarefont.variable} font-sans bg-background-creme text-text-dark antialiased`}
      >
        <Toaster
          position="top-right"
          toastOptions={{
            style: {
              background: "#1a1a1a",
              color: "#FFF8E1",
              border: "2px solid #FFD700",
            },
            success: {
              iconTheme: { primary: "#FFD700", secondary: "#1a1a1a" },
            },
          }}
        />
        {children}
      </body>
    </html>
  );
}