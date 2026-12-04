// Renders the 1200x630 share-card images that link previews show (og:image).
// Runs only at build time, from the og.png route handlers in app/, so it can
// read the font files from disk. Those routes are used instead of Next's
// opengraph-image.tsx convention because static export writes that one
// without a file extension, and GitHub Pages then serves it as
// application/octet-stream rather than image/png.
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

import { shareCardSize } from "@/app/shared-metadata";

export interface ShareCardRow {
  position: number;
  title: string;
  subtitle: string;
  color: string;
}

interface ShareCardProps {
  label: string;
  rows: ShareCardRow[];
}

const colors = {
  towerBg: "#282d3e", // brandLightBlue-950
  surname: "#bccee5", // brandLightBlue-300
  leader: "#ee8721", // ggOrange-500
  podium: "#5f6ca3", // brandLightBlue-700
  pitchLine: "#d4d4d4",
  dotBlue: "#7181ba", // brandLightBlue-600
  dotStraw: "#cbb97e", // brandStraw-300
};

const fontDir = join(process.cwd(), "node_modules/@fontsource/barlow/files");

const loadFonts = async () => {
  const weights = [300, 400, 600, 800] as const;
  return Promise.all(
    weights.map(async (weight) => ({
      name: "Barlow",
      data: await readFile(join(fontDir, `barlow-latin-${weight}-normal.woff`)),
      weight,
      style: "normal" as const,
    })),
  );
};

// Player dots on the right half of the pitch, echoing the homepage animation.
const dots = [
  { x: 760, y: 150, fill: colors.dotBlue },
  { x: 850, y: 270, fill: colors.dotStraw },
  { x: 905, y: 430, fill: colors.dotBlue },
  { x: 990, y: 205, fill: colors.dotBlue },
  { x: 1010, y: 360, fill: colors.dotStraw },
  { x: 1080, y: 480, fill: colors.dotStraw },
  { x: 700, y: 520, fill: colors.dotBlue },
];

const Pitch = () => (
  <svg
    width={1200}
    height={630}
    viewBox="0 0 1200 630"
    style={{ position: "absolute", top: 0, left: 0 }}
  >
    <g fill="none" stroke={colors.pitchLine} strokeWidth={4}>
      <rect x={30} y={30} width={1140} height={570} />
      <line x1={600} y1={30} x2={600} y2={600} />
      <circle cx={600} cy={315} r={85} />
      <rect x={30} y={155} width={165} height={320} />
      <rect x={1005} y={155} width={165} height={320} />
      <rect x={30} y={235} width={55} height={160} />
      <rect x={1115} y={235} width={55} height={160} />
    </g>
    {dots.map((dot) => (
      <circle
        key={`${dot.x}-${dot.y}`}
        cx={dot.x}
        cy={dot.y}
        r={14}
        fill={dot.fill}
      />
    ))}
    <circle cx={940} cy={330} r={9} fill="#ffffff" stroke="#111111" strokeWidth={4} />
  </svg>
);

const positionColor = (position: number) =>
  position === 1 ? colors.leader : position <= 3 ? colors.podium : colors.towerBg;

const ShareCard = ({ label, rows }: ShareCardProps) => (
  <div
    style={{
      width: "100%",
      height: "100%",
      display: "flex",
      alignItems: "center",
      backgroundColor: "#ffffff",
      fontFamily: "Barlow",
      position: "relative",
    }}
  >
    <Pitch />
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        width: 640,
        marginLeft: 80,
        backgroundColor: colors.towerBg,
        boxShadow: "0 12px 40px rgba(40, 45, 62, 0.35)",
      }}
    >
      <div
        style={{
          display: "flex",
          padding: "28px 32px",
          fontSize: 72,
          lineHeight: 1,
          letterSpacing: -1.5,
          borderBottom: "2px solid rgba(255, 255, 255, 0.1)",
        }}
      >
        <span style={{ fontWeight: 800, color: "#ffffff" }}>MARK</span>
        <span style={{ fontWeight: 300, color: colors.surname, marginLeft: 18 }}>
          THOMPSON
        </span>
      </div>
      <div
        style={{
          display: "flex",
          padding: "10px 32px",
          fontSize: 20,
          fontWeight: 600,
          letterSpacing: 3,
          color: "rgba(255, 255, 255, 0.55)",
          borderBottom: "2px solid rgba(255, 255, 255, 0.1)",
        }}
      >
        {label}
      </div>
      {rows.map((row, index) => (
        <div
          key={row.position}
          style={{
            display: "flex",
            alignItems: "center",
            height: 62,
            borderBottom:
              index < rows.length - 1 ? "2px solid rgba(255, 255, 255, 0.1)" : "none",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: 62,
              height: 62,
              backgroundColor: positionColor(row.position),
              color: "#ffffff",
              fontSize: 28,
              fontWeight: 600,
            }}
          >
            {row.position}
          </div>
          <div style={{ width: 8, height: 62, backgroundColor: row.color }} />
          <div
            style={{
              display: "flex",
              flex: 1,
              marginLeft: 20,
              fontSize: 30,
              color: "#ffffff",
            }}
          >
            {row.title}
          </div>
          <div
            style={{
              display: "flex",
              marginRight: 24,
              fontSize: 18,
              letterSpacing: 2,
              color: "rgba(255, 255, 255, 0.4)",
              textTransform: "uppercase",
            }}
          >
            {row.subtitle}
          </div>
        </div>
      ))}
    </div>
  </div>
);

export const renderShareCard = async (props: ShareCardProps) =>
  new ImageResponse(<ShareCard {...props} />, {
    ...shareCardSize,
    fonts: await loadFonts(),
  });
