import sharp from 'sharp';
import { readdir, mkdir } from 'node:fs/promises';
import path from 'node:path';

const source = 'public/images';
const output = 'public/images/optimized';
await mkdir(output, { recursive: true });
for (const file of await readdir(source)) {
  if (!file.endsWith('.webp')) continue;
  const input = path.join(source, file);
  const name = path.parse(file).name;
  const { width } = await sharp(input).metadata();
  for (const size of new Set([Math.max(1, Math.round(width / 2)), width])) {
    for (const format of ['avif', 'webp', 'jpeg']) {
      await sharp(input).resize({ width: size }).toFormat(format).toFile(path.join(output, `${name}-${size}.${format}`));
    }
  }
}
