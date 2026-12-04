import type { Metadata, Viewport } from "next";
import { Barlow_Condensed, Source_Sans_3 } from "next/font/google";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { JsonLd } from "@/components/JsonLd";
import { MobileCallBar } from "@/components/MobileCallBar";
import { site } from "@/lib/site";
import "./globals.css";

const barlow = Barlow_Condensed({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-barlow",
});

const source = Source_Sans_3({
  subsets: ["latin"],
  variable: "--font-source",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Timber Valley Clearing | Forestry, Land Management & Excavation",
    template: "%s | Timber Valley Clearing",
  },
  description: site.description,
  keywords: [
    "land clearing Indiana",
    "forestry mulching",
    "field tile repair",
    "Bourbon IN",
    "excavation",
    "brush clearing",
    "Kosciusko County drain",
  ],
  openGraph: {
    title: "Timber Valley Clearing",
    description: site.description,
    url: site.url,
    siteName: site.name,
    locale: "en_US",
    type: "website",
    images: [{ url: "/images/excavator-operator.jpg" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Timber Valley Clearing",
    description: site.description,
    images: ["/images/excavator-operator.jpg"],
  },
  icons: {
    icon: "/images/logo.jpg",
    apple: "/images/logo.jpg",
  },
};

export const viewport: Viewport = {
  themeColor: "#101910",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${barlow.variable} ${source.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-cream pb-20 font-sans text-ink lg:pb-0">
        <JsonLd />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <MobileCallBar />
      </body>
    </html>
  );
}
