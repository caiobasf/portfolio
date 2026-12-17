import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { Provedores, preloadScript } from "@/componentes/provedores";
import { TelaDeBoasVindas } from "@/componentes/tela-de-boas-vindas";
import { Cabecalho } from "@/componentes/cabecalho";
import { DocaSocial } from "@/componentes/doca-social";
import { Sobreposicoes } from "@/componentes/sobreposicoes";
import { profile, seo, socials } from "@/content/site";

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
  metadataBase: new URL(seo.siteUrl),
  title: seo.title,
  description: seo.description,
  applicationName: seo.displayName,
  authors: [{ name: profile.fullName, url: seo.siteUrl }],
  creator: profile.fullName,
  keywords: [...seo.alternateNames, profile.role, "portfólio", "desenvolvedor", "Next.js", "Brasil"],
  alternates: { canonical: "/" },
  robots: { index: true, follow: true },
  openGraph: {
    type: "profile",
    locale: "pt_BR",
    url: "/",
    siteName: seo.displayName,
    title: seo.title,
    description: seo.description,
    firstName: "Caio",
    lastName: "Ferreira",
    username: seo.handle,
    images: [{ url: seo.ogImage, width: 1200, height: 630, alt: `${seo.displayName} (${seo.handle}), ${profile.role}` }],
  },
  twitter: {
    card: "summary_large_image",
    title: seo.title,
    description: seo.description,
    images: [seo.ogImage],
  },
};

const pessoaJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": `${seo.siteUrl}/#pessoa`,
  name: seo.displayName,
  alternateName: seo.alternateNames,
  givenName: "Caio",
  familyName: "Ferreira",
  jobTitle: profile.role,
  url: seo.siteUrl,
  image: `${seo.siteUrl}/fotos/caio.webp`,
  email: `mailto:${profile.email}`,
  nationality: { "@type": "Country", name: "Brasil" },
  knowsAbout: ["Desenvolvimento fullstack", "Desenvolvimento de software", "Automação", "Análise de dados"],
  sameAs: socials.filter((s) => s.href.startsWith("http")).map((s) => s.href),
};

export default function LayoutRaiz({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="pt-BR"
      suppressHydrationWarning
      className={`${archivo.variable} ${urbanist.variable} ${geistMono.variable} antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: preloadScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(pessoaJsonLd).replace(/</g, "\\u003c") }}
        />
      </head>
      <body className="min-h-dvh">
        <Provedores>
          <TelaDeBoasVindas />
          <Cabecalho />
          <main className="overflow-clip">{children}</main>
          <Sobreposicoes />
          <DocaSocial />
        </Provedores>
      </body>
    </html>
  );
}
