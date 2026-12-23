// Ilustrasi abstrak sederhana untuk proyek yang belum punya gambar.
const P = '#28122f'
const L = '#e3deed'
const range = (n) => [...Array(n).keys()]

const shapes = {
  arcs: () => range(6).map((i) => `<circle cx="200" cy="420" r="${50 + i * 48}" fill="none" stroke="${i % 2 ? L : P}" stroke-width="22"/>`),
  route: () => [`<path d="M50 400C90 130 310 380 350 100" fill="none" stroke="${P}" stroke-width="10" stroke-dasharray="4 24" stroke-linecap="round"/><circle cx="50" cy="400" r="26" fill="${P}"/><circle cx="350" cy="100" r="42" fill="${L}"/>`],
  steps: () => range(5).map((i) => `<rect x="${40 + i * 40}" y="${380 - i * 66}" width="160" height="46" rx="23" fill="${i % 2 ? L : P}"/>`),
  waves: () => range(6).map((i) => `<path d="M-60 ${170 + i * 56}q50-60 100 0t100 0 100 0 100 0 100 0" fill="none" stroke="${i % 2 ? L : P}" stroke-width="20"/>`),
  mail: () => range(4).map((i) => `<g transform="translate(${50 + i * 26} ${90 + i * 74})"><rect width="220" height="140" rx="14" fill="${i % 2 ? L : P}"/><path d="M16 22l94 66 94-66" fill="none" stroke="${i % 2 ? P : L}" stroke-width="8"/></g>`),
  grid: () => range(20).map((i) => `<rect x="${48 + (i % 4) * 78}" y="${64 + Math.floor(i / 4) * 78}" width="66" height="66" rx="${i % 3 ? 12 : 33}" fill="${i % 5 === 2 ? L : P}"/>`),
  pulse: () => [`<path d="M-10 270H110l30-70 46 190 46-270 38 150H410" fill="none" stroke="${P}" stroke-width="18" stroke-linejoin="round"/><circle cx="270" cy="270" r="26" fill="${L}"/>`],
}

export const motif = (name) =>
  `<svg viewBox="0 0 400 500" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${(shapes[name] ?? shapes.arcs)().join('')}</svg>`
