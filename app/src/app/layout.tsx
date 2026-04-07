import type { Metadata } from "next";
import { Syne, Outfit, Caveat } from "next/font/google";
import "./globals.css";

const syne = Syne({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["400", "600", "700", "800"],
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-body",
  weight: ["300", "400", "500", "600"],
});

const caveat = Caveat({
  subsets: ["latin"],
  variable: "--font-hand",
  weight: ["400", "600", "700"],
});

export const metadata: Metadata = {
  title: "Dafe's Birthday Potluck | April 11th",
  description:
    "A house party nobody asked for, but everyone deserves. Dafe did not plan this.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${syne.variable} ${outfit.variable} ${caveat.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
