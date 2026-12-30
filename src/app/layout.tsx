import type { Metadata } from "next";
import { Bricolage_Grotesque, IBM_Plex_Sans_Arabic, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { ArchiveStoreProvider } from "@/components/ArchiveStoreProvider";

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-bricolage",
  display: "swap",
});

const ibmArabic = IBM_Plex_Sans_Arabic({
  subsets: ["arabic", "latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-ibm-arabic",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata: Metadata = {
  title: "AMR SHAKER — Design Archive | معرض الهويات البصرية والتصميم",
  description:
    "Curated graphic design and visual identity archive by Amr Shaker — brand guidelines, color systems, typography, print deliverables, and reusable Canva templates.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${bricolage.variable} ${ibmArabic.variable} ${jetbrains.variable}`}
    >
      <body className="min-h-screen bg-canvas text-ink selection:bg-cobalt selection:text-white">
        <ArchiveStoreProvider>{children}</ArchiveStoreProvider>
      </body>
    </html>
  );
}
