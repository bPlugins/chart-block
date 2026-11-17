export const UP = '#16a34a';
export const DOWN = '#dc2626';
export const PAD = { l: 55, r: 12, t: 16, b: 36 };

export const generateDummyData = (n = 40) => {
  const d = [];
  let p = 150;
  const now = Date.now();
  for (let i = 0; i < n; i++) {
    const o = p + (Math.random() - 0.48) * 4;
    const c = o + (Math.random() - 0.48) * 8;
    const h = Math.max(o, c) + Math.random() * 4;
    const l = Math.min(o, c) - Math.random() * 4;
    d.push({
      t: new Date(now - (n - i) * 86400000),
      o: +o.toFixed(2),
      h: +h.toFixed(2),
      l: +l.toFixed(2),
      c: +c.toFixed(2),
    });
    p = c;
  }
  return d;
};

export const getHeikinAshiData = (data, currentType) => {
  if (currentType !== 'heikinashi') return data;
  const ha = [];
  for (let i = 0; i < data.length; i++) {
    const r = data[i];
    const pc = ha[i - 1];
    const c = (r.o + r.h + r.l + r.c) / 4;
    const o = pc ? (pc.o + pc.c) / 2 : r.o;
    const h = Math.max(r.h, o, c);
    const l = Math.min(r.l, o, c);
    ha.push({
      t: r.t,
      o: +o.toFixed(2),
      h: +h.toFixed(2),
      l: +l.toFixed(2),
      c: +c.toFixed(2),
    });
  }
  return ha;
};
