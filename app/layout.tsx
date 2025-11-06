import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Acme Dashboard",
  description: "A clean financial dashboard built with Next.js and Tailwind CSS",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-gray-50 text-gray-900">{children}</body>
    </html>
  );
}
