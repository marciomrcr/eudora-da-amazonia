import type { Metadata, Viewport } from "next";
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

export const metadata: Metadata = {
  metadataBase: new URL("https://belezaeudorabelem.com.br"),
  title: "Beleza Eudora Belém | Beleza que Inspira - Boticário Belém",
  description:
    "Descubra a linha completa Eudora do Boticário em Belém. Produtos de beleza únicos inspirados na Amazônia: skincare, perfumaria, maquiagem e cuidados capilares. Beleza que inspira!",
  keywords: [
    "Eudora",
    "Boticário",
    "Belém",
    "Amazônia",
    "cosméticos",
    "perfumes",
    "maquiagem",
    "skincare",
    "cuidados capilares",
    "beleza",
    "produtos de beleza",
    "Siàge",
    "perfumaria feminina",
    "perfumaria masculina",
  ],
  authors: [{ name: "Beleza Eudora Belém" }],
  creator: "Beleza Eudora Belém",
  publisher: "Beleza Eudora Belém",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: "https://belezaeudorabelem.com.br",
    title: "Beleza Eudora Belém | Beleza que Inspira",
    description:
      "Descubra a linha completa Eudora do Boticário em Belém. Produtos de beleza únicos inspirados na Amazônia brasileira.",
    siteName: "Beleza Eudora Belém",
    images: [
      {
        url: "/logo.jpg",
        width: 1200,
        height: 630,
        alt: "Beleza Eudora Belém - Beleza que Inspira",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Beleza Eudora Belém | Beleza que Inspira",
    description:
      "Descubra a linha completa Eudora do Boticário em Belém. Produtos de beleza únicos inspirados na Amazônia brasileira.",
    images: ["/logo.jpg"],
    creator: "@eudoraamazonia",
  },
  category: "beauty",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
        suppressHydrationWarning
      >
        {children}
      </body>
    </html>
  );
}
