import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { SessionProvider } from "@/components/providers";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: {
    default: "CVLab - Créez votre CV professionnel avec l'IA",
    template: "%s | CVLab",
  },
  description:
    "Créez, optimisez et exportez votre CV professionnel en quelques minutes. Analyse ATS, matching avec les offres d'emploi, lettres de motivation générées par IA.",
  keywords: [
    "CV",
    "curriculum vitae",
    "création CV",
    "CV professionnel",
    "générateur CV",
    "CV IA",
    "intelligence artificielle",
    "emploi",
    "recherche emploi",
    "Côte d'Ivoire",
    "Afrique",
    "ATS",
    "lettre de motivation",
  ],
  authors: [{ name: "CVLab" }],
  creator: "CVLab",
  publisher: "CVLab",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000"),
  openGraph: {
    type: "website",
    locale: "fr_FR",
    url: "/",
    title: "CVLab - Créez votre CV professionnel avec l'IA",
    description:
      "Créez, optimisez et exportez votre CV professionnel en quelques minutes. Analyse ATS, matching avec les offres d'emploi.",
    siteName: "CVLab",
  },
  twitter: {
    card: "summary_large_image",
    title: "CVLab - Créez votre CV professionnel avec l'IA",
    description:
      "Créez, optimisez et exportez votre CV professionnel en quelques minutes.",
  },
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
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className={inter.variable}>
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <link rel="manifest" href="/manifest.json" />
        <meta name="theme-color" content="#0A66C2" />
      </head>
      <body className="min-h-screen bg-gray-100 font-sans antialiased">
        <SessionProvider>{children}</SessionProvider>
      </body>
    </html>
  );
}
