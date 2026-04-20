// Most common ionic charge by atomic number (positive = cation, negative = anion)
const ION_CHARGES = {
  1:  1,    // H+
  2:  null, // He
  3:  1,    // Li+
  4:  2,    // Be2+
  5:  3,    // B3+
  6:  4,    // C4+
  7: -3,    // N3-
  8: -2,    // O2-
  9: -1,    // F-
  10: null, // Ne
  11: 1,    // Na+
  12: 2,    // Mg2+
  13: 3,    // Al3+
  14: 4,    // Si4+
  15: -3,   // P3-
  16: -2,   // S2-
  17: -1,   // Cl-
  18: null, // Ar
  19: 1,    // K+
  20: 2,    // Ca2+
  21: 3,    // Sc3+
  22: 4,    // Ti4+
  23: 5,    // V5+
  24: 3,    // Cr3+
  25: 2,    // Mn2+
  26: 3,    // Fe3+
  27: 2,    // Co2+
  28: 2,    // Ni2+
  29: 2,    // Cu2+
  30: 2,    // Zn2+
  31: 3,    // Ga3+
  32: 4,    // Ge4+
  33: 3,    // As3+
  34: -2,   // Se2-
  35: -1,   // Br-
  36: null, // Kr
  37: 1,    // Rb+
  38: 2,    // Sr2+
  39: 3,    // Y3+
  40: 4,    // Zr4+
  41: 5,    // Nb5+
  42: 6,    // Mo6+
  43: null, // Tc (variable)
  44: 3,    // Ru3+
  45: 3,    // Rh3+
  46: 2,    // Pd2+
  47: 1,    // Ag+
  48: 2,    // Cd2+
  49: 3,    // In3+
  50: 4,    // Sn4+
  51: 3,    // Sb3+
  52: -2,   // Te2-
  53: -1,   // I-
  54: null, // Xe
  55: 1,    // Cs+
  56: 2,    // Ba2+
  // Lanthanides: mostly 3+
  57: 3, 58: 3, 59: 3, 60: 3, 61: 3, 62: 3, 63: 3, 64: 3,
  65: 3, 66: 3, 67: 3, 68: 3, 69: 3, 70: 3, 71: 3,
  72: 4,    // Hf4+
  73: 5,    // Ta5+
  74: 6,    // W6+
  75: null, // Re (variable)
  76: 4,    // Os4+
  77: 3,    // Ir3+
  78: 4,    // Pt4+
  79: 3,    // Au3+
  80: 2,    // Hg2+
  81: 3,    // Tl3+
  82: 4,    // Pb4+
  83: 3,    // Bi3+
  84: null, // Po (variable)
  85: -1,   // At-
  86: null, // Rn
  87: 1,    // Fr+
  88: 2,    // Ra2+
  89: 3,    // Ac3+
  90: 4,    // Th4+
  91: 5,    // Pa5+
  92: 6,    // U6+
  93: 5,    // Np5+
  94: 4,    // Pu4+
  95: 3,    // Am3+
  96: 3, 97: 3, 98: 3, 99: 3, 100: 3, 101: 3, 102: 3, 103: 3,
};

export function getIonCharge(Z) {
  return ION_CHARGES[Z] ?? null;
}

// Returns the modified shells array for the ionic form of an element
export function getIonShells(element) {
  const charge = getIonCharge(element.number);
  if (charge == null || charge === 0) return element.shells;

  const shells = [...element.shells];
  const absCharge = Math.abs(charge);

  if (charge > 0) {
    // Cation: remove electrons from outermost shells inward
    let toRemove = absCharge;
    for (let i = shells.length - 1; i >= 0 && toRemove > 0; i--) {
      const removed = Math.min(shells[i], toRemove);
      shells[i] -= removed;
      toRemove -= removed;
    }
    // Trim trailing empty shells
    while (shells.length > 1 && shells[shells.length - 1] === 0) {
      shells.pop();
    }
  } else {
    // Anion: add electrons to outermost shell
    shells[shells.length - 1] += absCharge;
  }

  return shells;
}
