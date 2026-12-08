import sharp from "sharp";
import { writeFileSync, renameSync, unlinkSync, existsSync, readFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

async function knockOutBg(inputPath, outputs, opts = {}) {
  const distLimit = opts.distLimit ?? 34;
  const softBand = opts.softBand ?? 18;

  // Read file bytes first so Windows file locks / overwrite are fine
  const fileBytes = readFileSync(inputPath);
  const { data, info } = await sharp(fileBytes)
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });

  const { width, height, channels } = info;
  if (channels !== 4) {
    throw new Error(`Expected RGBA, got ${channels} channels for ${inputPath}`);
  }

  // Mutate a copy — sharp may own the buffer
  const pixels = Buffer.from(data);
  const n = width * height;
  const visited = new Uint8Array(n);
  const queue = [];

  const idx = (x, y) => y * width + x;
  const dist = (i, r, g, b) => {
    const o = i * 4;
    return Math.hypot(pixels[o] - r, pixels[o + 1] - g, pixels[o + 2] - b);
  };

  const seeds = [
    [0, 0],
    [width - 1, 0],
    [0, height - 1],
    [width - 1, height - 1],
    [Math.floor(width / 2), 0],
    [Math.floor(width / 2), height - 1],
    [0, Math.floor(height / 2)],
    [width - 1, Math.floor(height / 2)],
  ];

  for (const [x, y] of seeds) {
    const i = idx(x, y);
    const o = i * 4;
    if (Math.max(pixels[o], pixels[o + 1], pixels[o + 2]) < 70) {
      queue.push(i);
      visited[i] = 1;
    }
  }

  if (queue.length === 0) {
    throw new Error(`No dark seed found for ${inputPath}`);
  }

  const s0 = queue[0] * 4;
  const br = pixels[s0];
  const bg = pixels[s0 + 1];
  const bb = pixels[s0 + 2];

  let qh = 0;
  while (qh < queue.length) {
    const i = queue[qh++];
    const x = i % width;
    const y = (i / width) | 0;
    for (const [nx, ny] of [
      [x - 1, y],
      [x + 1, y],
      [x, y - 1],
      [x, y + 1],
    ]) {
      if (nx < 0 || ny < 0 || nx >= width || ny >= height) continue;
      const ni = idx(nx, ny);
      if (visited[ni]) continue;
      const d = dist(ni, br, bg, bb);
      if (d <= distLimit) {
        visited[ni] = 1;
        queue.push(ni);
      } else if (d <= distLimit + softBand) {
        visited[ni] = 2;
      }
    }
  }

  for (let i = 0; i < n; i++) {
    const o = i * 4;
    if (visited[i] === 1) {
      pixels[o + 3] = 0;
    } else if (visited[i] === 2) {
      const d = dist(i, br, bg, bb);
      const t = (d - distLimit) / softBand;
      pixels[o + 3] = Math.max(0, Math.min(255, Math.round(t * 255)));
    }
  }

  for (const out of outputs) {
    const tmp = join(
      tmpdir(),
      `cc-logo-${Date.now()}-${Math.random().toString(16).slice(2)}${out.endsWith(".png") ? ".png" : ".webp"}`,
    );
    let buf;
    if (out.endsWith(".webp")) {
      buf = await sharp(pixels, { raw: { width, height, channels: 4 } })
        .webp({ quality: 92, alphaQuality: 100, effort: 5 })
        .toBuffer();
    } else {
      buf = await sharp(pixels, { raw: { width, height, channels: 4 } })
        .png({ compressionLevel: 9 })
        .toBuffer();
    }
    writeFileSync(tmp, buf);
    try {
      renameSync(tmp, out);
    } catch {
      writeFileSync(out, buf);
      if (existsSync(tmp)) unlinkSync(tmp);
    }
  }

  const check = await sharp(readFileSync(outputs[0]))
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });
  const c = check.data;
  const ci = ((height / 2) | 0) * width + ((width / 2) | 0);
  const co = ci * 4;
  console.log(
    inputPath,
    "->",
    outputs.join(", "),
    "cornerA",
    c[3],
    "centerRGBA",
    [c[co], c[co + 1], c[co + 2], c[co + 3]].join(","),
  );
}

await knockOutBg("public/brand/logo-mark.webp", [
  "public/brand/logo-mark.png",
  "public/brand/logo-mark.webp",
]);
await knockOutBg(
  "public/brand/logo-full.webp",
  ["public/brand/logo-full.png", "public/brand/logo-full.webp"],
  { distLimit: 36, softBand: 20 },
);

const markPng = readFileSync("public/brand/logo-mark.png");
await sharp(markPng).resize(32, 32).png().toFile("public/brand/favicon.png");
await sharp(markPng).resize(64, 64).png().toFile("src/app/icon.png");
await sharp(markPng).resize(180, 180).png().toFile("src/app/apple-icon.png");

console.log("done");
