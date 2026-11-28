#!/usr/bin/env node
/**
 * Ancla 3D · construcción
 *
 * Une el código fuente de src/ en un único archivo HTML autónomo (index.html, en la raíz)
 * que funciona sin servidor, sin instalación y sin conexión.
 *
 *   /*@include a.css b.css*\/   → contenido de esos archivos, en ese orden
 *   @include data/x.json        → contenido del JSON (dentro de <script type="application/json">)
 *   {{asset:ruta}}              → la imagen como data URI (base64)
 *   {{gzip:ruta}}               → el archivo comprimido con gzip y en base64 (librerías AR)
 *
 * Uso: node build.mjs            (sin dependencias; Node 18 o superior)
 */
import { readFileSync, writeFileSync, mkdirSync, statSync } from 'node:fs';
import { gzipSync } from 'node:zlib';
import { dirname, join, extname, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = dirname(fileURLToPath(import.meta.url));
const SRC = join(ROOT, 'src');
const OUT = join(ROOT, 'index.html');   // GitHub Pages lo publica tal cual
const MIME = { '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.webp': 'image/webp' };

const used = new Set();
const file = (p) => { used.add(p); return join(SRC, p); };
const text = (p) => readFileSync(file(p), 'utf8');
const bytes = (p) => readFileSync(file(p));

let html = text('index.html');
html = html.replace(/^<!DOCTYPE html>\n<!--[\s\S]*?-->\n/, '<!DOCTYPE html>\n<!-- Ancla 3D · archivo generado con `node build.mjs` a partir de src/. No lo edites a mano. -->\n');

// 1. datos JSON incrustados
html = html.replace(/@include (data\/[^\s<]+)/g, (_, p) => text(p));

// 2. estilos y scripts (se concatenan en el orden indicado: el orden importa en la cascada)
html = html.replace(/\/\*@include\s([^*]+?)\*\//g, (_, list) =>
  list.trim().split(/\s+/).map(text).join(''));

// 3. imágenes
html = html.replace(/\{\{asset:([^}]+)\}\}/g, (_, p) => {
  const mime = MIME[extname(p).toLowerCase()];
  if (!mime) throw new Error(`Tipo de imagen no soportado: ${p}`);
  return `data:${mime};base64,${bytes(p).toString('base64')}`;
});

// 4. librerías AR comprimidas (se usan al exportar el paquete ZIP sin conexión)
html = html.replace(/\{\{gzip:([^}]+)\}\}/g, (_, p) =>
  gzipSync(bytes(p), { level: 9 }).toString('base64'));

const left = html.match(/\/\*@include|\{\{(asset|gzip):/);
if (left) throw new Error(`Quedó una marca sin resolver: ${left[0]}`);

mkdirSync(dirname(OUT), { recursive: true });
writeFileSync(OUT, html);

const kb = (n) => (n / 1024).toFixed(0) + ' KB';
console.log(`✓ ${relative(ROOT, OUT)}  ${kb(statSync(OUT).size)}  (${used.size} archivos de src/)`);
