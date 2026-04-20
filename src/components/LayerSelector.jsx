import './components.css';

const LAYERS = [
  { value: 'atomicRadius',     label: 'Atomic Radius',      group: 'radius' },
  { value: 'ionicRadius',      label: 'Ionic Radius',        group: 'radius' },
  { value: 'ionizationEnergy', label: 'Ionization Energy',  group: 'color'  },
  { value: 'electronAffinity', label: 'Electron Affinity',  group: 'color'  },
  { value: 'electronegativity',label: 'Electronegativity',  group: 'color'  },
];

export default function LayerSelector({ radiusLayer, colorLayer, onRadiusChange, onColorChange }) {
  return (
    <div className="layer-selector">
      {LAYERS.map((opt, i) => {
        const isRadius = opt.group === 'radius';
        const isActive = isRadius
          ? radiusLayer === opt.value
          : colorLayer === opt.value;

        function handleClick() {
          if (isRadius) {
            onRadiusChange(opt.value);
          } else {
            // toggle off if already active
            onColorChange(colorLayer === opt.value ? 'none' : opt.value);
          }
        }

        return (
          <span key={opt.value} className="layer-selector__item">
            {i === 2 && <span className="layer-selector__divider">|</span>}
            <button
              className={`layer-btn${isActive ? ' layer-btn--active' : ''}`}
              onClick={handleClick}
            >
              {opt.label}
            </button>
          </span>
        );
      })}
    </div>
  );
}
