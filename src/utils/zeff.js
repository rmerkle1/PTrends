// Slater's rules: compute effective nuclear charge for the outermost electron

const AUFBAU = [
  {n:1, l:0, cap:2},
  {n:2, l:0, cap:2}, {n:2, l:1, cap:6},
  {n:3, l:0, cap:2}, {n:3, l:1, cap:6},
  {n:4, l:0, cap:2}, {n:3, l:2, cap:10},
  {n:4, l:1, cap:6},
  {n:5, l:0, cap:2}, {n:4, l:2, cap:10},
  {n:5, l:1, cap:6},
  {n:6, l:0, cap:2}, {n:4, l:3, cap:14}, {n:5, l:2, cap:10},
  {n:6, l:1, cap:6},
  {n:7, l:0, cap:2}, {n:5, l:3, cap:14}, {n:6, l:2, cap:10},
  {n:7, l:1, cap:6},
];

// Slater group index (electrons in higher-indexed groups don't shield)
const SLATER_GROUP = {
  '1,0': 0,
  '2,0': 1, '2,1': 1,
  '3,0': 2, '3,1': 2,
  '3,2': 3,
  '4,0': 4, '4,1': 4,
  '4,2': 5,
  '4,3': 6,
  '5,0': 7, '5,1': 7,
  '5,2': 8,
  '5,3': 9,
  '6,0': 10, '6,1': 10,
  '6,2': 11,
  '7,0': 12, '7,1': 12,
};

function getSG(n, l) {
  return SLATER_GROUP[`${n},${l}`] ?? 99;
}

export function getConfig(Z) {
  const config = [];
  let rem = Z;
  for (const {n, l, cap} of AUFBAU) {
    if (rem <= 0) break;
    const e = Math.min(rem, cap);
    if (e > 0) config.push({n, l, e});
    rem -= e;
  }
  return config;
}

export function computeZeff(Z) {
  const config = getConfig(Z);
  if (!config.length) return Z;

  const {n: on, l: ol} = config[config.length - 1];
  const targetSG = getSG(on, ol);

  let sigma = 0;
  for (const {n, l, e} of config) {
    const sg = getSG(n, l);
    const isTarget = n === on && l === ol;

    if (isTarget) {
      // Other electrons in the same subshell
      sigma += (e - 1) * (targetSG === 0 ? 0.30 : 0.35);
    } else if (sg > targetSG) {
      // Higher Slater group — no shielding (e.g. 4s doesn't shield 3d)
    } else if (sg === targetSG) {
      // Same Slater group, different subshell (e.g. 2s when target is 2p)
      sigma += e * 0.35;
    } else {
      // Lower Slater group
      if (ol <= 1) {
        // s/p target: (n-1) s/p electrons → 0.85; everything else → 1.00
        sigma += e * (n === on - 1 && l <= 1 ? 0.85 : 1.00);
      } else {
        // d/f target: all lower → 1.00
        sigma += e * 1.00;
      }
    }
  }

  return parseFloat((Z - sigma).toFixed(2));
}

// Returns info about the outermost subshell being filled (for electron affinity)
export function getOutermostSubshellInfo(Z) {
  const config = getConfig(Z);
  if (!config.length) return null;
  const { n, l, e } = config[config.length - 1];
  const capacity = [2, 6, 10, 14][l] ?? 2;
  return {
    n, l,
    lName: ['s', 'p', 'd', 'f'][l],
    filled: e,
    capacity,
    emptySlots: capacity - e,
  };
}
