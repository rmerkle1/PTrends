// Gradient stops: green (small) → teal → blue → purple → pink → yellow (large)
const STOPS = [
  [0.0, [133, 196, 65]],   // #85c441 green
  [0.2, [23,  178, 158]],  // #17b29e teal
  [0.4, [0,   173, 219]],  // #00addb blue
  [0.6, [116, 138, 197]],  // #748ac5 purple
  [0.8, [233, 23,  122]],  // #e9177a pink
  [1.0, [253, 183, 20]],   // #fdb714 yellow
];

export function scaleColor(t, alpha = 1) {
  const clamped = Math.max(0, Math.min(1, t));
  let lo = STOPS[0];
  let hi = STOPS[STOPS.length - 1];
  for (let i = 0; i < STOPS.length - 1; i++) {
    if (clamped >= STOPS[i][0] && clamped <= STOPS[i + 1][0]) {
      lo = STOPS[i];
      hi = STOPS[i + 1];
      break;
    }
  }
  const seg = hi[0] - lo[0];
  const f = seg > 0 ? (clamped - lo[0]) / seg : 0;
  const r = Math.round(lo[1][0] + (hi[1][0] - lo[1][0]) * f);
  const g = Math.round(lo[1][1] + (hi[1][1] - lo[1][1]) * f);
  const b = Math.round(lo[1][2] + (hi[1][2] - lo[1][2]) * f);
  return alpha < 1 ? `rgba(${r},${g},${b},${alpha})` : `rgb(${r},${g},${b})`;
}

export const GRADIENT_CSS =
  'linear-gradient(to right, #85c441, #17b29e, #00addb, #748ac5, #e9177a, #fdb714)';
