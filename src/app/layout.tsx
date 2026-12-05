
import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "KAYE ANN JOY B. OQUINDO | PORTFOLIO",
  description:
    "An interactive portfolio exploring code, creativity, and technology.",
  keywords: [
    "portfolio",
    "computer science",
    "web development",
    "creative developer",
  ],
  authors: [{ name: "KAYE ANN JOY B. OQUINDO" }],
  openGraph: {
    title: "KAYE ANN JOY B. OQUINDO | PORTFOLIO",
    description: "Explore my portfolio.",
    type: "website",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0b0711",
  colorScheme: "dark",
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
