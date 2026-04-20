import { scaleColor } from '../utils/colorScale.js';
import { computeZeff, getOutermostSubshellInfo } from '../utils/zeff.js';
import { getIonCharge, getIonShells } from '../utils/ionData.js';
import elements from '../data/elements.js';
import './components.css';

const MAX_AR = Math.max(...elements.map(e => e.atomicRadius ?? 0));
const allAR  = elements.map(e => e.atomicRadius).filter(v => v != null);
const MIN_AR = Math.min(...allAR);
const allIR  = elements.map(e => e.ionicRadius).filter(v => v != null);
const MAX_IR = Math.max(...allIR);
const MIN_IR = Math.min(...allIR);

const SVG_SIZE  = 300;
const CX        = SVG_SIZE / 2;
const CY        = SVG_SIZE / 2;
const NUCLEUS_R = 22;
const MIN_OUTER_R = 50;
const MAX_OUTER_R = 138;

const CLR_IE  = '#fdb714'; // yellow  — ionization energy
const CLR_EA  = '#e9177a'; // pink    — electron affinity
const CLR_ION = '#e9177a'; // pink    — ionic anion electrons
const CLR_NUC = '#fdb714'; // yellow  — ionic cation nucleus
const CLR_EN  = '#00addb'; // blue    — electronegativity

// -ide names for anions (keyed by atomic number)
const ANION_NAMES = {
  7: 'Nitride', 8: 'Oxide', 9: 'Fluoride',
  15: 'Phosphide', 16: 'Sulfide', 17: 'Chloride',
  33: 'Arsenide', 34: 'Selenide', 35: 'Bromide',
  51: 'Antimonide', 52: 'Telluride', 53: 'Iodide',
  85: 'Astatide',
};

// Unicode superscript charge suffix: +1→⁺  +2→²⁺  -1→⁻  -2→²⁻
const SUP = ['', '¹', '²', '³', '⁴', '⁵', '⁶'];
function ionSuffix(charge) {
  const abs = Math.abs(charge);
  const num = abs === 1 ? '' : (SUP[abs] ?? String(abs));
  return num + (charge > 0 ? '⁺' : '⁻');
}

function dotRadius(shellR, totalPositions) {
  const spacing = (2 * Math.PI * shellR) / Math.max(totalPositions, 1);
  return Math.max(2.5, Math.min(5.5, spacing / 3.2));
}

// EA: count slots before the next half-filled or fully-filled milestone
function getEAEmptySlots(Z) {
  const info = getOutermostSubshellInfo(Z);
  if (!info) return 0;
  const { l, filled, capacity } = info;
  const half = capacity / 2;
  const milestones = l === 0 ? [capacity] : [half, capacity];
  if (milestones.includes(filled)) return 0;
  const next = milestones.find(m => m > filled);
  return next != null ? next - filled : 0;
}

// Evenly space n shells from nucleus edge to outerR
// gap = (outerR − NUCLEUS_R) / numShells  →  all inter-shell gaps are equal
function makeGetR(outerR, numShells) {
  const gap = (outerR - NUCLEUS_R) / numShells;
  return idx => NUCLEUS_R + (idx + 1) * gap;
}

export default function AtomViewer({
  element,
  radiusLayer = 'atomicRadius',
  colorLayer  = 'none',
  peakRadius  = null,
}) {
  if (!element) {
    return (
      <div className="atom-viewer">
        <div className="atom-viewer__placeholder">
          Select an element to view its atomic structure
        </div>
      </div>
    );
  }

  const Z       = element.number;
  const neutrons = Math.round(element.mass) - Z;
  const zeff    = computeZeff(Z);

  const viz =
    radiusLayer === 'ionicRadius'        ? 'ionic' :
    colorLayer  === 'ionizationEnergy'   ? 'ie'    :
    colorLayer  === 'electronAffinity'   ? 'ea'    :
    colorLayer  === 'electronegativity'  ? 'en'    :
    'normal';

  const displayShells = viz === 'ionic' ? getIonShells(element) : element.shells;
  const numShells     = displayShells.length;

  const ionCharge = viz === 'ionic' ? getIonCharge(Z) : null;
  const isAnion   = ionCharge != null && ionCharge < 0;
  const isCation  = ionCharge != null && ionCharge > 0;

  const displaySymbol = ionCharge
    ? `${element.symbol}${ionSuffix(ionCharge)}`
    : element.symbol;
  const displayName = isCation
    ? `${element.name} ion`
    : isAnion
      ? (ANION_NAMES[Z] ?? `${element.name}ide`)
      : element.name;

  // ── Outer ring radius ──────────────────────────────────────────────────────
  let outerR;
  if (peakRadius != null) {
    outerR = MAX_OUTER_R; // draw at full scale; SVG group handles the shrink
  } else if (viz === 'ionic') {
    const ir = element.ionicRadius;
    outerR = ir != null
      ? MIN_OUTER_R + ((ir - MIN_IR) / (MAX_IR - MIN_IR)) * (MAX_OUTER_R - MIN_OUTER_R)
      : MIN_OUTER_R + (element.atomicRadius ?? 0) / MAX_AR * (MAX_OUTER_R - MIN_OUTER_R);
  } else {
    const ar = element.atomicRadius;
    outerR = ar != null
      ? MIN_OUTER_R + (ar / MAX_AR) * (MAX_OUTER_R - MIN_OUTER_R)
      : (MIN_OUTER_R + MAX_OUTER_R) / 2;
  }

  const svgScale = peakRadius != null && element.atomicRadius != null
    ? element.atomicRadius / peakRadius
    : 1;

  // Evenly spaced shell radii
  const getR = makeGetR(outerR, numShells);

  // Base electron color (derived from element's atomic radius)
  const arT = element.atomicRadius != null
    ? Math.max(0, Math.min(1, (element.atomicRadius - MIN_AR) / (MAX_AR - MIN_AR)))
    : 0.5;
  const baseColor = scaleColor(arT);

  const eaEmptySlots = viz === 'ea' ? getEAEmptySlots(Z) : 0;

  // Outermost shell info (for IE/EA/EN)
  const outerShellIdx   = numShells - 1;
  const outerShellCount = displayShells[outerShellIdx] ?? 0;
  const outerR_pos      = getR(outerShellIdx);
  const drOuter         = dotRadius(outerR_pos, Math.max(outerShellCount, 1));

  // IE: first outer shell electron coords and angle
  const ieAngle = -Math.PI / 2; // top of ring
  const ieX = CX + outerR_pos * Math.cos(ieAngle);
  const ieY = CY + outerR_pos * Math.sin(ieAngle);
  // Far position — well outside the 300×300 SVG
  const ieFarX = CX + 220 * Math.cos(ieAngle);
  const ieFarY = CY + 220 * Math.sin(ieAngle);

  // ── Build SVG nodes ────────────────────────────────────────────────────────
  const nodes = [];


  // ── EN: nucleus glow pulse (radial gradient, breathes in/out) ────────────
  if (viz === 'en') {
    nodes.push(
      <circle key="en-nuc-glow" cx={CX} cy={CY} r={NUCLEUS_R * 2}
        fill="url(#en-nuc-glow)">
        <animate attributeName="r"
          values={`${NUCLEUS_R};${NUCLEUS_R * 3.2};${NUCLEUS_R}`}
          dur="2.1s" repeatCount="indefinite" />
      </circle>
    );
  }

  // ── Shell rings (skip empty shells — e.g. H⁺ bare proton) ────────────────
  displayShells.forEach((count, idx) => {
    if (count === 0) return;
    const r       = getR(idx);
    const isOuter = idx === outerShellIdx;
    nodes.push(
      <circle key={`ring-${idx}`} cx={CX} cy={CY} r={r}
        fill="none"
        stroke={isOuter && isAnion ? `${CLR_ION}55` : '#d1d9e0'}
        strokeWidth={isOuter && isAnion ? 2 : 1.2}
        strokeDasharray="4 3"
      />
    );
  });

  // ── Shell labels ──────────────────────────────────────────────────────────
  displayShells.forEach((count, idx) => {
    if (count === 0) return;
    nodes.push(
      <text key={`lbl-${idx}`}
        x={CX + 4} y={CY - getR(idx) - 4}
        fontSize="8" fontWeight="700" fill="#9aabb8" textAnchor="start">
        n={idx + 1}
      </text>
    );
  });

  // ── Cation: ghost ring for the ionized valence shell ──────────────────────
  if (isCation) {
    const origLen = element.shells.length;
    let ghostR = null;
    let ghostN = null;

    let showGhostLabel = true;

    if (origLen > numShells) {
      // Shell was trimmed away — place one equal gap beyond the outermost ionic shell
      const gap = numShells > 0 ? (outerR - NUCLEUS_R) / numShells : 20;
      ghostR = outerR + gap;
      ghostN = origLen;
    } else if (numShells > 0 && displayShells[numShells - 1] === 0) {
      // Shell emptied but not trimmed (H+: shells=[0])
      ghostR = getR(numShells - 1);
      ghostN = numShells;
    } else if (numShells > 0 &&
               (element.shells[numShells - 1] ?? 0) > (displayShells[numShells - 1] ?? 0)) {
      // Outermost shell partially ionized (e.g. As3+: shell 4 goes 5→2)
      // Place ghost ring one gap beyond; omit label since outermost ring already shows n=
      const gap = (outerR - NUCLEUS_R) / numShells;
      ghostR = outerR + gap;
      ghostN = numShells;
      showGhostLabel = false;
    }

    if (ghostR != null) {
      nodes.push(
        <circle key="cation-ghost-ring" cx={CX} cy={CY} r={ghostR}
          fill="none" stroke={CLR_ION} strokeWidth="1.5"
          strokeDasharray="4 3" opacity="0.5" />
      );
      if (showGhostLabel) {
        nodes.push(
          <text key="cation-ghost-lbl"
            x={CX + 4} y={CY - ghostR - 4}
            fontSize="8" fontWeight="700" fill={CLR_ION}
            textAnchor="start" opacity="0.65">
            n={ghostN}
          </text>
        );
      }
    }
  }

  // ── Electrons ─────────────────────────────────────────────────────────────
  displayShells.forEach((count, shellIdx) => {
    if (count === 0) return;
    const r       = getR(shellIdx);
    const isOuter = shellIdx === outerShellIdx;
    const totalPos = (viz === 'ea' && isOuter) ? count + eaEmptySlots : count;
    const dr       = dotRadius(r, totalPos);

    for (let i = 0; i < count; i++) {
      const angle = (2 * Math.PI * i) / totalPos - Math.PI / 2;
      const ex    = CX + r * Math.cos(angle);
      const ey    = CY + r * Math.sin(angle);

      const isIEElectron = viz === 'ie' && isOuter && i === 0;
      const isExtraAnion = viz === 'ionic' && isAnion && isOuter
        && i >= count - Math.abs(ionCharge);

      const eColor  = isIEElectron ? CLR_IE  : isExtraAnion ? CLR_ION : baseColor;
      const eRadius = isExtraAnion ? dr * 1.3 : dr;

      if (isIEElectron) {
        const ieR = dr; // same size as other electrons
        // Static slot ring — shows the vacancy left behind
        nodes.push(
          <circle key="ie-slot" cx={ieX} cy={ieY} r={ieR * 1.2}
            fill={`${CLR_IE}18`} stroke={CLR_IE} strokeWidth="1.2"
            strokeDasharray="2.5 1.5" opacity="0.55" />
        );
        // Animated IE electron: pulse then fly away
        nodes.push(
          // Glow halo (pulses then fades with the electron)
          <circle key="ie-glow" cx={ieX} cy={ieY} r={ieR * 2} fill={CLR_IE}>
            <animate attributeName="opacity"
              values="0.35;0.6;0.35;0.1;0;0"
              keyTimes="0;0.1;0.2;0.5;0.75;1"
              dur="3.5s" repeatCount="indefinite" />
            <animate attributeName="r"
              values={`${ieR*2};${ieR*3.2};${ieR*2};${ieR*2};${ieR};${ieR}`}
              keyTimes="0;0.1;0.2;0.5;0.75;1"
              dur="3.5s" repeatCount="indefinite" />
          </circle>,
          // Electron itself — cx/cy set directly to avoid defaulting to 0,0
          <circle key="ie-e" cx={ieX} cy={ieY} r={ieR} fill={CLR_IE}
            stroke="rgba(0,0,0,0.1)" strokeWidth="0.5">
            <animate attributeName="cx"
              values={`${ieX};${ieX};${ieFarX};${ieFarX}`}
              keyTimes="0;0.2;0.75;1"
              dur="3.5s" repeatCount="indefinite" />
            <animate attributeName="cy"
              values={`${ieY};${ieY};${ieFarY};${ieFarY}`}
              keyTimes="0;0.2;0.75;1"
              dur="3.5s" repeatCount="indefinite" />
            <animate attributeName="opacity"
              values="1;1;0;0"
              keyTimes="0;0.25;0.65;1"
              dur="3.5s" repeatCount="indefinite" />
            <animate attributeName="r"
              values={`${ieR};${ieR*1.6};${ieR};${ieR}`}
              keyTimes="0;0.1;0.2;1"
              dur="3.5s" repeatCount="indefinite" />
          </circle>
        );
      } else {
        nodes.push(
          <circle key={`e-${shellIdx}-${i}`} cx={ex} cy={ey} r={eRadius}
            fill={eColor} stroke="rgba(0,0,0,0.12)" strokeWidth="0.5" />
        );
      }
    }

    // ── EA: slot pulses on electron arrival (energy release) ─────────────
    if (viz === 'ea' && isOuter && eaEmptySlots > 0) {
      for (let i = count; i < totalPos; i++) {
        const slotIdx = i - count;
        const angle   = (2 * Math.PI * i) / totalPos - Math.PI / 2;
        const ex      = CX + r * Math.cos(angle);
        const ey      = CY + r * Math.sin(angle);
        const startX  = CX + 210 * Math.cos(angle);
        const startY  = CY + 210 * Math.sin(angle);
        const eDelay  = slotIdx * 0.9;
        const dur     = 3.2;

        // Slot ring: dim at rest, flashes when electron arrives
        nodes.push(
          <circle key={`ea-slot-${i}`} cx={ex} cy={ey} r={dr * 1.0}
            fill={`${CLR_EA}20`} stroke={CLR_EA} strokeWidth="1.2"
            strokeDasharray="2.5 1.5" opacity="0.3">
            <animate attributeName="r"
              values={`${dr*1.0};${dr*1.0};${dr*2.8};${dr*1.5};${dr*1.0}`}
              keyTimes="0;0.50;0.62;0.76;1"
              dur={`${dur}s`} begin={`${eDelay}s`} repeatCount="indefinite" />
            <animate attributeName="opacity"
              values="0.3;0.3;1.0;0.55;0.3"
              keyTimes="0;0.50;0.62;0.76;1"
              dur={`${dur}s`} begin={`${eDelay}s`} repeatCount="indefinite" />
          </circle>
        );

        // Energy burst glow when electron lands
        nodes.push(
          <circle key={`ea-burst-${i}`} cx={ex} cy={ey} r={dr}
            fill={CLR_EA} opacity="0">
            <animate attributeName="r"
              values={`${dr};${dr};${dr*4.5};${dr*1.5};${dr}`}
              keyTimes="0;0.52;0.63;0.78;1"
              dur={`${dur}s`} begin={`${eDelay}s`} repeatCount="indefinite" />
            <animate attributeName="opacity"
              values="0;0;0.55;0;0"
              keyTimes="0;0.52;0.62;0.76;1"
              dur={`${dur}s`} begin={`${eDelay}s`} repeatCount="indefinite" />
          </circle>
        );

        // Incoming electron: travels in, lands, fades as pulse fires
        nodes.push(
          <circle key={`ea-incoming-${i}`}
            cx={startX} cy={startY} r={dr}
            fill={CLR_EA} stroke="rgba(0,0,0,0.1)" strokeWidth="0.5" opacity="0">
            <animate attributeName="cx"
              values={`${startX};${ex};${ex};${ex}`}
              keyTimes="0;0.50;0.70;1"
              dur={`${dur}s`} begin={`${eDelay}s`} repeatCount="indefinite" />
            <animate attributeName="cy"
              values={`${startY};${ey};${ey};${ey}`}
              keyTimes="0;0.50;0.70;1"
              dur={`${dur}s`} begin={`${eDelay}s`} repeatCount="indefinite" />
            <animate attributeName="opacity"
              values="0;0.9;0.9;0;0"
              keyTimes="0;0.08;0.50;0.63;1"
              dur={`${dur}s`} begin={`${eDelay}s`} repeatCount="indefinite" />
          </circle>
        );
      }
    }
  });

  // ── EN: electron sweeps in from edge, arcs around atom, exits same side ──
  if (viz === 'en') {
    // Orbit scaled to atom size: extends ~30px beyond outermost shell in x, ~20px in y
    const enRx = outerR_pos + 30;
    const enRy = outerR_pos + 20;
    // animateMotion path: full ellipse starting at rightmost point, counterclockwise
    const enPath = `M ${CX + enRx},${CY} A ${enRx},${enRy} 0 1 0 ${CX + enRx},${CY + 0.01}`;
    nodes.push(
      <g key="en-orbit-electron">
        <animateMotion path={enPath} dur="5s" repeatCount="indefinite" />
        <circle r={drOuter * 2.5} fill={CLR_EN} opacity="0.2" />
        <circle r={drOuter * 1.3} fill={CLR_EN}
          stroke="rgba(0,0,0,0.1)" strokeWidth="0.5" />
      </g>
    );
  }

  // ── Nucleus ───────────────────────────────────────────────────────────────
  nodes.push(
    <circle key="nucleus" cx={CX} cy={CY} r={NUCLEUS_R}
      fill={isCation ? CLR_NUC : baseColor}
      stroke="rgba(0,0,0,0.12)" strokeWidth="1.5" />,
    <text key="nuc-label" x={CX} y={CY - 5} textAnchor="middle"
      fontSize="8.5" fontWeight="700" fill="rgba(0,0,0,0.75)">Zeff</text>,
    <text key="nuc-val"   x={CX} y={CY + 8} textAnchor="middle"
      fontSize="9.5"  fontWeight="800" fill="rgba(0,0,0,0.85)">{zeff}</text>
  );

  // ── SVG group scale for comparison mode ───────────────────────────────────
  const atomTransform = svgScale < 1
    ? `translate(${CX * (1 - svgScale)}, ${CY * (1 - svgScale)}) scale(${svgScale})`
    : undefined;

  // ── Corner data boxes ─────────────────────────────────────────────────────
  // Estimate text width to size box tightly: chars × fontSize × 0.60, +14px h-padding
  const tw = (str, fs) => (str?.length ?? 0) * fs * 0.60 + 14;

  // Bottom-left: radius value + color from atom's baseColor
  let radiusBoxLabel = null;
  let radiusBoxValue = null;
  if (radiusLayer === 'atomicRadius' && element.atomicRadius != null) {
    radiusBoxLabel = 'Atomic Radius';
    radiusBoxValue = `${element.atomicRadius} pm`;
  } else if (radiusLayer === 'ionicRadius' && element.ionicRadius != null) {
    radiusBoxLabel = 'Ionic Radius';
    radiusBoxValue = element.ionicRadius < 1 ? '< 1 pm' : `${element.ionicRadius} pm`;
  }
  const radiusBoxW = radiusBoxLabel
    ? Math.max(tw(radiusBoxLabel.toUpperCase(), 7.5), tw(radiusBoxValue, 12)) + 12
    : 0;

  // Bottom-right: trend value + color matched to animated element
  const trendDefs = {
    ionizationEnergy:  ['IE₁',              element.ionizationEnergy,  'kJ/mol', CLR_IE],
    electronAffinity:  ['Elec. Affinity',   element.electronAffinity,  'kJ/mol', CLR_EA],
    electronegativity: ['EN',                element.electronegativity, '',       CLR_EN],
  };
  const trendEntry = trendDefs[colorLayer];
  const [trendLabel, trendRaw, trendUnit, trendColor] =
    trendEntry && trendEntry[1] != null ? trendEntry : [null, null, null, null];
  const trendBoxValue = trendRaw != null
    ? `${trendRaw}${trendUnit ? ' ' + trendUnit : ''}`
    : null;
  const trendBoxW = trendLabel
    ? Math.max(tw(trendLabel.toUpperCase(), 7.5), tw(trendBoxValue, 12))
    : 0;

  return (
    <div className="atom-viewer">
      <div className="atom-viewer__header">
        <span className="atom-viewer__symbol">{displaySymbol}</span>
        <div className="atom-viewer__meta">
          <span className="atom-viewer__name">{displayName}</span>
          <span className="atom-viewer__sub">
            Zeff = {zeff}
            &ensp;·&ensp;Period {element.period}
            {element.group ? `  ·  Group ${element.group}` : ''}
          </span>
        </div>
      </div>

      <svg
        className="atom-viewer__svg"
        viewBox={`0 0 ${SVG_SIZE} ${SVG_SIZE}`}
        aria-label={`Atomic structure of ${element.name}`}
      >
        <defs>
          <radialGradient id="ie-nuc-glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%"   stopColor={CLR_IE} stopOpacity="0.75" />
            <stop offset="100%" stopColor={CLR_IE} stopOpacity="0" />
          </radialGradient>
          <radialGradient id="en-nuc-glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%"   stopColor={CLR_EN} stopOpacity="0.7" />
            <stop offset="100%" stopColor={CLR_EN} stopOpacity="0" />
          </radialGradient>
        </defs>
        <g transform={atomTransform}>
          {nodes}
        </g>

        {/* Bottom-left: radius data box, tinted with atom's baseColor */}
        {radiusBoxLabel && (
          <g>
            <rect x="6" y={SVG_SIZE - 40} width={radiusBoxW} height="32"
              rx="4" fill={baseColor} fillOpacity="0.12"
              stroke={baseColor} strokeWidth="1" strokeOpacity="0.45" />
            <text x="13" y={SVG_SIZE - 26}
              fontSize="7.5" fontWeight="700" fill={baseColor} textAnchor="start">
              {radiusBoxLabel.toUpperCase()}
            </text>
            <text x="13" y={SVG_SIZE - 13}
              fontSize="12" fontWeight="700" fill="#3d4f5c" textAnchor="start">
              {radiusBoxValue}
            </text>
          </g>
        )}

        {/* Bottom-right: trend data box, tinted with the trend's animation color */}
        {trendLabel && (
          <g>
            <rect x={SVG_SIZE - trendBoxW - 6} y={SVG_SIZE - 40}
              width={trendBoxW} height="32"
              rx="4" fill={trendColor} fillOpacity="0.12"
              stroke={trendColor} strokeWidth="1" strokeOpacity="0.45" />
            <text x={SVG_SIZE - 13} y={SVG_SIZE - 26}
              fontSize="7.5" fontWeight="700" fill={trendColor} textAnchor="end">
              {trendLabel.toUpperCase()}
            </text>
            <text x={SVG_SIZE - 13} y={SVG_SIZE - 13}
              fontSize="12" fontWeight="700" fill="#3d4f5c" textAnchor="end">
              {trendBoxValue}
            </text>
          </g>
        )}
      </svg>
    </div>
  );
}
