import type { Metadata } from "next";

import { baseOpenGraph, shareCardImage } from "../shared-metadata";

// page.tsx is a client component, which cannot export metadata, so the
// contact page's metadata lives here.
const description =
  "Get in touch with Mark Thompson through the contact form, or follow on LinkedIn and the Get Goalside football analytics newsletter.";

export const metadata: Metadata = {
  title: "Contact",
  description,
  openGraph: {
    ...baseOpenGraph,
    title: "Contact | Mark Thompson",
    description,
    url: "/contact",
    images: shareCardImage(
      "/contact/og.png",
      "Mark Thompson: contact form, LinkedIn and the Get Goalside newsletter.",
    ),
  },
};

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
