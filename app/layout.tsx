import type { Metadata } from "next";

import { baseOpenGraph, shareCardImage } from "./shared-metadata";
import "./globals.css";

const description =
  "Personal website of Mark Thompson, football data engineer.";

export const metadata: Metadata = {
  // Share-card crawlers need absolute URLs, and Next builds them from this.
  metadataBase: new URL("https://mrkthmpsn.github.io"),
  title: { default: "Mark Thompson", template: "%s | Mark Thompson" },
  description,
  openGraph: {
    ...baseOpenGraph,
    title: "Mark Thompson",
    description,
    images: shareCardImage(
      "/og.png",
      "Mark Thompson: the top five projects and articles from the homepage timing tower, over a football pitch.",
    ),
  },
  // X shows only a small square thumbnail unless the card type is set.
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
