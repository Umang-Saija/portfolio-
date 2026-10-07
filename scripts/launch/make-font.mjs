// Converts a static TTF into three.js typeface JSON (same output as three's TTFLoader, which would fetch opentype from a CDN).
//   node make-font.mjs <in.ttf> <out.json>
// The input is Anybody instanced at weight 900, width 125 (fonttools varLib.instancer), the site's hero setting made heavier.
import opentype from 'opentype.js';
import { readFileSync, writeFileSync } from 'node:fs';

const [src, dst] = process.argv.slice(2);
const buf = readFileSync(src);
const font = opentype.parse(buf.buffer.slice(buf.byteOffset, buf.byteOffset + buf.byteLength));
const round = Math.round;
const scale = 100000 / ((font.unitsPerEm || 2048) * 72);
const glyphs = {};
const map = font.encoding.cmap.glyphIndexMap;
for (const unicode of Object.keys(map)) {
  const glyph = font.glyphs.glyphs[map[unicode]];
  const token = { ha: round(glyph.advanceWidth * scale), x_min: round(glyph.xMin * scale), x_max: round(glyph.xMax * scale), o: '' };
  for (const c of glyph.path.commands) {
    token.o += `${c.type.toLowerCase() === 'c' ? 'b' : c.type.toLowerCase()} `;
    if (c.x !== undefined) token.o += `${round(c.x * scale)} ${round(c.y * scale)} `;
    if (c.x1 !== undefined) token.o += `${round(c.x1 * scale)} ${round(c.y1 * scale)} `;
    if (c.x2 !== undefined) token.o += `${round(c.x2 * scale)} ${round(c.y2 * scale)} `;
  }
  glyphs[String.fromCodePoint(Number(unicode))] = token;
}
writeFileSync(dst, JSON.stringify({
  glyphs, familyName: 'Anybody 900/125', ascender: round(font.ascender * scale), descender: round(font.descender * scale),
  underlinePosition: font.tables.post.underlinePosition, underlineThickness: font.tables.post.underlineThickness,
  boundingBox: { xMin: font.tables.head.xMin, xMax: font.tables.head.xMax, yMin: font.tables.head.yMin, yMax: font.tables.head.yMax },
  resolution: 1000,
}));
console.log(`${Object.keys(glyphs).length} glyphs -> ${dst}`);
