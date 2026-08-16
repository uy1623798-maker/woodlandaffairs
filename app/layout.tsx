import type { Metadata } from "next";
import "./globals-new.css";

export const metadata: Metadata = {
  title: "Woodland Affairs | North Indian Restaurant",
  description: "Comforting North Indian food, warm hospitality and a woodland-inspired atmosphere.",
  manifest: "/manifest.webmanifest",
  openGraph: {
    title: "Woodland Affairs",
    description: "Where food meets the wild.",
    images: [{ url: "/og.png", width: 1536, height: 910, alt: "Woodland Affairs — Where food meets the wild." }],
  },
  twitter: { card: "summary_large_image", title: "Woodland Affairs", description: "Where food meets the wild.", images: ["/og.png"] },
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
