// Builds every brand file from its master: src/brands/<brand>/source/mark.{svg,png,webp}
// becomes src/brands/<brand>/generated/*. The generated files are committed, so the apps that
// copy them need no image tooling. `--check` writes nothing and fails when a committed file
// differs from what the master produces.
import { existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const packageRoot = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const brandsDir = resolve(packageRoot, 'src/brands');
const { palette } = JSON.parse(
  readFileSync(resolve(packageRoot, 'src/tokens/tokens.tokens.json'), 'utf8'),
);
const check = process.argv.includes('--check');

const transparent = { r: 0, g: 0, b: 0, alpha: 0 };
const png = (image) => image.png({ compressionLevel: 9, palette: false }).toBuffer();
const webp = (image) => image.webp({ effort: 6, quality: 90 }).toBuffer();

// The mark scaled to fit inside a box, on a canvas of its own size and background.
const place = async (mark, { width, height, box, background = transparent }) => {
  const art = await sharp(mark)
    .resize(box.width, box.height, { fit: 'inside', kernel: 'lanczos3' })
    .toBuffer();
  return sharp({ create: { background, channels: 4, height, width } }).composite([
    { gravity: 'centre', input: art },
  ]);
};

// Share of the side the mark may fill: icons keep a thin margin, the iOS icon leaves room for
// its rounded corners, and a maskable icon keeps the whole mark inside the 80% safe circle.
const ANY = 0.9;
const APPLE = 0.75;
const MASKABLE_DIAGONAL = 0.72;

const square = (mark, size, share, background) =>
  place(mark, {
    background,
    box: { height: Math.round(size * share), width: Math.round(size * share) },
    height: size,
    width: size,
  });

const maskable = async (mark, size, background) => {
  const { height, width } = await sharp(mark).metadata();
  const scale = (size * MASKABLE_DIAGONAL) / Math.hypot(width, height);
  return place(mark, {
    background,
    box: { height: Math.round(height * scale), width: Math.round(width * scale) },
    height: size,
    width: size,
  });
};

const logo = (mark, size) => sharp(mark).resize(size, size, { fit: 'inside', kernel: 'lanczos3' });

// An ICO file holding PNG images, which every current browser reads.
const ico = (images) => {
  const header = Buffer.alloc(6);
  header.writeUInt16LE(1, 2);
  header.writeUInt16LE(images.length, 4);
  let offset = header.length + 16 * images.length;
  const entries = images.map(({ data, size }) => {
    const entry = Buffer.alloc(16);
    entry.writeUInt8(size % 256, 0);
    entry.writeUInt8(size % 256, 1);
    entry.writeUInt16LE(1, 4);
    entry.writeUInt16LE(32, 6);
    entry.writeUInt32LE(data.length, 8);
    entry.writeUInt32LE(offset, 12);
    offset += data.length;
    return entry;
  });
  return Buffer.concat([header, ...entries, ...images.map(({ data }) => data)]);
};

// Every published file, by name. The names are the same in every library that follows the
// brand asset spec, so an app links the same URLs whatever brand it serves.
const FILES = {
  'apple-touch-icon.png': (mark, background) => square(mark, 180, APPLE, background).then(png),
  'favicon-16x16.png': (mark) => square(mark, 16, ANY).then(png),
  'favicon-32x32.png': (mark) => square(mark, 32, ANY).then(png),
  'favicon.ico': async (mark) =>
    ico(
      await Promise.all(
        [16, 32, 48].map(async (size) => ({
          data: await png(await square(mark, size, ANY)),
          size,
        })),
      ),
    ),
  'icon-192.png': (mark) => square(mark, 192, ANY).then(png),
  'icon-512.png': (mark) => square(mark, 512, ANY).then(png),
  'icon-maskable-192.png': (mark, background) => maskable(mark, 192, background).then(png),
  'icon-maskable-512.png': (mark, background) => maskable(mark, 512, background).then(png),
  'logo-128.webp': (mark) => webp(logo(mark, 128)),
  'logo-256.webp': (mark) => webp(logo(mark, 256)),
  'logo-512.png': (mark) => png(logo(mark, 512)),
  'logo-512.webp': (mark) => webp(logo(mark, 512)),
  'og-image.png': (mark, background) =>
    place(mark, { background, box: { height: 315, width: 600 }, height: 630, width: 1200 }).then(
      png,
    ),
};

const brandBackground = (brand) => {
  const { background } = JSON.parse(readFileSync(resolve(brandsDir, brand, 'brand.json'), 'utf8'));
  const hex = palette[background]?.$value?.hex;
  if (!hex) throw new Error(`${brand}: brand.json names "${background}", not a palette token`);
  return hex;
};

const master = (brand) => {
  const sourceDir = resolve(brandsDir, brand, 'source');
  const found = readdirSync(sourceDir).filter((file) => /^mark\.(png|svg|webp)$/.test(file));
  if (found.length !== 1) {
    throw new Error(`${brand}: source/ needs exactly one mark.svg, mark.png or mark.webp`);
  }
  return resolve(sourceDir, found[0]);
};

const drift = [];
const brands = readdirSync(brandsDir, { withFileTypes: true })
  .filter((entry) => entry.isDirectory())
  .map((entry) => entry.name)
  .sort();

for (const brand of brands) {
  const background = brandBackground(brand);
  // Trimmed to the mark itself, so every size measures the mark and not the master's margin.
  const mark = await sharp(master(brand), { density: 600 })
    .ensureAlpha()
    .trim({ background: transparent })
    .png()
    .toBuffer();
  const outDir = resolve(brandsDir, brand, 'generated');
  if (!check) mkdirSync(outDir, { recursive: true });
  const existing = existsSync(outDir) ? readdirSync(outDir) : [];

  for (const [name, build] of Object.entries(FILES)) {
    const data = await build(mark, background);
    const path = resolve(outDir, name);
    if (check) {
      if (!existsSync(path) || !readFileSync(path).equals(data)) drift.push(`${brand}/${name}`);
    } else {
      writeFileSync(path, data);
    }
  }
  for (const stale of existing.filter((name) => !(name in FILES))) {
    if (check) drift.push(`${brand}/${stale} (not generated)`);
    else rmSync(resolve(outDir, stale));
  }
}

if (drift.length > 0) {
  console.error(
    `Brand files differ from their masters; run pnpm run brand:build:\n${drift.join('\n')}`,
  );
  process.exit(1);
}
