import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "RJ Anshuman | Professional Radio Host & Stage Anchor in Udaipur",
  description: "RJ Anshuman (Anshuman Dwivedi) is a Radio Jockey at 92.7 BIG FM, Stage Anchor, Blogger, Traveller, and Content Creator based in Udaipur, Rajasthan.",
  keywords: "RJ Anshuman, Radio Jockey, Anchor Udaipur, Stage Host Udaipur, Big Chai with Anshuman, 92.7 BIG FM, Udaipur Blogger, Rajasthan Traveller, Anshuman Dwivedi",
  openGraph: {
    title: "RJ Anshuman | Radio Host, Anchor & Content Creator",
    description: "Official portfolio of RJ Anshuman — 92.7 BIG FM Morning Host, High-Energy Event Anchor, and Travel Storyteller from Udaipur, Rajasthan.",
    url: "https://rjanshuman.com",
    siteName: "RJ Anshuman",
    locale: "en_US",
    type: "website",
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
      data-scroll-behavior="smooth"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased overflow-x-hidden`}
    >
      <body className="min-h-full flex flex-col bg-[#171717] text-[#D1D1D1] selection:bg-[#FF5A1F] selection:text-white overflow-x-hidden w-full">
        {children}
      </body>
    </html>
  );
}
