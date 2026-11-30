import { mkdir, stat, writeFile } from "node:fs/promises";
import path from "node:path";

const CDN = "https://framerusercontent.com/images";
const outDir = path.resolve("public/sites/found-formed/images");
await mkdir(outDir, { recursive: true });

const assets = {
  "about-hero.jpg": "DFpdCiQV48a6W3GFDaN4xOTZp0.jpeg",
  "about-team-anthoni.jpg": "fkFNB8nJowsVydFUBtqhaNsqA.jpeg",
  "about-team-anita.jpg": "ZicVxApzxl4sxJuTicRbA1nt1Q.jpeg",
  "about-team-lewis.jpg": "vOcjqLoMUhi5GxDCun5WAsOSY.jpeg",
  "project-villa248.jpg": "TIej5lk8D06XR5B65DtRqzzLU.jpeg",
  "project-communion.jpg": "pqX1CuSJYsP7oDqUxXpKvHgP4VY.jpeg",
  "project-paradiso.jpg": "z399aJcWmzGBrsqfUi5tcjYLCM8.jpeg",
  "detail-sanur-wide.jpg": "5o0R1uytbLqum3oZFhynbfelw5w.jpeg",
  "detail-sanur-1.jpg": "6pjIypyuTQFWu4YUfZUgCTztLTA.jpeg",
  "detail-sanur-2.jpg": "C5wWU0Nj6lv1KokCS11q95R2U.jpeg",
  "detail-sanur-3.jpg": "3odkShPDY03AXC8pEk1YlYLE.jpeg",
  "detail-villa-1.jpg": "0XAyEL3NjRvm1CAw4h4xanKtyNo.jpeg",
  "detail-villa-2.jpg": "6iCDH3shX8zagVK0LdWtfBRcBXQ.jpeg",
  "detail-villa-3.jpg": "Ki3wQPM2IzbvMtFnL3JO10hJU.jpeg",
  "detail-lake-1.jpg": "QSoK2hoYzOyqo2Ev33czJeIts.jpeg",
  "detail-lake-2.jpg": "MwdPALaPrG272yYpLzqEVkpYpIU.jpeg",
  "detail-lake-3.jpg": "wzsaoJA9pnkcdXzQ9tftqzsKUs.jpeg",
  "detail-villa248-1.jpg": "Jf60j4WWeZoVkUWZbJFtUc3CyeM.jpeg",
  "detail-communion-1.jpg": "lUIHZ1ku14bpmon54735mK50UzM.jpeg",
  "detail-communion-2.jpg": "t7DuFiAy9vUaDk0D6a0LL2ofmY.jpeg",
  "detail-communion-3.jpg": "IjUpvkvBshn9VuR2lXanbUgCQK4.jpeg",
  "detail-communion-4.jpg": "cQ96QBtlZ09DlcjnzP1nobpNH4.jpeg",
  "detail-paradiso-1.jpg": "SIHWfNIYBCaSQcfZotMMcQuidxU.jpeg",
  "detail-paradiso-2.jpg": "pAcQz4u13tLJrVDXYxEtpx0xz0.jpeg",
  "detail-paradiso-3.jpg": "w4X3LlVRviiJBh6vKEz7K2bhqo.jpeg",
  "news-villa248.jpg": "AiYrbO60VVnedMK5uD0iIfdFoW0.jpeg",
};

for (const [filename, id] of Object.entries(assets)) {
  const target = path.join(outDir, filename);
  try {
    await stat(target);
    console.log(`skip ${filename}`);
    continue;
  } catch {
    // Not downloaded yet.
  }

  const url = `${CDN}/${id}?scale-down-to=2048`;
  const response = await fetch(url);
  if (!response.ok) {
    console.error(`FAILED ${filename}: ${response.status}`);
    continue;
  }
  const buffer = Buffer.from(await response.arrayBuffer());
  await writeFile(target, buffer);
  console.log(`saved ${filename} (${(buffer.length / 1024).toFixed(0)} KB)`);
}
