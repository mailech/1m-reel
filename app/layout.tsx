import type { Metadata, Viewport } from "next";
import { Archivo } from "next/font/google";
import "./globals.css";

const archivo = Archivo({
  subsets: ["latin"],
  axes: ["wdth"],
  variable: "--font-archivo",
});

export const metadata: Metadata = {
  title: "LetShoot — one-minute reels for brands",
  description:
    "We write, film and edit one-minute vertical reels for brands, delivered in seven days for Instagram, TikTok and YouTube Shorts.",
  openGraph: {
    title: "LetShoot — one-minute reels for brands",
    description: "Scripted, filmed and edited vertical reels, delivered in seven days.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#000000",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={archivo.variable} suppressHydrationWarning>
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
