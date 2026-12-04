export const shareCardSize = { width: 1200, height: 630 };

// A page that sets `openGraph` replaces the root layout's whole object rather
// than merging into it, so page-level metadata spreads this in first.
export const baseOpenGraph = {
  siteName: "Mark Thompson",
  locale: "en_GB",
  type: "website" as const,
};

// `url` is the og.png route that renders the card for that page.
export const shareCardImage = (url: string, alt: string) => [
  { url, alt, ...shareCardSize, type: "image/png" },
];
