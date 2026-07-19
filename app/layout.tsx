import type { Metadata } from "next";
import { Cinzel, Inter } from "next/font/google";
import "./globals.css";
import ToastProvider from "@/components/ToastProvider";

const cinzel = Cinzel({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "900"],
  variable: "--font-cinzel",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "The Four Guardians of 42",
  description:
    "Choose your Guardian and mint your NFT on Ethereum Sepolia. Azure Dragon, Vermilion Phoenix, White Tiger, Black Tortoise.",
  metadataBase: new URL("https://four-guardians-of-42.vercel.app"),
  openGraph: {
    title: "The Four Guardians of 42",
    description: "Choose your Guardian and mint your NFT on Ethereum Sepolia.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${cinzel.variable} ${inter.variable}`} suppressHydrationWarning>
      <body className="font-body antialiased bg-void min-h-screen" suppressHydrationWarning>
        <ToastProvider />
        {children}
      </body>
    </html>
  );
}
