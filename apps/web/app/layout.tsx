import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ShelfLife",
  description: "Scan receipts and barcodes, and get reminded before food goes off.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-GB">
      <body>{children}</body>
    </html>
  );
}
