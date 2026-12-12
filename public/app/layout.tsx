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
    "Avec Garipeto, choisissez votre lavage auto, votre lieu et votre créneau depuis une seule application.",
  keywords: [
    "lavage auto à domicile",
    "application lavage voiture",
    "lavage automobile mobile",
    "nettoyage voiture",
    "Garipeto",
  ],
  icons: { icon: "/garipeto-mark.png" },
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
