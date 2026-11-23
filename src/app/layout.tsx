import type { Metadata } from "next";
import React from "react";
import { Inter, Sora } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const sora = Sora({
  subsets: ["latin"],
  variable: "--font-sora",
  weight: ["400", "600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://mhmdrzllabdn.vercel.app"),
  title: "Muhammad Rizal Abidin — Web Developer",
  description:
    "Personal portfolio of Muhammad Rizal Abidin (Rizal), a web developer based in Gresik, Indonesia. Explore my PKL Digital Archive Platform, web application projects, and development workflow.",
  authors: [{ name: "Muhammad Rizal Abidin", url: "https://mhmdrzllabdn.vercel.app" }],
  openGraph: {
    title: "Muhammad Rizal Abidin — Web Developer",
    description:
      "Hi, I'm Rizal, a web developer from Gresik, Indonesia. Check out the websites and web applications I've built, including my PKL Digital Archive Platform.",
    type: "website",
    locale: "en_US",
    url: "https://mhmdrzllabdn.vercel.app",
    siteName: "Muhammad Rizal Abidin — Portfolio",
    images: [
      {
        url: "/images/reza-portrait-editorial.jpg",
        width: 1200,
        height: 630,
        alt: "Muhammad Rizal Abidin — Web Developer from Gresik, Indonesia",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Muhammad Rizal Abidin — Web Developer",
    description:
      "Web developer from Gresik, Indonesia. Explore my PKL Digital Archive Platform and web development projects.",
    images: ["/images/reza-portrait-editorial.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${sora.variable}`}>
      <body className="bg-[#FAFAFA] text-neutral-900 min-h-screen selection:bg-neutral-900 selection:text-white antialiased relative">
        <div className="fixed inset-0 pointer-events-none z-40 grain-overlay opacity-[0.018]" aria-hidden="true" />
        {children}
      </body>
    </html>
  );
}
