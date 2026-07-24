import type { Metadata } from "next";
import { Oswald, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";

const display = Oswald({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-display",
  display: "swap",
});

const body = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Hunter Wiki — The Complete Hunter x Hunter Encyclopedia",
    template: "%s | Hunter Wiki",
  },
  description:
    "An in-depth, fan-made encyclopedia of Hunter x Hunter — characters, Nen abilities, story arcs, organizations, and the world of Gon Freecss.",
  keywords: [
    "Hunter x Hunter",
    "Gon Freecss",
    "Killua Zoldyck",
    "Nen",
    "Phantom Troupe",
    "Hunter Association",
  ],
  openGraph: {
    title: "Hunter Wiki — The Complete Hunter x Hunter Encyclopedia",
    description:
      "Characters, Nen abilities, story arcs, and organizations from Hunter x Hunter.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable} ${mono.variable}`}>
      <body className="bg-noise min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
