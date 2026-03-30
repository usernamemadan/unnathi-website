import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer"; // 1. Imported the Footer component

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Unnathi Easy Homes | Sustainable Ready-Made Houses",
  description: "Build your dream home in just 4 days. Portable, eco-friendly, and cost-effective modular housing solutions.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased flex flex-col min-h-screen`}>
        <Navbar />
        {/* 'flex-grow' ensures the content pushes the footer down even on short pages */}
        <main className="pt-20 flex-grow">
          {children}
        </main>
        <Footer /> {/* 2. Added the Footer here */}
      </body>
    </html>
  );
}