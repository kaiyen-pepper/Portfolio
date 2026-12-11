import type { Metadata } from "next";
import { Poppins, Raleway } from "next/font/google";
import type { ReactNode } from "react";
import "./globals.css";
import { SITE_URL } from "@/lib/site-config";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-poppins",
});

const raleway = Raleway({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  variable: "--font-raleway",
});

const isProduction = process.env.NODE_ENV === "production" || process.env.VERCEL_ENV === "production";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Portfolio",
  robots: {
    index: isProduction,
    follow: isProduction,
  },
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en">
      <body className={`${poppins.variable} ${raleway.variable}`}>{children}</body>
    </html>
  );
}
