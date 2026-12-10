import { OGImageRoute } from "astro-og-canvas";
import { getCollection } from "astro:content";
import { getPath } from "../../data/paths";

// Genera una imagen OG por lab en build (sin runtime). /og/<labId>.png
const labs = await getCollection("labs", ({ data }) => !data.draft);

const pages = Object.fromEntries(
  labs.map((lab) => [
    lab.id,
    {
      title: lab.data.title,
      description: lab.data.description,
      path: lab.data.path,
    },
  ]),
);

function hexToRgb(hex: string): [number, number, number] {
  const n = parseInt(hex.replace("#", ""), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

// astro-og-canvas ≥0.12: el nombre del parámetro se infiere del archivo
// ([...route].ts) y el slug default ya agrega la extensión .png.
const route = await OGImageRoute({
  pages,
  getImageOptions: (_id, page: (typeof pages)[string]) => {
    const accent = getPath(page.path)?.accent ?? "#62c073";
    return {
      title: page.title,
      description: page.description,
      logo: { path: "./src/assets/og-logo.png", size: [64] },
      bgGradient: [
        [0, 0, 0],
        [10, 10, 10],
      ],
      border: { color: hexToRgb(accent), width: 6, side: "block-end" },
      padding: 70,
      font: {
        title: {
          color: [255, 255, 255],
          size: 64,
          weight: "SemiBold",
          families: ["Geist"],
        },
        description: { color: [161, 161, 161], size: 32, families: ["Geist"] },
      },
      // Fuentes vendoreadas: sin fetch de red en build (determinismo y
      // sin dependencia de terceros).
      fonts: [
        "./src/assets/og-fonts/geist-600-normal.ttf",
        "./src/assets/og-fonts/geist-400-normal.ttf",
      ],
    };
  },
});

export const getStaticPaths = route.getStaticPaths;
export const GET = route.GET;
