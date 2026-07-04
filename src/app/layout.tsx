import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import CookieConsent from "@/components/CookieConsent";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Prism | Sovereign Enterprise AI Infrastructure",
  description: "Train your business knowledge into a private AI that runs on your own infrastructure with complete ownership, enterprise-grade security, and predictable costs.",
  metadataBase: new URL("https://prism.ai"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Prism | Sovereign Enterprise AI Infrastructure",
    description: "Train your business knowledge into a private AI that runs on your own infrastructure with complete ownership, enterprise-grade security, and predictable costs.",
    url: "https://prism.ai",
    siteName: "Prism AI",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Prism | Sovereign Enterprise AI Infrastructure",
    description: "Train your business knowledge into a private AI that runs on your own infrastructure with complete ownership, enterprise-grade security, and predictable costs.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
  }>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        {children}
        <CookieConsent />
      </body>
    </html>
  );
}

