import type { Metadata } from "next";
import "@fontsource/anton/latin-400.css";
import "@fontsource-variable/dm-sans/wght.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "NS Thrifts — Curated Secondhand Sneakers",
  description:
    "Explore the latest NS Thrifts footwear drop. Find your EU size, inspect each pair, and order directly on WhatsApp.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
