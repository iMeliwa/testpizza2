import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Fraction Feast",
  description: "A fun, interactive fraction learning app with pizza and cake themes for students.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
