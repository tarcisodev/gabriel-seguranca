import type { Metadata } from "next";
import { Montserrat } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const metalLord = localFont({
  src: "./fonts/MetalLord.otf",
  variable: "--font-metal-lord",
  display: "swap",
  weight: "400",
});

export const metadata: Metadata = {
  title: "Gabriel Luis | Segurança Privada Especializada",
  description:
    "Proteção e ordem na linha de frente. Contenção ostensiva, segurança de eventos, festas, vigia patrimonial e controle de acesso.",
  openGraph: {
    title: "Gabriel Luis | Segurança Privada Especializada",
    description:
      "Contenção ostensiva, segurança de eventos e garantia da integridade do local e das pessoas.",
    locale: "pt_BR",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      className={`${montserrat.variable} ${metalLord.variable} dark h-full antialiased`}
    >
      <body className="min-h-full overflow-x-hidden bg-background font-sans text-foreground">
        {children}
      </body>
    </html>
  );
}
