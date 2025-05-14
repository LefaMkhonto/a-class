import type { Metadata } from "next";
import { Toaster } from "@/components/ui/toaster";
import { Geist, Geist_Mono, Playwrite_VN } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const PlaywriteVn = Playwrite_VN({
  variable: "--font-playfair-display", // Optional, if you want to use a CSS variable
  weight: ["100", "200", "300", "400"], // Add weights you want (adjust as needed)
});

export const metadata: Metadata = {
  title: "A-Class tutoring",
  description: "Improve your marks from the comfort of your own space",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${PlaywriteVn.variable} antialiased`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
