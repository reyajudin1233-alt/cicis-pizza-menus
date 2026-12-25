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
  metadataBase: new URL("https://cicispizzamenus.com"),

  title: "Cicis Pizza Menu with Prices, Buffet & Deals",

  description:
    "Explore the Cicis Pizza menu with prices, including pizza, pasta, wings, desserts, buffet options and special deals. Prices may vary by location.",

  verification: {
    google: "Di3e7OjPEXXsJkmT_Err5qSX7XJkWRVDe8q7Dso3D4I",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}