// Custom Muji-minimalist stepped age-slider icon for kr-age-man.
import { deflateSync, crc32 } from 'node:zlib';
import { mkdirSync, writeFileSync } from 'node:fs';

function number(n) {
  const b = Buffer.alloc(4);
  b.writeUInt32BE(n);
  return b;
}

function chunk(type, data) {
  const input = Buffer.concat([Buffer.from(type), data]);
  return Buffer.concat([number(data.length), input, number(crc32(input))]);
}

function inRoundedRect(x, y, cx, cy, hw, hh, r) {
  const dx = Math.max(0, Math.abs(x - cx) - (hw - r));
  const dy = Math.max(0, Math.abs(y - cy) - (hh - r));
  return dx * dx + dy * dy <= r * r;
}

mkdirSync('icons', { recursive: true });
for (const n of [180, 192, 512]) {
  const data = Buffer.alloc((n * 3 + 1) * n);
  const bg = 0x2f5748;
  const ink = 0xf5f3ec;
  const soft = 0xa9c3b6;

  for (let y = 0; y < n; y++) {
    for (let x = 0; x < n; x++) {
      const px = (x + 0.5) / n;
      const py = (y + 0.5) / n;

      // Three stepped comparison bars (Man-Nai, Yeon-Nai, Korean Age) + slider track/thumb at bottom
      const bar1 = inRoundedRect(px, py, 0.30, 0.43, 0.065, 0.17, 0.032);
      const bar2 = inRoundedRect(px, py, 0.50, 0.39, 0.065, 0.21, 0.032);
      const bar3 = inRoundedRect(px, py, 0.70, 0.35, 0.065, 0.25, 0.032);
      const track = inRoundedRect(px, py, 0.50, 0.73, 0.30, 0.025, 0.025);
      const dThumb = Math.hypot(px - 0.58, py - 0.73);
      const thumbOuter = dThumb <= 0.072;
      const thumbInner = dThumb <= 0.032;

      let color = bg;
      if (thumbOuter && !thumbInner) color = ink;
      else if (thumbInner) color = bg;
      else if (bar1) color = ink;
      else if (bar2 || bar3 || track) color = soft;

      data.writeUIntBE(color, y * (n * 3 + 1) + 1 + x * 3, 3);
    }
  }

  const png = Buffer.concat([
    Buffer.from('89504e470d0a1a0a', 'hex'),
    chunk('IHDR', Buffer.concat([number(n), number(n), Buffer.from([8, 2, 0, 0, 0])])),
    chunk('IDAT', deflateSync(data)),
    chunk('IEND', Buffer.alloc(0))
  ]);
  writeFileSync('icons/app-' + n + '.png', png);
}
