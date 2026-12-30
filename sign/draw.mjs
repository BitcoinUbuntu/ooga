// Draws the changing half of the PoWBoT sign: the counts, the epoch and the 14-day chart.
// Everything else on the sign is part of room.json. digits.json holds each character as ready-cut shapes.
const W = 3.4, TIP = 0.13, CENTRE = [W / 2, 2.99, 0.8], GRID = [250, 250, 1000], GAP = 0.05;
const rgb = c => [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16));

export const figures = (stats, epoch) => {
  const today = stats.generated_at.slice(0, 10);
  const sign = {
    epoch,
    posts: stats.top_projects.reduce((n, p) => n + p.count, 0),
    projects: stats.top_projects.length,
    merchants: stats.top_merchants.length,
    countries: stats.countries.length,
    days: stats.daily.filter(d => d.date < today).slice(-14).map(d => d.approved)
  };
  const most = { epoch: 99, posts: 9999, projects: 99, merchants: 999, countries: 99 };
  for (const [key, top] of Object.entries(most))
    if (!Number.isInteger(sign[key]) || sign[key] < 0 || sign[key] > top) throw new Error("Unexpected " + key + ": " + sign[key]);
  if (!sign.days.every(n => Number.isInteger(n) && n >= 0)) throw new Error("Unexpected daily counts");
  while (sign.days.length < 14) sign.days.unshift(0);
  return sign;
};

export const draw = (sign, digits) => {
  const cos = Math.cos(TIP), sin = Math.sin(TIP);
  const verts = [], sizes = [], index = [], colors = [], emissive = [], seen = new Map();
  const face = (points, w, color, glow) => {
    for (const [x, y] of points) {
      const p = [x - CENTRE[0], CENTRE[1] + y * cos - w * sin, CENTRE[2] + w * cos + y * sin].map((v, i) => Math.round(v * GRID[i]) / GRID[i]);
      const key = p.join();
      if (!seen.has(key)) { seen.set(key, verts.length / 3); verts.push(...p); }
      index.push(seen.get(key));
    }
    sizes.push(points.length); colors.push(...rgb(color)); emissive.push(glow);
  };
  const write = (style, text, x, y, color, glow, align) => {
    const { height: h, glyphs } = digits[style], wide = [...text].map(ch => (glyphs[ch].advance + GAP) * h);
    let at = x - (wide.reduce((a, b) => a + b, 0) - GAP * h) * (align === "centre" ? 0.5 : 1);
    [...text].forEach((ch, i) => {
      for (const f of glyphs[ch].faces) face(f.map(([a, b]) => [at + a * h, y + b * h]), 0.062, color, glow);
      at += wide[i];
    });
  };
  const long = sign.posts > 999;
  write(long ? "postsLong" : "posts", String(sign.posts), 0.68, long ? 0.35 : 0.3, "#ffc53a", 1, "centre");
  write("epoch", "EPOCH " + sign.epoch, W - 0.1, 0.835, "#ffe28a", 1, "right");
  [[sign.projects, "#2fd3c4"], [sign.merchants, "#ff6fa5"], [sign.countries, "#8fe36a"]].forEach(([n, color], i) =>
    write("count", String(n), 1.78, 0.555 - i * 0.215, color, 1, "right"));
  const top = Math.max(1, ...sign.days), x0 = 2.68, step = (W - 0.1 - x0) / 14;
  sign.days.forEach((n, i) => {
    const x = x0 + i * step + 0.006, r = x + step - 0.012, y = 0.235, t = y + Math.max(0.01, 0.45 * n / top);
    face([[x, y], [r, y], [r, t], [x, t]], 0.051, ["#ffc53a", "#ff8326", "#ff5a3c"][i % 3], 0.95);
  });
  const pack = (Type, list) => Buffer.from(new Type(list).buffer).toString("base64");
  return { verts: pack(Float32Array, verts), sizes: pack(Uint8Array, sizes), index: pack(Uint32Array, index),
    colors: pack(Uint8Array, colors), emissive: pack(Float64Array, emissive), castShadow: false };
};
