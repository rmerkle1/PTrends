const elements = [
  {
    number: 1, symbol: 'H', name: 'Hydrogen', mass: 1.008,
    period: 1, group: 1, category: 'nonmetal',
    atomicRadius: 53, ionicRadius: 0.001, ionizationEnergy: 1312,
    electronAffinity: 72.8, electronegativity: 2.20,
    shells: [1]
  },
  {
    number: 2, symbol: 'He', name: 'Helium', mass: 4.003,
    period: 1, group: 18, category: 'noble-gas',
    atomicRadius: 31, ionicRadius: null, ionizationEnergy: 2372,
    electronAffinity: null, electronegativity: null,
    shells: [2]
  },
  {
    number: 3, symbol: 'Li', name: 'Lithium', mass: 6.941,
    period: 2, group: 1, category: 'alkali-metal',
    atomicRadius: 167, ionicRadius: 76, ionizationEnergy: 520,
    electronAffinity: 59.6, electronegativity: 0.98,
    shells: [2, 1]
  },
  {
    number: 4, symbol: 'Be', name: 'Beryllium', mass: 9.012,
    period: 2, group: 2, category: 'alkaline-earth',
    atomicRadius: 112, ionicRadius: 45, ionizationEnergy: 900,
    electronAffinity: null, electronegativity: 1.57,
    shells: [2, 2]
  },
  {
    number: 5, symbol: 'B', name: 'Boron', mass: 10.81,
    period: 2, group: 13, category: 'metalloid',
    atomicRadius: 87, ionicRadius: 27, ionizationEnergy: 801,
    electronAffinity: 26.7, electronegativity: 2.04,
    shells: [2, 3]
  },
  {
    number: 6, symbol: 'C', name: 'Carbon', mass: 12.01,
    period: 2, group: 14, category: 'nonmetal',
    atomicRadius: 67, ionicRadius: 15, ionizationEnergy: 1086,
    electronAffinity: 121.8, electronegativity: 2.55,
    shells: [2, 4]
  },
  {
    number: 7, symbol: 'N', name: 'Nitrogen', mass: 14.01,
    period: 2, group: 15, category: 'nonmetal',
    atomicRadius: 56, ionicRadius: 146, ionizationEnergy: 1402,
    electronAffinity: null, electronegativity: 3.04,
    shells: [2, 5]
  },
  {
    number: 8, symbol: 'O', name: 'Oxygen', mass: 16.00,
    period: 2, group: 16, category: 'nonmetal',
    atomicRadius: 48, ionicRadius: 140, ionizationEnergy: 1314,
    electronAffinity: 140.0, electronegativity: 3.44,
    shells: [2, 6]
  },
  {
    number: 9, symbol: 'F', name: 'Fluorine', mass: 19.00,
    period: 2, group: 17, category: 'halogen',
    atomicRadius: 42, ionicRadius: 133, ionizationEnergy: 1681,
    electronAffinity: 328.2, electronegativity: 3.98,
    shells: [2, 7]
  },
  {
    number: 10, symbol: 'Ne', name: 'Neon', mass: 20.18,
    period: 2, group: 18, category: 'noble-gas',
    atomicRadius: 38, ionicRadius: null, ionizationEnergy: 2081,
    electronAffinity: null, electronegativity: null,
    shells: [2, 8]
  },
  {
    number: 11, symbol: 'Na', name: 'Sodium', mass: 22.99,
    period: 3, group: 1, category: 'alkali-metal',
    atomicRadius: 190, ionicRadius: 102, ionizationEnergy: 496,
    electronAffinity: 52.8, electronegativity: 0.93,
    shells: [2, 8, 1]
  },
  {
    number: 12, symbol: 'Mg', name: 'Magnesium', mass: 24.31,
    period: 3, group: 2, category: 'alkaline-earth',
    atomicRadius: 145, ionicRadius: 72, ionizationEnergy: 738,
    electronAffinity: null, electronegativity: 1.31,
    shells: [2, 8, 2]
  },
  {
    number: 13, symbol: 'Al', name: 'Aluminum', mass: 26.98,
    period: 3, group: 13, category: 'post-transition-metal',
    atomicRadius: 118, ionicRadius: 53, ionizationEnergy: 577,
    electronAffinity: 41.8, electronegativity: 1.61,
    shells: [2, 8, 3]
  },
  {
    number: 14, symbol: 'Si', name: 'Silicon', mass: 28.09,
    period: 3, group: 14, category: 'metalloid',
    atomicRadius: 111, ionicRadius: 40, ionizationEnergy: 786,
    electronAffinity: 134.1, electronegativity: 1.90,
    shells: [2, 8, 4]
  },
  {
    number: 15, symbol: 'P', name: 'Phosphorus', mass: 30.97,
    period: 3, group: 15, category: 'nonmetal',
    atomicRadius: 98, ionicRadius: 212, ionizationEnergy: 1012,
    electronAffinity: 72.0, electronegativity: 2.19,
    shells: [2, 8, 5]
  },
  {
    number: 16, symbol: 'S', name: 'Sulfur', mass: 32.07,
    period: 3, group: 16, category: 'nonmetal',
    atomicRadius: 88, ionicRadius: 184, ionizationEnergy: 1000,
    electronAffinity: 200.4, electronegativity: 2.58,
    shells: [2, 8, 6]
  },
  {
    number: 17, symbol: 'Cl', name: 'Chlorine', mass: 35.45,
    period: 3, group: 17, category: 'halogen',
    atomicRadius: 79, ionicRadius: 181, ionizationEnergy: 1251,
    electronAffinity: 349.0, electronegativity: 3.16,
    shells: [2, 8, 7]
  },
  {
    number: 18, symbol: 'Ar', name: 'Argon', mass: 39.95,
    period: 3, group: 18, category: 'noble-gas',
    atomicRadius: 71, ionicRadius: null, ionizationEnergy: 1521,
    electronAffinity: null, electronegativity: null,
    shells: [2, 8, 8]
  },
  {
    number: 19, symbol: 'K', name: 'Potassium', mass: 39.10,
    period: 4, group: 1, category: 'alkali-metal',
    atomicRadius: 243, ionicRadius: 138, ionizationEnergy: 419,
    electronAffinity: 48.4, electronegativity: 0.82,
    shells: [2, 8, 8, 1]
  },
  {
    number: 20, symbol: 'Ca', name: 'Calcium', mass: 40.08,
    period: 4, group: 2, category: 'alkaline-earth',
    atomicRadius: 194, ionicRadius: 100, ionizationEnergy: 590,
    electronAffinity: 2.4, electronegativity: 1.00,
    shells: [2, 8, 8, 2]
  },
  {
    number: 21, symbol: 'Sc', name: 'Scandium', mass: 44.96,
    period: 4, group: 3, category: 'transition-metal',
    atomicRadius: 184, ionicRadius: 74, ionizationEnergy: 633,
    electronAffinity: 18.1, electronegativity: 1.36,
    shells: [2, 8, 9, 2]
  },
  {
    number: 22, symbol: 'Ti', name: 'Titanium', mass: 47.87,
    period: 4, group: 4, category: 'transition-metal',
    atomicRadius: 176, ionicRadius: 60, ionizationEnergy: 658,
    electronAffinity: 7.6, electronegativity: 1.54,
    shells: [2, 8, 10, 2]
  },
  {
    number: 23, symbol: 'V', name: 'Vanadium', mass: 50.94,
    period: 4, group: 5, category: 'transition-metal',
    atomicRadius: 171, ionicRadius: 59, ionizationEnergy: 650,
    electronAffinity: 50.7, electronegativity: 1.63,
    shells: [2, 8, 11, 2]
  },
  {
    number: 24, symbol: 'Cr', name: 'Chromium', mass: 52.00,
    period: 4, group: 6, category: 'transition-metal',
    atomicRadius: 166, ionicRadius: 63, ionizationEnergy: 653,
    electronAffinity: 64.3, electronegativity: 1.66,
    shells: [2, 8, 13, 1]
  },
  {
    number: 25, symbol: 'Mn', name: 'Manganese', mass: 54.94,
    period: 4, group: 7, category: 'transition-metal',
    atomicRadius: 161, ionicRadius: 83, ionizationEnergy: 717,
    electronAffinity: null, electronegativity: 1.55,
    shells: [2, 8, 13, 2]
  },
  {
    number: 26, symbol: 'Fe', name: 'Iron', mass: 55.85,
    period: 4, group: 8, category: 'transition-metal',
    atomicRadius: 156, ionicRadius: 78, ionizationEnergy: 762,
    electronAffinity: 15.7, electronegativity: 1.83,
    shells: [2, 8, 14, 2]
  },
  {
    number: 27, symbol: 'Co', name: 'Cobalt', mass: 58.93,
    period: 4, group: 9, category: 'transition-metal',
    atomicRadius: 152, ionicRadius: 74, ionizationEnergy: 760,
    electronAffinity: 63.9, electronegativity: 1.88,
    shells: [2, 8, 15, 2]
  },
  {
    number: 28, symbol: 'Ni', name: 'Nickel', mass: 58.69,
    period: 4, group: 10, category: 'transition-metal',
    atomicRadius: 149, ionicRadius: 69, ionizationEnergy: 737,
    electronAffinity: 112.0, electronegativity: 1.91,
    shells: [2, 8, 16, 2]
  },
  {
    number: 29, symbol: 'Cu', name: 'Copper', mass: 63.55,
    period: 4, group: 11, category: 'transition-metal',
    atomicRadius: 145, ionicRadius: 73, ionizationEnergy: 745,
    electronAffinity: 119.0, electronegativity: 1.90,
    shells: [2, 8, 18, 1]
  },
  {
    number: 30, symbol: 'Zn', name: 'Zinc', mass: 65.38,
    period: 4, group: 12, category: 'transition-metal',
    atomicRadius: 142, ionicRadius: 74, ionizationEnergy: 906,
    electronAffinity: null, electronegativity: 1.65,
    shells: [2, 8, 18, 2]
  },
  {
    number: 31, symbol: 'Ga', name: 'Gallium', mass: 69.72,
    period: 4, group: 13, category: 'post-transition-metal',
    atomicRadius: 136, ionicRadius: 62, ionizationEnergy: 579,
    electronAffinity: 28.9, electronegativity: 1.81,
    shells: [2, 8, 18, 3]
  },
  {
    number: 32, symbol: 'Ge', name: 'Germanium', mass: 72.63,
    period: 4, group: 14, category: 'metalloid',
    atomicRadius: 125, ionicRadius: 53, ionizationEnergy: 762,
    electronAffinity: 119.0, electronegativity: 2.01,
    shells: [2, 8, 18, 4]
  },
  {
    number: 33, symbol: 'As', name: 'Arsenic', mass: 74.92,
    period: 4, group: 15, category: 'metalloid',
    atomicRadius: 114, ionicRadius: 46, ionizationEnergy: 947,
    electronAffinity: 78.0, electronegativity: 2.18,
    shells: [2, 8, 18, 5]
  },
  {
    number: 34, symbol: 'Se', name: 'Selenium', mass: 78.97,
    period: 4, group: 16, category: 'nonmetal',
    atomicRadius: 103, ionicRadius: 198, ionizationEnergy: 941,
    electronAffinity: 195.1, electronegativity: 2.55,
    shells: [2, 8, 18, 6]
  },
  {
    number: 35, symbol: 'Br', name: 'Bromine', mass: 79.90,
    period: 4, group: 17, category: 'halogen',
    atomicRadius: 94, ionicRadius: 196, ionizationEnergy: 1140,
    electronAffinity: 324.6, electronegativity: 2.96,
    shells: [2, 8, 18, 7]
  },
  {
    number: 36, symbol: 'Kr', name: 'Krypton', mass: 83.80,
    period: 4, group: 18, category: 'noble-gas',
    atomicRadius: 88, ionicRadius: null, ionizationEnergy: 1351,
    electronAffinity: null, electronegativity: 3.00,
    shells: [2, 8, 18, 8]
  },
  {
    number: 37, symbol: 'Rb', name: 'Rubidium', mass: 85.47,
    period: 5, group: 1, category: 'alkali-metal',
    atomicRadius: 265, ionicRadius: 152, ionizationEnergy: 403,
    electronAffinity: 46.9, electronegativity: 0.82,
    shells: [2, 8, 18, 8, 1]
  },
  {
    number: 38, symbol: 'Sr', name: 'Strontium', mass: 87.62,
    period: 5, group: 2, category: 'alkaline-earth',
    atomicRadius: 219, ionicRadius: 118, ionizationEnergy: 550,
    electronAffinity: 5.0, electronegativity: 0.95,
    shells: [2, 8, 18, 8, 2]
  },
  {
    number: 39, symbol: 'Y', name: 'Yttrium', mass: 88.91,
    period: 5, group: 3, category: 'transition-metal',
    atomicRadius: 212, ionicRadius: 90, ionizationEnergy: 600,
    electronAffinity: 29.6, electronegativity: 1.22,
    shells: [2, 8, 18, 9, 2]
  },
  {
    number: 40, symbol: 'Zr', name: 'Zirconium', mass: 91.22,
    period: 5, group: 4, category: 'transition-metal',
    atomicRadius: 206, ionicRadius: 72, ionizationEnergy: 640,
    electronAffinity: 41.1, electronegativity: 1.33,
    shells: [2, 8, 18, 10, 2]
  },
  {
    number: 41, symbol: 'Nb', name: 'Niobium', mass: 92.91,
    period: 5, group: 5, category: 'transition-metal',
    atomicRadius: 198, ionicRadius: 64, ionizationEnergy: 652,
    electronAffinity: 86.1, electronegativity: 1.60,
    shells: [2, 8, 18, 12, 1]
  },
  {
    number: 42, symbol: 'Mo', name: 'Molybdenum', mass: 95.95,
    period: 5, group: 6, category: 'transition-metal',
    atomicRadius: 190, ionicRadius: 59, ionizationEnergy: 684,
    electronAffinity: 71.9, electronegativity: 2.16,
    shells: [2, 8, 18, 13, 1]
  },
  {
    number: 43, symbol: 'Tc', name: 'Technetium', mass: 97.00,
    period: 5, group: 7, category: 'transition-metal',
    atomicRadius: 183, ionicRadius: 56, ionizationEnergy: 702,
    electronAffinity: 53.0, electronegativity: 1.90,
    shells: [2, 8, 18, 13, 2]
  },
  {
    number: 44, symbol: 'Ru', name: 'Ruthenium', mass: 101.1,
    period: 5, group: 8, category: 'transition-metal',
    atomicRadius: 178, ionicRadius: 68, ionizationEnergy: 710,
    electronAffinity: 101.3, electronegativity: 2.20,
    shells: [2, 8, 18, 15, 1]
  },
  {
    number: 45, symbol: 'Rh', name: 'Rhodium', mass: 102.9,
    period: 5, group: 9, category: 'transition-metal',
    atomicRadius: 173, ionicRadius: 66, ionizationEnergy: 720,
    electronAffinity: 109.7, electronegativity: 2.28,
    shells: [2, 8, 18, 16, 1]
  },
  {
    number: 46, symbol: 'Pd', name: 'Palladium', mass: 106.4,
    period: 5, group: 10, category: 'transition-metal',
    atomicRadius: 169, ionicRadius: 86, ionizationEnergy: 805,
    electronAffinity: 54.2, electronegativity: 2.20,
    shells: [2, 8, 18, 18]
  },
  {
    number: 47, symbol: 'Ag', name: 'Silver', mass: 107.9,
    period: 5, group: 11, category: 'transition-metal',
    atomicRadius: 165, ionicRadius: 115, ionizationEnergy: 731,
    electronAffinity: 125.6, electronegativity: 1.93,
    shells: [2, 8, 18, 18, 1]
  },
  {
    number: 48, symbol: 'Cd', name: 'Cadmium', mass: 112.4,
    period: 5, group: 12, category: 'transition-metal',
    atomicRadius: 161, ionicRadius: 95, ionizationEnergy: 868,
    electronAffinity: null, electronegativity: 1.69,
    shells: [2, 8, 18, 18, 2]
  },
  {
    number: 49, symbol: 'In', name: 'Indium', mass: 114.8,
    period: 5, group: 13, category: 'post-transition-metal',
    atomicRadius: 156, ionicRadius: 80, ionizationEnergy: 558,
    electronAffinity: 28.9, electronegativity: 1.78,
    shells: [2, 8, 18, 18, 3]
  },
  {
    number: 50, symbol: 'Sn', name: 'Tin', mass: 118.7,
    period: 5, group: 14, category: 'post-transition-metal',
    atomicRadius: 145, ionicRadius: 69, ionizationEnergy: 709,
    electronAffinity: 107.3, electronegativity: 1.96,
    shells: [2, 8, 18, 18, 4]
  },
  {
    number: 51, symbol: 'Sb', name: 'Antimony', mass: 121.8,
    period: 5, group: 15, category: 'metalloid',
    atomicRadius: 133, ionicRadius: 76, ionizationEnergy: 834,
    electronAffinity: 101.1, electronegativity: 2.05,
    shells: [2, 8, 18, 18, 5]
  },
  {
    number: 52, symbol: 'Te', name: 'Tellurium', mass: 127.6,
    period: 5, group: 16, category: 'metalloid',
    atomicRadius: 123, ionicRadius: 221, ionizationEnergy: 869,
    electronAffinity: 190.2, electronegativity: 2.10,
    shells: [2, 8, 18, 18, 6]
  },
  {
    number: 53, symbol: 'I', name: 'Iodine', mass: 126.9,
    period: 5, group: 17, category: 'halogen',
    atomicRadius: 115, ionicRadius: 220, ionizationEnergy: 1008,
    electronAffinity: 295.2, electronegativity: 2.66,
    shells: [2, 8, 18, 18, 7]
  },
  {
    number: 54, symbol: 'Xe', name: 'Xenon', mass: 131.3,
    period: 5, group: 18, category: 'noble-gas',
    atomicRadius: 108, ionicRadius: null, ionizationEnergy: 1170,
    electronAffinity: null, electronegativity: 2.60,
    shells: [2, 8, 18, 18, 8]
  },
  {
    number: 55, symbol: 'Cs', name: 'Cesium', mass: 132.9,
    period: 6, group: 1, category: 'alkali-metal',
    atomicRadius: 298, ionicRadius: 167, ionizationEnergy: 376,
    electronAffinity: 45.5, electronegativity: 0.79,
    shells: [2, 8, 18, 18, 8, 1]
  },
  {
    number: 56, symbol: 'Ba', name: 'Barium', mass: 137.3,
    period: 6, group: 2, category: 'alkaline-earth',
    atomicRadius: 253, ionicRadius: 135, ionizationEnergy: 503,
    electronAffinity: 13.9, electronegativity: 0.89,
    shells: [2, 8, 18, 18, 8, 2]
  },
  {
    number: 57, symbol: 'La', name: 'Lanthanum', mass: 138.9,
    period: 6, group: null, category: 'lanthanide', lanthanide: true,
    atomicRadius: 195, ionicRadius: 103, ionizationEnergy: 538,
    electronAffinity: 48.3, electronegativity: 1.10,
    shells: [2, 8, 18, 18, 9, 2]
  },
  {
    number: 58, symbol: 'Ce', name: 'Cerium', mass: 140.1,
    period: 6, group: null, category: 'lanthanide', lanthanide: true,
    atomicRadius: 185, ionicRadius: 101, ionizationEnergy: 534,
    electronAffinity: 50.0, electronegativity: 1.12,
    shells: [2, 8, 18, 19, 9, 2]
  },
  {
    number: 59, symbol: 'Pr', name: 'Praseodymium', mass: 140.9,
    period: 6, group: null, category: 'lanthanide', lanthanide: true,
    atomicRadius: 185, ionicRadius: 99, ionizationEnergy: 527,
    electronAffinity: 50.0, electronegativity: 1.13,
    shells: [2, 8, 18, 21, 8, 2]
  },
  {
    number: 60, symbol: 'Nd', name: 'Neodymium', mass: 144.2,
    period: 6, group: null, category: 'lanthanide', lanthanide: true,
    atomicRadius: 185, ionicRadius: 98, ionizationEnergy: 533,
    electronAffinity: 50.0, electronegativity: 1.14,
    shells: [2, 8, 18, 22, 8, 2]
  },
  {
    number: 61, symbol: 'Pm', name: 'Promethium', mass: 145.0,
    period: 6, group: null, category: 'lanthanide', lanthanide: true,
    atomicRadius: 185, ionicRadius: 97, ionizationEnergy: 540,
    electronAffinity: 50.0, electronegativity: null,
    shells: [2, 8, 18, 23, 8, 2]
  },
  {
    number: 62, symbol: 'Sm', name: 'Samarium', mass: 150.4,
    period: 6, group: null, category: 'lanthanide', lanthanide: true,
    atomicRadius: 185, ionicRadius: 96, ionizationEnergy: 545,
    electronAffinity: 50.0, electronegativity: 1.17,
    shells: [2, 8, 18, 24, 8, 2]
  },
  {
    number: 63, symbol: 'Eu', name: 'Europium', mass: 152.0,
    period: 6, group: null, category: 'lanthanide', lanthanide: true,
    atomicRadius: 185, ionicRadius: 95, ionizationEnergy: 547,
    electronAffinity: 50.0, electronegativity: null,
    shells: [2, 8, 18, 25, 8, 2]
  },
  {
    number: 64, symbol: 'Gd', name: 'Gadolinium', mass: 157.3,
    period: 6, group: null, category: 'lanthanide', lanthanide: true,
    atomicRadius: 180, ionicRadius: 94, ionizationEnergy: 593,
    electronAffinity: 50.0, electronegativity: 1.20,
    shells: [2, 8, 18, 25, 9, 2]
  },
  {
    number: 65, symbol: 'Tb', name: 'Terbium', mass: 158.9,
    period: 6, group: null, category: 'lanthanide', lanthanide: true,
    atomicRadius: 175, ionicRadius: 92, ionizationEnergy: 565,
    electronAffinity: 50.0, electronegativity: null,
    shells: [2, 8, 18, 27, 8, 2]
  },
  {
    number: 66, symbol: 'Dy', name: 'Dysprosium', mass: 162.5,
    period: 6, group: null, category: 'lanthanide', lanthanide: true,
    atomicRadius: 175, ionicRadius: 91, ionizationEnergy: 572,
    electronAffinity: 50.0, electronegativity: 1.22,
    shells: [2, 8, 18, 28, 8, 2]
  },
  {
    number: 67, symbol: 'Ho', name: 'Holmium', mass: 164.9,
    period: 6, group: null, category: 'lanthanide', lanthanide: true,
    atomicRadius: 175, ionicRadius: 90, ionizationEnergy: 581,
    electronAffinity: 50.0, electronegativity: 1.23,
    shells: [2, 8, 18, 29, 8, 2]
  },
  {
    number: 68, symbol: 'Er', name: 'Erbium', mass: 167.3,
    period: 6, group: null, category: 'lanthanide', lanthanide: true,
    atomicRadius: 175, ionicRadius: 89, ionizationEnergy: 589,
    electronAffinity: 50.0, electronegativity: 1.24,
    shells: [2, 8, 18, 30, 8, 2]
  },
  {
    number: 69, symbol: 'Tm', name: 'Thulium', mass: 168.9,
    period: 6, group: null, category: 'lanthanide', lanthanide: true,
    atomicRadius: 175, ionicRadius: 88, ionizationEnergy: 597,
    electronAffinity: 50.0, electronegativity: 1.25,
    shells: [2, 8, 18, 31, 8, 2]
  },
  {
    number: 70, symbol: 'Yb', name: 'Ytterbium', mass: 173.0,
    period: 6, group: null, category: 'lanthanide', lanthanide: true,
    atomicRadius: 175, ionicRadius: 87, ionizationEnergy: 603,
    electronAffinity: null, electronegativity: null,
    shells: [2, 8, 18, 32, 8, 2]
  },
  {
    number: 71, symbol: 'Lu', name: 'Lutetium', mass: 175.0,
    period: 6, group: null, category: 'lanthanide', lanthanide: true,
    atomicRadius: 175, ionicRadius: 86, ionizationEnergy: 524,
    electronAffinity: 50.0, electronegativity: 1.27,
    shells: [2, 8, 18, 32, 9, 2]
  },
  {
    number: 72, symbol: 'Hf', name: 'Hafnium', mass: 178.5,
    period: 6, group: 4, category: 'transition-metal',
    atomicRadius: 208, ionicRadius: 71, ionizationEnergy: 659,
    electronAffinity: null, electronegativity: 1.30,
    shells: [2, 8, 18, 32, 10, 2]
  },
  {
    number: 73, symbol: 'Ta', name: 'Tantalum', mass: 180.9,
    period: 6, group: 5, category: 'transition-metal',
    atomicRadius: 200, ionicRadius: 64, ionizationEnergy: 761,
    electronAffinity: 31.0, electronegativity: 1.50,
    shells: [2, 8, 18, 32, 11, 2]
  },
  {
    number: 74, symbol: 'W', name: 'Tungsten', mass: 183.8,
    period: 6, group: 6, category: 'transition-metal',
    atomicRadius: 193, ionicRadius: 60, ionizationEnergy: 770,
    electronAffinity: 78.6, electronegativity: 2.36,
    shells: [2, 8, 18, 32, 12, 2]
  },
  {
    number: 75, symbol: 'Re', name: 'Rhenium', mass: 186.2,
    period: 6, group: 7, category: 'transition-metal',
    atomicRadius: 188, ionicRadius: 53, ionizationEnergy: 760,
    electronAffinity: 14.5, electronegativity: 1.90,
    shells: [2, 8, 18, 32, 13, 2]
  },
  {
    number: 76, symbol: 'Os', name: 'Osmium', mass: 190.2,
    period: 6, group: 8, category: 'transition-metal',
    atomicRadius: 185, ionicRadius: 63, ionizationEnergy: 840,
    electronAffinity: 106.1, electronegativity: 2.20,
    shells: [2, 8, 18, 32, 14, 2]
  },
  {
    number: 77, symbol: 'Ir', name: 'Iridium', mass: 192.2,
    period: 6, group: 9, category: 'transition-metal',
    atomicRadius: 180, ionicRadius: 63, ionizationEnergy: 880,
    electronAffinity: 151.0, electronegativity: 2.20,
    shells: [2, 8, 18, 32, 15, 2]
  },
  {
    number: 78, symbol: 'Pt', name: 'Platinum', mass: 195.1,
    period: 6, group: 10, category: 'transition-metal',
    atomicRadius: 177, ionicRadius: 63, ionizationEnergy: 870,
    electronAffinity: 205.3, electronegativity: 2.28,
    shells: [2, 8, 18, 32, 17, 1]
  },
  {
    number: 79, symbol: 'Au', name: 'Gold', mass: 197.0,
    period: 6, group: 11, category: 'transition-metal',
    atomicRadius: 174, ionicRadius: 137, ionizationEnergy: 890,
    electronAffinity: 222.8, electronegativity: 2.54,
    shells: [2, 8, 18, 32, 18, 1]
  },
  {
    number: 80, symbol: 'Hg', name: 'Mercury', mass: 200.6,
    period: 6, group: 12, category: 'transition-metal',
    atomicRadius: 171, ionicRadius: 102, ionizationEnergy: 1007,
    electronAffinity: null, electronegativity: 2.00,
    shells: [2, 8, 18, 32, 18, 2]
  },
  {
    number: 81, symbol: 'Tl', name: 'Thallium', mass: 204.4,
    period: 6, group: 13, category: 'post-transition-metal',
    atomicRadius: 156, ionicRadius: 150, ionizationEnergy: 589,
    electronAffinity: 19.2, electronegativity: 1.62,
    shells: [2, 8, 18, 32, 18, 3]
  },
  {
    number: 82, symbol: 'Pb', name: 'Lead', mass: 207.2,
    period: 6, group: 14, category: 'post-transition-metal',
    atomicRadius: 154, ionicRadius: 119, ionizationEnergy: 716,
    electronAffinity: 35.1, electronegativity: 2.33,
    shells: [2, 8, 18, 32, 18, 4]
  },
  {
    number: 83, symbol: 'Bi', name: 'Bismuth', mass: 209.0,
    period: 6, group: 15, category: 'post-transition-metal',
    atomicRadius: 143, ionicRadius: 103, ionizationEnergy: 703,
    electronAffinity: 91.2, electronegativity: 2.02,
    shells: [2, 8, 18, 32, 18, 5]
  },
  {
    number: 84, symbol: 'Po', name: 'Polonium', mass: 209.0,
    period: 6, group: 16, category: 'post-transition-metal',
    atomicRadius: 135, ionicRadius: 94, ionizationEnergy: 812,
    electronAffinity: 136.0, electronegativity: 2.00,
    shells: [2, 8, 18, 32, 18, 6]
  },
  {
    number: 85, symbol: 'At', name: 'Astatine', mass: 210.0,
    period: 6, group: 17, category: 'halogen',
    atomicRadius: 127, ionicRadius: null, ionizationEnergy: 920,
    electronAffinity: 270.0, electronegativity: 2.20,
    shells: [2, 8, 18, 32, 18, 7]
  },
  {
    number: 86, symbol: 'Rn', name: 'Radon', mass: 222.0,
    period: 6, group: 18, category: 'noble-gas',
    atomicRadius: 120, ionicRadius: null, ionizationEnergy: 1037,
    electronAffinity: null, electronegativity: null,
    shells: [2, 8, 18, 32, 18, 8]
  },
  {
    number: 87, symbol: 'Fr', name: 'Francium', mass: 223.0,
    period: 7, group: 1, category: 'alkali-metal',
    atomicRadius: 348, ionicRadius: 194, ionizationEnergy: 380,
    electronAffinity: null, electronegativity: 0.70,
    shells: [2, 8, 18, 32, 18, 8, 1]
  },
  {
    number: 88, symbol: 'Ra', name: 'Radium', mass: 226.0,
    period: 7, group: 2, category: 'alkaline-earth',
    atomicRadius: 283, ionicRadius: 148, ionizationEnergy: 509,
    electronAffinity: null, electronegativity: 0.90,
    shells: [2, 8, 18, 32, 18, 8, 2]
  },
  {
    number: 89, symbol: 'Ac', name: 'Actinium', mass: 227.0,
    period: 7, group: null, category: 'actinide', actinide: true,
    atomicRadius: 195, ionicRadius: 112, ionizationEnergy: 499,
    electronAffinity: null, electronegativity: 1.10,
    shells: [2, 8, 18, 32, 18, 9, 2]
  },
  {
    number: 90, symbol: 'Th', name: 'Thorium', mass: 232.0,
    period: 7, group: null, category: 'actinide', actinide: true,
    atomicRadius: 180, ionicRadius: 94, ionizationEnergy: 587,
    electronAffinity: null, electronegativity: 1.30,
    shells: [2, 8, 18, 32, 18, 10, 2]
  },
  {
    number: 91, symbol: 'Pa', name: 'Protactinium', mass: 231.0,
    period: 7, group: null, category: 'actinide', actinide: true,
    atomicRadius: 180, ionicRadius: 90, ionizationEnergy: 568,
    electronAffinity: null, electronegativity: 1.50,
    shells: [2, 8, 18, 32, 20, 9, 2]
  },
  {
    number: 92, symbol: 'U', name: 'Uranium', mass: 238.0,
    period: 7, group: null, category: 'actinide', actinide: true,
    atomicRadius: 175, ionicRadius: 87, ionizationEnergy: 598,
    electronAffinity: null, electronegativity: 1.38,
    shells: [2, 8, 18, 32, 21, 9, 2]
  },
  {
    number: 93, symbol: 'Np', name: 'Neptunium', mass: 237.0,
    period: 7, group: null, category: 'actinide', actinide: true,
    atomicRadius: 175, ionicRadius: 85, ionizationEnergy: 605,
    electronAffinity: null, electronegativity: 1.36,
    shells: [2, 8, 18, 32, 22, 9, 2]
  },
  {
    number: 94, symbol: 'Pu', name: 'Plutonium', mass: 244.0,
    period: 7, group: null, category: 'actinide', actinide: true,
    atomicRadius: 175, ionicRadius: 85, ionizationEnergy: 585,
    electronAffinity: null, electronegativity: 1.28,
    shells: [2, 8, 18, 32, 24, 8, 2]
  },
  {
    number: 95, symbol: 'Am', name: 'Americium', mass: 243.0,
    period: 7, group: null, category: 'actinide', actinide: true,
    atomicRadius: 175, ionicRadius: 85, ionizationEnergy: 578,
    electronAffinity: null, electronegativity: 1.30,
    shells: [2, 8, 18, 32, 25, 8, 2]
  },
  {
    number: 96, symbol: 'Cm', name: 'Curium', mass: 247.0,
    period: 7, group: null, category: 'actinide', actinide: true,
    atomicRadius: 176, ionicRadius: 85, ionizationEnergy: 581,
    electronAffinity: null, electronegativity: 1.30,
    shells: [2, 8, 18, 32, 25, 9, 2]
  },
  {
    number: 97, symbol: 'Bk', name: 'Berkelium', mass: 247.0,
    period: 7, group: null, category: 'actinide', actinide: true,
    atomicRadius: null, ionicRadius: null, ionizationEnergy: 601,
    electronAffinity: null, electronegativity: 1.30,
    shells: [2, 8, 18, 32, 27, 8, 2]
  },
  {
    number: 98, symbol: 'Cf', name: 'Californium', mass: 251.0,
    period: 7, group: null, category: 'actinide', actinide: true,
    atomicRadius: null, ionicRadius: null, ionizationEnergy: 608,
    electronAffinity: null, electronegativity: 1.30,
    shells: [2, 8, 18, 32, 28, 8, 2]
  },
  {
    number: 99, symbol: 'Es', name: 'Einsteinium', mass: 252.0,
    period: 7, group: null, category: 'actinide', actinide: true,
    atomicRadius: null, ionicRadius: null, ionizationEnergy: 619,
    electronAffinity: null, electronegativity: 1.30,
    shells: [2, 8, 18, 32, 29, 8, 2]
  },
  {
    number: 100, symbol: 'Fm', name: 'Fermium', mass: 257.0,
    period: 7, group: null, category: 'actinide', actinide: true,
    atomicRadius: null, ionicRadius: null, ionizationEnergy: 627,
    electronAffinity: null, electronegativity: 1.30,
    shells: [2, 8, 18, 32, 30, 8, 2]
  },
  {
    number: 101, symbol: 'Md', name: 'Mendelevium', mass: 258.0,
    period: 7, group: null, category: 'actinide', actinide: true,
    atomicRadius: null, ionicRadius: null, ionizationEnergy: 635,
    electronAffinity: null, electronegativity: 1.30,
    shells: [2, 8, 18, 32, 31, 8, 2]
  },
  {
    number: 102, symbol: 'No', name: 'Nobelium', mass: 259.0,
    period: 7, group: null, category: 'actinide', actinide: true,
    atomicRadius: null, ionicRadius: null, ionizationEnergy: 642,
    electronAffinity: null, electronegativity: 1.30,
    shells: [2, 8, 18, 32, 32, 8, 2]
  },
  {
    number: 103, symbol: 'Lr', name: 'Lawrencium', mass: 266.0,
    period: 7, group: null, category: 'actinide', actinide: true,
    atomicRadius: null, ionicRadius: null, ionizationEnergy: 479,
    electronAffinity: null, electronegativity: null,
    shells: [2, 8, 18, 32, 32, 8, 3]
  },
  {
    number: 104, symbol: 'Rf', name: 'Rutherfordium', mass: 267.0,
    period: 7, group: 4, category: 'transition-metal',
    atomicRadius: null, ionicRadius: null, ionizationEnergy: null,
    electronAffinity: null, electronegativity: null,
    shells: [2, 8, 18, 32, 32, 10, 2]
  },
  {
    number: 105, symbol: 'Db', name: 'Dubnium', mass: 268.0,
    period: 7, group: 5, category: 'transition-metal',
    atomicRadius: null, ionicRadius: null, ionizationEnergy: null,
    electronAffinity: null, electronegativity: null,
    shells: [2, 8, 18, 32, 32, 11, 2]
  },
  {
    number: 106, symbol: 'Sg', name: 'Seaborgium', mass: 269.0,
    period: 7, group: 6, category: 'transition-metal',
    atomicRadius: null, ionicRadius: null, ionizationEnergy: null,
    electronAffinity: null, electronegativity: null,
    shells: [2, 8, 18, 32, 32, 12, 2]
  },
  {
    number: 107, symbol: 'Bh', name: 'Bohrium', mass: 270.0,
    period: 7, group: 7, category: 'transition-metal',
    atomicRadius: null, ionicRadius: null, ionizationEnergy: null,
    electronAffinity: null, electronegativity: null,
    shells: [2, 8, 18, 32, 32, 13, 2]
  },
  {
    number: 108, symbol: 'Hs', name: 'Hassium', mass: 277.0,
    period: 7, group: 8, category: 'transition-metal',
    atomicRadius: null, ionicRadius: null, ionizationEnergy: null,
    electronAffinity: null, electronegativity: null,
    shells: [2, 8, 18, 32, 32, 14, 2]
  },
  {
    number: 109, symbol: 'Mt', name: 'Meitnerium', mass: 278.0,
    period: 7, group: 9, category: 'transition-metal',
    atomicRadius: null, ionicRadius: null, ionizationEnergy: null,
    electronAffinity: null, electronegativity: null,
    shells: [2, 8, 18, 32, 32, 15, 2]
  },
  {
    number: 110, symbol: 'Ds', name: 'Darmstadtium', mass: 281.0,
    period: 7, group: 10, category: 'transition-metal',
    atomicRadius: null, ionicRadius: null, ionizationEnergy: null,
    electronAffinity: null, electronegativity: null,
    shells: [2, 8, 18, 32, 32, 16, 2]
  },
  {
    number: 111, symbol: 'Rg', name: 'Roentgenium', mass: 282.0,
    period: 7, group: 11, category: 'transition-metal',
    atomicRadius: null, ionicRadius: null, ionizationEnergy: null,
    electronAffinity: null, electronegativity: null,
    shells: [2, 8, 18, 32, 32, 17, 2]
  },
  {
    number: 112, symbol: 'Cn', name: 'Copernicium', mass: 285.0,
    period: 7, group: 12, category: 'transition-metal',
    atomicRadius: null, ionicRadius: null, ionizationEnergy: null,
    electronAffinity: null, electronegativity: null,
    shells: [2, 8, 18, 32, 32, 18, 2]
  },
  {
    number: 113, symbol: 'Nh', name: 'Nihonium', mass: 286.0,
    period: 7, group: 13, category: 'post-transition-metal',
    atomicRadius: null, ionicRadius: null, ionizationEnergy: null,
    electronAffinity: null, electronegativity: null,
    shells: [2, 8, 18, 32, 32, 18, 3]
  },
  {
    number: 114, symbol: 'Fl', name: 'Flerovium', mass: 289.0,
    period: 7, group: 14, category: 'post-transition-metal',
    atomicRadius: null, ionicRadius: null, ionizationEnergy: null,
    electronAffinity: null, electronegativity: null,
    shells: [2, 8, 18, 32, 32, 18, 4]
  },
  {
    number: 115, symbol: 'Mc', name: 'Moscovium', mass: 290.0,
    period: 7, group: 15, category: 'post-transition-metal',
    atomicRadius: null, ionicRadius: null, ionizationEnergy: null,
    electronAffinity: null, electronegativity: null,
    shells: [2, 8, 18, 32, 32, 18, 5]
  },
  {
    number: 116, symbol: 'Lv', name: 'Livermorium', mass: 293.0,
    period: 7, group: 16, category: 'post-transition-metal',
    atomicRadius: null, ionicRadius: null, ionizationEnergy: null,
    electronAffinity: null, electronegativity: null,
    shells: [2, 8, 18, 32, 32, 18, 6]
  },
  {
    number: 117, symbol: 'Ts', name: 'Tennessine', mass: 294.0,
    period: 7, group: 17, category: 'halogen',
    atomicRadius: null, ionicRadius: null, ionizationEnergy: null,
    electronAffinity: null, electronegativity: null,
    shells: [2, 8, 18, 32, 32, 18, 7]
  },
  {
    number: 118, symbol: 'Og', name: 'Oganesson', mass: 294.0,
    period: 7, group: 18, category: 'noble-gas',
    atomicRadius: null, ionicRadius: null, ionizationEnergy: null,
    electronAffinity: null, electronegativity: null,
    shells: [2, 8, 18, 32, 32, 18, 8]
  }
];

export default elements;
