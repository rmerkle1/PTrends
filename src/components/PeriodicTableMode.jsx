import { useState, useMemo } from 'react';
import AtomViewer from './AtomViewer.jsx';
import PeriodicTable from './PeriodicTable.jsx';
import './components.css';

export default function PeriodicTableMode() {
  const [radiusLayer, setRadiusLayer] = useState('atomicRadius');
  const [colorLayer,  setColorLayer]  = useState('none');
  const [compareMode, setCompareMode] = useState(false);
  const [singleEl,    setSingleEl]    = useState(null);
  const [compareEls,  setCompareEls]  = useState([]);

  function handleSelectElement(el) {
    if (compareMode) {
      setCompareEls(prev => {
        if (prev.find(e => e.number === el.number))
          return prev.filter(e => e.number !== el.number);
        if (prev.length >= 2) return [prev[1], el];
        return [...prev, el];
      });
    } else {
      setSingleEl(prev => prev?.number === el.number ? null : el);
    }
  }

  function toggleCompareMode() {
    setCompareMode(m => !m);
    setSingleEl(null);
    setCompareEls([]);
  }

  const selectedNumbers = new Set(
    compareMode
      ? compareEls.map(e => e.number)
      : singleEl ? [singleEl.number] : []
  );

  // Peak radius for proportional comparison (atomic radius layer only)
  const peakRadius = useMemo(() => {
    if (!compareMode || radiusLayer !== 'atomicRadius' || compareEls.length < 2) return null;
    const radii = compareEls.map(e => e.atomicRadius).filter(r => r != null);
    return radii.length >= 2 ? Math.max(...radii) : null;
  }, [compareMode, radiusLayer, compareEls]);

  const showSingle  = !compareMode && singleEl != null;
  const showCompare = compareMode && compareEls.length > 0;

  return (
    <div className="ptmode">
      <div className="ptmode__header">
        <h1 className="ptmode__title">Periodic Table &amp; Trends Explorer</h1>
      </div>

      {(showSingle || showCompare) && (
        <div className={`ptmode__viewers${compareMode ? ' ptmode__viewers--compare' : ''}`}>
          {compareMode ? (
            <>
              <AtomViewer
                element={compareEls[0]}
                radiusLayer={radiusLayer}
                colorLayer={colorLayer}
                peakRadius={peakRadius}
              />
              {compareEls.length === 2
                ? <AtomViewer
                    element={compareEls[1]}
                    radiusLayer={radiusLayer}
                    colorLayer={colorLayer}
                    peakRadius={peakRadius}
                  />
                : (
                  <div className="atom-viewer atom-viewer--empty-slot">
                    <div className="atom-viewer__placeholder">Select a second element</div>
                  </div>
                )
              }
            </>
          ) : (
            <AtomViewer
              element={singleEl}
              radiusLayer={radiusLayer}
              colorLayer={colorLayer}
            />
          )}
        </div>
      )}

      <PeriodicTable
        radiusLayer={radiusLayer}
        colorLayer={colorLayer}
        onRadiusChange={setRadiusLayer}
        onColorChange={layer => {
          setColorLayer(layer);
          if (layer !== 'none') setRadiusLayer('atomicRadius');
        }}
        selectedNumbers={selectedNumbers}
        onSelectElement={handleSelectElement}
        compareMode={compareMode}
        onCompareToggle={toggleCompareMode}
      />
    </div>
  );
}
