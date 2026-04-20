import { useState } from 'react';
import { scaleColor } from '../utils/colorScale.js';
import './components.css';

function getColorKey(colorLayer) {
  if (colorLayer === 'ionizationEnergy') return 'ionizationEnergy';
  if (colorLayer === 'electronAffinity') return 'electronAffinity';
  if (colorLayer === 'electronegativity') return 'electronegativity';
  return null;
}

export default function ElementCell({
  element,
  radiusLayer,
  colorLayer,
  radiusRange,
  colorRange,
  isSelected,
  onClick,
}) {
  const [hovered, setHovered] = useState(false);
  if (!element) return null;

  const CELL = 52;
  const MIN_FRAC = 0.22;
  const MAX_FRAC = 0.78; // cap slightly so circle doesn't overflow box edges

  // Radius sizing
  const radiusVal = element[radiusLayer];
  let radiusT = 0.5;
  let circleSize;
  let isNullRadius = false;

  if (radiusVal != null && radiusRange && radiusRange.min !== radiusRange.max) {
    radiusT = Math.max(0, Math.min(1,
      (radiusVal - radiusRange.min) / (radiusRange.max - radiusRange.min)
    ));
    circleSize = Math.round(CELL * (MIN_FRAC + (MAX_FRAC - MIN_FRAC) * radiusT));
  } else {
    circleSize = Math.round(CELL * 0.50);
    isNullRadius = radiusVal == null;
    radiusT = 0.5;
  }

  // Colors
  const colorKey = getColorKey(colorLayer);
  let circleColor, bgColor;

  if (colorLayer !== 'none' && colorKey) {
    circleColor = '#ffffff';
    const val = element[colorKey];
    if (val != null && colorRange && colorRange.min !== colorRange.max) {
      const t = Math.max(0, Math.min(1,
        (val - colorRange.min) / (colorRange.max - colorRange.min)
      ));
      bgColor = scaleColor(t);
    } else {
      bgColor = '#dde3ea';
    }
  } else {
    bgColor = '#f4f6f8';
    circleColor = isNullRadius ? 'transparent' : scaleColor(radiusT);
  }

  // Tooltip
  const radiusLabel = radiusLayer === 'atomicRadius' ? 'Atomic radius' : 'Ionic radius';
  const colorLabel =
    colorLayer === 'ionizationEnergy' ? 'IE'
    : colorLayer === 'electronAffinity' ? 'EA'
    : colorLayer === 'electronegativity' ? 'EN'
    : null;
  const colorUnit = colorLayer === 'electronegativity' ? '' : ' kJ/mol';
  const colorVal = colorKey ? element[colorKey] : null;

  // Symbol text color: white if on colored background in color-layer mode; dark otherwise
  const symbolColor = (colorLayer !== 'none') ? 'rgba(0,0,0,0.85)' : 'rgba(0,0,0,0.85)';

  return (
    <div
      className={`element-cell${isSelected ? ' element-cell--selected' : ''}`}
      style={{ background: bgColor }}
      onClick={onClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Atomic number pinned to top center of the box */}
      <span className="element-cell__number">{element.number}</span>

      {/* Circle with symbol centered */}
      <div
        className={`element-cell__circle${isNullRadius ? ' element-cell__circle--null' : ''}`}
        style={{
          width: circleSize,
          height: circleSize,
          background: isNullRadius ? 'transparent' : circleColor,
        }}
      >
        <span className="element-cell__symbol" style={{ color: symbolColor }}>
          {element.symbol}
        </span>
      </div>

      {hovered && (
        <div className="element-cell__tooltip">
          <span className="element-cell__tooltip-name">{element.name}</span>
          <span className="element-cell__tooltip-value">
            {radiusLabel}: {radiusVal != null ? `${radiusVal} pm` : 'N/A'}
          </span>
          {colorLabel && (
            <span className="element-cell__tooltip-value">
              {colorLabel}: {colorVal != null ? `${colorVal}${colorUnit}` : 'N/A'}
            </span>
          )}
        </div>
      )}
    </div>
  );
}
