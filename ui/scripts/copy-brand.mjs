#!/usr/bin/env node
// Copies one brand's files into an app's public folder, so the app serves them from its root
// (/favicon.ico, /icon-192.png, /og-image.png...). Apps run it before they build or start:
//   luminaw-brand <brand> <destination>
// Inside the monorepo it reads the committed generated files, so the library needs no build
// first; from the published package it reads dist/brands.
import { cpSync, existsSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const [brand, destination] = process.argv.slice(2);
if (!brand || !destination) {
  console.error('Usage: luminaw-brand <brand> <destination>');
  process.exit(1);
}

const packageRoot = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const source = [
  resolve(packageRoot, 'src/brands', brand, 'generated'),
  resolve(packageRoot, 'dist/brands', brand),
].find((path) => existsSync(path));
if (!source) {
  console.error(`luminaw-brand: no files for brand "${brand}"`);
  process.exit(1);
}

cpSync(source, resolve(destination), { recursive: true });
