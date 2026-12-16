import type { Metadata } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import BackToTop from "@/components/BackToTop";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import "./globals.css";
import "./garipeto.css";

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

export const metadata: Metadata = {
  title: {
    default: "Garipeto | Le lavage auto, sans détour",
    template: "%s | Garipeto",
  },
  description:
    "GariPeto vous permet de réserver facilement un lavage automobile à domicile à Kinshasa. Choisissez votre service et profitez d’un lavage professionnel.",
  keywords: [
    "lavage auto à domicile",
    "application lavage voiture",
    "lavage automobile mobile",
    "nettoyage voiture",
    "Garipeto",
  ],
  applicationName: 'GariPeto',

  alternates: {
    canonical: '/',
  },

  icons: { icon: "/garipeto-mark.png" },

  openGraph: {
    type: 'website',
    locale: 'fr_CD',
    url: 'https://www.garipeto.com',
    siteName: 'GariPeto',
    title: 'GariPeto | Lavage automobile sans detour',
    description:'Réservez votre lavage automobile où que vous soyez et un laveur vous y retrouve sous peu.',
    images: [
      {
        url: '/garipeto-mark.png',
        width: 1200,
        height: 630,
        alt: 'GariPeto - Lavage automobile',
      },
    ],
  },

  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="fr"
      className={`${plusJakarta.variable} ${cormorant.variable} h-full antialiased scroll-smooth`}
    >
      <body className="flex min-h-full flex-col bg-background font-sans text-foreground">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <BackToTop />
      </body>
    </html>
  );
}
