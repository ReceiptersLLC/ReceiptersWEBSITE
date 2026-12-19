import "@fontsource-variable/hanken-grotesk";
import "@fontsource-variable/fraunces/opsz.css";
import "@fontsource/ibm-plex-mono/400.css";
import "@fontsource/ibm-plex-mono/500.css";
import "./globals.css";
// import { Poppins } from "next/font/google";
import type {Metadata} from "next";

// const poppins = Poppins({
//   variable: "--font-poppins",
//   subsets: ["latin"],
//   weight: ["300", "400", "500", "600", "700"],
// });

export const metadata: Metadata = {
  title: {
    default: "Receipters - Digital Receipts and Important Documents",
    template: "%s | Receipters"
  },
  description: "Issue tax-compliant digital receipts, get contracts and forms signed online, and keep every receipt and important document safe in one searchable vault.",
  keywords: [
    "digital receipts",
    "important documents",
    "e-signatures",
    "document vault",
    "paperless receipts",
    "POS integration",
    "receipt management",
    "eco-friendly business",
    "cloud storage",
    "digital transactions",
    "paperless business",
    "receipt automation",
    "sustainable receipts"
  ],
  authors: [{name: "Receipters LLC"}],
  creator: "Receipters LLC",
  publisher: "Receipters LLC",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://www.receipters.com",
    siteName: "Receipters",
    title: "Receipters - Digital Receipts and Important Documents",
    description: "Issue tax-compliant digital receipts, get contracts and forms signed online, and keep every receipt and important document safe in one searchable vault.",
    images: [
      {
        url: "/img/logo_full_w.svg",
        width: 1200,
        height: 630,
        alt: "Receipters - Digital Receipts and Important Documents",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Receipters - Digital Receipts and Important Documents",
    description: "Issue tax-compliant digital receipts, get contracts and forms signed online, and keep every receipt and important document safe in one searchable vault.",
    images: ["/img/logo_full_w.svg"],
    creator: "@receipters",
  },
  icons: {
    icon: [
      {url: "/img/logo.svg", type: "image/svg+xml"},
      {url: "/img/logo.png", type: "image/png"}
    ],
    shortcut: "/img/logo.png",
    apple: [
      {url: "/img/logo.png", sizes: "180x180", type: "image/png"},
    ],
  },
  manifest: "/manifest.json",
  category: "business",
  classification: "Business Software",
  referrer: "origin-when-cross-origin",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL("https://www.receipters.com"),
  alternates: {
    canonical: "/",
    languages: {
      "en-US": "/en",
      "fr-FR": "/fr",
      "de-DE": "/de",
      "sw-KE": "/sw",
    },
  },
};

export default function RootLayout({
                                     children,
                                   }: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
    {/*<body className={`${poppins.variable} antialiased`}>*/}
    <body className={`antialiased`}>
    {children}
    </body>
    </html>
  );
}
