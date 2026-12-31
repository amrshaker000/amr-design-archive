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
  metadataBase: new URL("https://amr-design-archive.vercel.app"),
  title: "AMR SHAKER — Brand & Event Visual Identities Archive",
  description:
    "Curated graphic design, brand systems, and event visual identities by Amr Shaker (عمرو شاكر) — Restart Event, Rafeeqi, Ronaq, Idkhal Sorour, Control Your Future, Camp Sanad, and TEDxHITU.",
  openGraph: {
    title: "AMR SHAKER — Brand & Event Visual Identities Archive",
    description:
      "Curated graphic design, brand systems, color palettes, print deliverables, and event visual identities by Amr Shaker.",
    url: "https://amr-design-archive.vercel.app",
    siteName: "Amr Shaker Design Archive",
    type: "website",
    images: [
      {
        url: "/og-preview.png",
        width: 1200,
        height: 630,
        alt: "Amr Shaker — Brand & Event Visual Identities Archive",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "AMR SHAKER — Brand & Event Visual Identities Archive",
    description:
      "Curated brand systems, event visual identities, print deliverables, and templates by Amr Shaker.",
    images: ["/og-preview.png"],
  },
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
