import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Inter, Lora } from "next/font/google";
import { Suspense } from "react";
import { SITE } from "@/lib/site.config";
import { Tracking } from "@/components/Tracking";
import "./globals.css";

// Headlines: Bricolage Grotesque 800 only. Body: Inter 400/600.
const bricolage = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin"],
  weight: ["800"],
  display: "swap",
});

// Landing page headlines: Lora 500, with italic for the one accent phrase.
const lora = Lora({
  variable: "--font-lora",
  subsets: ["latin"],
  weight: ["500"],
  style: ["normal", "italic"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: `${SITE.name}: direct brand deals for content creators`,
    template: `%s · ${SITE.name}`,
  },
  description: SITE.description,
  openGraph: {
    type: "website",
    siteName: SITE.name,
    title: `${SITE.name}: direct brand deals for content creators`,
    description: SITE.description,
    locale: "en_PK",
  },
  twitter: { card: "summary_large_image" },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#0a0a0a",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${bricolage.variable} ${inter.variable} ${lora.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-ink text-bone">
        {children}
        <Suspense fallback={null}>
          <Tracking />
        </Suspense>
      </body>
    </html>
  );
}
