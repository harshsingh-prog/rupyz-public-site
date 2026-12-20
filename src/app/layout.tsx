import type { Metadata, Viewport } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";

const poppins = Poppins({
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-poppins"
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.rupyz.com";
const defaultTitle =
  "Rupyz | AI-Powered SFA, DMS & WhatsApp Ordering for FMCG Brands in India";
const defaultDescription =
  "Rupyz is an AI-native GrowthOS for FMCG and consumer brands in India. SFA, DMS, WhatsApp ordering, Tally integration, AI retailer calling & outlet discovery. Trusted by 250+ brands.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: defaultTitle,
    template: "%s | Rupyz"
  },
  description: defaultDescription,
  applicationName: "Rupyz",
  keywords: [
    "SFA India",
    "DMS software",
    "FMCG distribution",
    "WhatsApp ordering",
    "AI sales automation",
    "Tally integration",
    "GrowthOS",
    "FMCG brands India"
  ],
  alternates: {
    canonical: "/"
  },
  openGraph: {
    title: defaultTitle,
    description: defaultDescription,
    url: "/",
    siteName: "Rupyz",
    locale: "en_IN",
    type: "website"
  },
  twitter: {
    card: "summary_large_image",
    title: defaultTitle,
    description: defaultDescription
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1
    }
  }
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#322e81",
  colorScheme: "light"
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-IN" className={poppins.variable}>
      <body className="bg-white text-body antialiased">
        <a className="skip-link" href="#main-content">
          Skip to main content
        </a>
        {children}
      </body>
    </html>
  );
}
