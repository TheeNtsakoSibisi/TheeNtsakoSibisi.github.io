// Draws a cover for each article from interlocking hexagons.
// The same slug always gives the same cover.
const palettes = [
  { bg: "#5b1240", line: "#fff1dc", accent: "#d9983f", deep: "#3a0a28" },
  { bg: "#d9983f", line: "#2a0d1f", accent: "#fff1dc", deep: "#5b1240" },
  { bg: "#241018", line: "#d9983f", accent: "#fff1dc", deep: "#7a1b55" },
  { bg: "#f7e6cb", line: "#5b1240", accent: "#d9983f", deep: "#241018" },
];

function random(seed) {
  let h = 2166136261;
  for (const c of seed) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
  return () => {
    h = Math.imul(h ^ (h >>> 15), 2246822507);
    h = Math.imul(h ^ (h >>> 13), 3266489909);
    return ((h ^= h >>> 16) >>> 0) / 4294967296;
  };
}

const hex = (x, y, r) =>
  Array.from({ length: 6 }, (_, i) => {
    const a = (Math.PI / 3) * i;
    return `${(x + r * Math.cos(a)).toFixed(1)},${(y + r * Math.sin(a)).toFixed(1)}`;
  }).join(" ");

export function cover(slug, width = 1200, height = 630) {
  const next = random(slug);
  const p = palettes[Math.floor(next() * palettes.length)];
  const r = 70 + Math.floor(next() * 3) * 20;
  const dx = r * 1.5, dy = r * Math.sqrt(3);
  const focusX = width * (0.25 + next() * 0.5), focusY = height * (0.25 + next() * 0.5);
  let out = "";
  for (let c = -1; c * dx < width + r; c++) {
    for (let row = -1; row * dy < height + dy; row++) {
      const x = c * dx, y = row * dy + (c % 2 ? dy / 2 : 0);
      const near = 1 - Math.min(1, Math.hypot(x - focusX, y - focusY) / (width * 0.5));
      const roll = next();
      const fill = roll < near * 0.75 ? p.accent : roll > 0.86 ? p.deep : "none";
      const inner = fill === p.accent ? p.bg : p.line;
      out += `<polygon points="${hex(x, y, r * 0.9)}" fill="${fill}" stroke="${p.line}" stroke-width="${r * 0.075}"/>`;
      out += `<polygon points="${hex(x, y, r * 0.5)}" fill="none" stroke="${inner}" stroke-width="${r * 0.075}"/>`;
      out += `<polygon points="${hex(x, y, r * 0.17)}" fill="${inner}"/>`;
    }
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}"><rect width="100%" height="100%" fill="${p.bg}"/>${out}</svg>`;
}
