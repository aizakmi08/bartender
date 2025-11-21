import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils"; // Assuming utils exist, or I will create it. Actually let's use local definition if needed.

const playfair = Playfair_Display({ 
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const inter = Inter({ 
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "The Private Pour | Exclusive Event Bartending",
  description: "Bespoke cocktails and professional service for your most important gatherings.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <body className={`${inter.variable} ${playfair.variable} font-sans bg-background text-foreground overflow-x-hidden selection:bg-primary/30`}>
        {children}
      </body>
    </html>
  );
}
