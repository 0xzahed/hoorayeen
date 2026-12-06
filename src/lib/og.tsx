// Shared pieces for the generated Open Graph / Twitter preview images.
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { SITE_URL } from "./site";

const root = process.cwd();
const font = (file: string) => readFile(join(root, "assets/fonts", file));

const [serif, serifItalic, sans, sansSemi, taka] = await Promise.all([
  font("DMSerifDisplay-Regular.ttf"),
  font("DMSerifDisplay-Italic.ttf"),
  font("DMSans-Regular.ttf"),
  font("DMSans-SemiBold.ttf"),
  // DM Sans has no ৳; this subset holds just the Taka sign.
  font("NotoSansBengali-Taka.ttf"),
]);

export const ogSize = { width: 1200, height: 630 };

export const ogFonts = [
  { name: "Serif", data: serif, style: "normal" as const, weight: 400 as const },
  { name: "Serif", data: serifItalic, style: "italic" as const, weight: 400 as const },
  { name: "Sans", data: sans, style: "normal" as const, weight: 400 as const },
  { name: "Sans", data: sansSemi, style: "normal" as const, weight: 600 as const },
  { name: "Taka", data: taka, style: "normal" as const, weight: 600 as const },
];

/** Reads a file from /public and returns it as a data URL for <img>. */
export async function publicImage(path: string) {
  const data = await readFile(join(root, "public", path), "base64");
  const type = path.endsWith(".png") ? "image/png" : "image/jpeg";
  return `data:${type};base64,${data}`;
}

export const siteHost = new URL(SITE_URL).host;

export const og = {
  ivory: "#f8f3ea",
  cream: "#f1e8d9",
  sand: "#e6d7c1",
  wine: "#6e1f2a",
  wineDeep: "#4b121a",
  gold: "#b08d57",
  goldSoft: "#d8c19b",
  ink: "#2a211e",
  muted: "#6f6058",
};

export function Perk({ children }: { children: string }) {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: 10,
        padding: "10px 18px",
        borderRadius: 8,
        background: og.cream,
        color: og.wine,
        fontSize: 20,
        fontWeight: 600,
      }}
    >
      <div style={{ width: 8, height: 8, borderRadius: 8, background: og.gold }} />
      {children}
    </div>
  );
}
