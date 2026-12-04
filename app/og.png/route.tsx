import timingTowerItems, { TEAM_COLORS } from "@/data/timingTowerItems";
import { renderShareCard } from "@/components/shareCard";

// Static export only builds the image when the route is marked static.
export const dynamic = "force-static";

// The site-wide card shows the top of the homepage timing tower, so it
// follows any reordering of data/timingTowerItems.ts.
export async function GET() {
  return renderShareCard({
    label: "PROJECTS & WRITING",
    rows: timingTowerItems.slice(0, 5).map((item) => ({
      position: item.position,
      title: item.title,
      subtitle: item.subtitle,
      color: TEAM_COLORS[item.team],
    })),
  });
}
