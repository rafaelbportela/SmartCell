import type { Metadata } from "next";
import { headers } from "next/headers";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export async function generateMetadata(): Promise<Metadata> {
  const headerList = await headers();
  const host = headerList.get("x-forwarded-host") ?? headerList.get("host");
  const protocol =
    headerList.get("x-forwarded-proto") ??
    (host?.startsWith("localhost") ? "http" : "https");
  const baseUrl = host ? `${protocol}://${host}` : "http://localhost:3000";
  const title = "SmartCell | Assistencia tecnica e loja de celulares";
  const description =
    "Reparo de celulares, acessorios, aparelhos e atendimento rapido pelo WhatsApp em Assis e Paraguacu Paulista.";

  return {
    title,
    description,
    metadataBase: new URL(baseUrl),
    icons: {
      icon: "/og.png",
      shortcut: "/og.png",
      apple: "/og.png",
    },
    openGraph: {
      title,
      description,
      type: "website",
      locale: "pt_BR",
      url: baseUrl,
      images: [
        {
          url: `${baseUrl}/og.png`,
          width: 1680,
          height: 960,
          alt: "SmartCell, assistencia tecnica e loja de celulares",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [`${baseUrl}/og.png`],
    },
  };
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
