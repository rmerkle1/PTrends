import elements from '../data/elements.js';
import ElementCell from './ElementCell.jsx';
import LayerSelector from './LayerSelector.jsx';
import { GRADIENT_CSS } from '../utils/colorScale.js';
import './components.css';

function computeRange(arr) {
  const vals = arr.filter(v => v != null && isFinite(v));
  if (vals.length === 0) return { min: 0, max: 1 };
  return { min: Math.min(...vals), max: Math.max(...vals) };
}

function getGridPosition(el) {
  if (el.lanthanide) return { row: 9, col: (el.number - 57) + 4 };
  if (el.actinide)   return { row: 10, col: (el.number - 89) + 4 };
  return { row: el.period, col: el.group };
}

export default function PeriodicTable({
  radiusLayer,
  colorLayer,
  onRadiusChange,
  onColorChange,
  selectedNumbers,
  onSelectElement,
  compareMode,
  onCompareToggle,
}) {
  const radiusRange = computeRange(elements.map(e => e[radiusLayer]));
  const colorRange = colorLayer !== 'none'
    ? computeRange(elements.map(e => e[colorLayer]))
    : { min: 0, max: 1 };

  const cellMap = {};
  elements.forEach(el => {
    const { row, col } = getGridPosition(el);
    cellMap[`${row}-${col}`] = el;
  });

  const cells = [];
  for (let row = 1; row <= 10; row++) {
    if (row === 8) continue;
    for (let col = 1; col <= 18; col++) {
      const key = `${row}-${col}`;
      const el = cellMap[key];

      // Lanthanide placeholder
      if (row === 6 && col === 3) {
        cells.push(
          <div key={key} className="element-cell element-cell--placeholder"
            style={{ gridColumn: col, gridRow: row }}>
            <span className="element-cell__placeholder-text">57–71↓</span>
          </div>
        );
        continue;
      }
      // Actinide placeholder
      if (row === 7 && col === 3) {
        cells.push(
          <div key={key} className="element-cell element-cell--placeholder"
            style={{ gridColumn: col, gridRow: row }}>
            <span className="element-cell__placeholder-text">89–103↓</span>
          </div>
        );
        continue;
      }

      if (!el) continue;

      cells.push(
        <div key={key} style={{ gridColumn: col, gridRow: row }}>
          <ElementCell
            element={el}
            radiusLayer={radiusLayer}
            colorLayer={colorLayer}
            radiusRange={radiusRange}
            colorRange={colorRange}
            isSelected={selectedNumbers.has(el.number)}
            onClick={() => onSelectElement(el)}
          />
        </div>
      );
    }
  }

  const colorLayerLabel =
    colorLayer === 'ionizationEnergy' ? `Ionization Energy: ${colorRange.min.toFixed(0)}–${colorRange.max.toFixed(0)} kJ/mol`
    : colorLayer === 'electronAffinity' ? `Electron Affinity: ${colorRange.min.toFixed(0)}–${colorRange.max.toFixed(0)} kJ/mol`
    : colorLayer === 'electronegativity' ? `Electronegativity: ${colorRange.min.toFixed(2)}–${colorRange.max.toFixed(2)}`
    : `Atomic Radius: ${radiusRange.min}–${radiusRange.max} pm`;

  return (
    <div className="periodic-table-wrapper">
      {/* Layer selector bar + compare toggle */}
      <div className="table-top-bar">
        <LayerSelector
          radiusLayer={radiusLayer}
          colorLayer={colorLayer}
          onRadiusChange={onRadiusChange}
          onColorChange={onColorChange}
        />
        <label className="compare-toggle" title="Compare two elements side by side">
          <span className="compare-toggle__label">Compare</span>
          <span
            className={`toggle-switch${compareMode ? ' toggle-switch--on' : ''}`}
            onClick={onCompareToggle}
            role="switch"
            aria-checked={compareMode}
            tabIndex={0}
            onKeyDown={e => e.key === 'Enter' || e.key === ' ' ? onCompareToggle() : null}
          >
            <span className="toggle-switch__thumb" />
          </span>
        </label>
      </div>

      {/* Group number header */}
      <div className="periodic-table-group-row">
        {Array.from({ length: 18 }, (_, i) => (
          <div key={i} className="periodic-table-group-num">{i + 1}</div>
        ))}
      </div>

      {/* Element grid */}
      <div className="periodic-table-grid">{cells}</div>

      {/* Scale legend */}
      <div className="color-legend">
        <span className="color-legend__label">Low</span>
        <div className="color-legend__bar" style={{ background: GRADIENT_CSS }} />
        <span className="color-legend__label">High</span>
        <span className="color-legend__range">{colorLayerLabel}</span>
      </div>
    </div>
  );
}
