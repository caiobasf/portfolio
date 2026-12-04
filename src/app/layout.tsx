import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { Providers, preloadScript } from "@/components/providers";
import { WelcomeScreen } from "@/components/welcome-screen";
import { Header } from "@/components/header";
import { Dock } from "@/components/dock";
import { Overlays } from "@/components/overlays";
import { profile } from "@/content/site";

const archivo = localFont({
  src: "../../public/fonts/Archivo-Variable.woff2",
  weight: "100 900",
  variable: "--font-display-face",
  display: "swap",
  declarations: [{ prop: "font-stretch", value: "62% 125%" }],
});
const urbanist = localFont({
  src: "../../public/fonts/Urbanist-Variable.woff2",
  weight: "100 900",
  variable: "--font-sans-face",
  display: "swap",
});
const geistMono = localFont({
  src: "../../public/fonts/GeistMono-Variable.woff2",
  weight: "100 900",
  variable: "--font-mono-face",
  display: "swap",
});

export const metadata: Metadata = {
  title: `${profile.nickname} — Portfólio`,
  description: `Portfólio de ${profile.name}`,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="pt-BR"
      suppressHydrationWarning
      className={`${archivo.variable} ${urbanist.variable} ${geistMono.variable} antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: preloadScript }} />
      </head>
      <body className="min-h-dvh">
        <Providers>
          <WelcomeScreen />
          <Header />
          <main className="overflow-clip">{children}</main>
          <Overlays />
          <Dock />
        </Providers>
      </body>
    </html>
  );
}
