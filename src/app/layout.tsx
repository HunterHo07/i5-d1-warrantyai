import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import Navigation from "@/components/ui/Navigation";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "WarrantyAI - Never Miss a Warranty Again",
  description: "Smart AI-powered warranty management platform. Track, manage, and maximize your warranties across electronics, home, vehicles, and more. Own smart. Live smart.",
  keywords: "warranty management, AI, receipt tracking, product warranty, smart reminders, 3D inventory, AR visualization",
  authors: [{ name: "WarrantyAI Team" }],
  creator: "WarrantyAI",
  publisher: "WarrantyAI",
  robots: "index, follow",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://warrantyai.com",
    title: "WarrantyAI - Smart Warranty Management Platform",
    description: "Never miss a warranty again. AI-powered platform for tracking and managing all your warranties, service schedules, and product ownership.",
    siteName: "WarrantyAI",
  },
  twitter: {
    card: "summary_large_image",
    title: "WarrantyAI - Never Miss a Warranty Again",
    description: "Smart AI-powered warranty management platform. Own smart. Live smart.",
    creator: "@warrantyai",
  },
  icons: {
    icon: "https://raw.githubusercontent.com/HunterHo07/Portfolio_1/refs/heads/main/images/logo.webp",
    shortcut: "https://raw.githubusercontent.com/HunterHo07/Portfolio_1/refs/heads/main/images/logo.webp",
    apple: "https://raw.githubusercontent.com/HunterHo07/Portfolio_1/refs/heads/main/images/logo.webp",
  },
  manifest: "/manifest.json",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body
        className={`${inter.variable} ${jetbrainsMono.variable} font-sans antialiased bg-neural-900 text-white overflow-x-hidden`}
      >
        <div className="min-h-screen bg-gradient-to-br from-neural-900 via-neural-800 to-primary-900">
          <Navigation />
          {children}
        </div>
      </body>
    </html>
  );
}
