import { renderShareCard } from "@/components/shareCard";

// Static export only builds the image when the route is marked static.
export const dynamic = "force-static";

export async function GET() {
  return renderShareCard({
    label: "CONTACT",
    rows: [
      {
        position: 1,
        title: "Contact form",
        subtitle: "Message",
        color: "#bccee5",
      },
      { position: 2, title: "LinkedIn", subtitle: "Follow", color: "#0a66c2" },
      {
        position: 3,
        title: "Get Goalside newsletter",
        subtitle: "Subscribe",
        color: "#ee8721",
      },
    ],
  });
}
