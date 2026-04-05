import { useState } from 'react';
import { TrendingUp, TrendingDown, Minus } from 'lucide-react';
import LatexBlock from './LatexBlock';

export default function VariableSidebar({ variableView }) {
  const [sliderValues, setSliderValues] = useState(
    () => ({ ...variableView.baseValues })
  );

  if (!variableView) return null;

  const handleSlider = (key, value) => {
    setSliderValues((prev) => ({ ...prev, [key]: value }));
  };

  return (
    <div className="bg-slate-900 rounded-xl p-4 space-y-5 text-white">
      <div>
        <p className="text-xs font-semibold uppercase tracking-widest text-slate-400 mb-1">
          What If? — Variable Explorer
        </p>
        <p className="text-sm text-slate-300">{variableView.description}</p>
      </div>

      <div className="space-y-4">
        {variableView.sliderConfig?.map((slider) => {
          const baseVal = variableView.baseValues[slider.key];
          const currentVal = sliderValues[slider.key] ?? baseVal;
          const pct = ((currentVal - slider.min) / (slider.max - slider.min)) * 100;

          return (
            <div key={slider.key}>
              <div className="flex justify-between text-xs mb-1">
                <span className="text-slate-300 font-medium">{slider.label}</span>
                <span className="text-blue-400 font-mono font-semibold">
                  {typeof currentVal === 'number' && !Number.isInteger(currentVal)
                    ? currentVal.toFixed(2)
                    : currentVal}
                  {slider.unit ? ` ${slider.unit}` : ''}
                </span>
              </div>
              <input
                type="range"
                min={slider.min}
                max={slider.max}
                step={slider.step}
                value={currentVal}
                onChange={(e) => handleSlider(slider.key, parseFloat(e.target.value))}
                className="w-full accent-blue-400"
              />
              {slider.note && (
                <p className="text-xs text-slate-500 mt-1 italic">{slider.note}</p>
              )}
            </div>
          );
        })}
      </div>

      <div className="space-y-3 pt-2 border-t border-slate-700">
        {variableView.relations.map((rel, i) => {
          const baseResult = rel.compute(variableView.baseValues);
          const currentResult = rel.compute(sliderValues);
          const safeBase = baseResult || 0;
          const safeCurrent = currentResult ?? 0;
          const delta = safeBase !== 0 ? (safeCurrent - safeBase) / Math.abs(safeBase) : 0;
          const isUp = delta > 0.005;
          const isDown = delta < -0.005;

          return (
            <div key={i} className="bg-slate-800 rounded-lg p-3 space-y-1">
              <div className="flex items-center justify-between">
                <span className="text-xs text-slate-400">{rel.label}</span>
                <div className="flex items-center gap-1">
                  {isUp ? (
                    <TrendingUp size={12} className="text-green-400" />
                  ) : isDown ? (
                    <TrendingDown size={12} className="text-red-400" />
                  ) : (
                    <Minus size={12} className="text-slate-500" />
                  )}
                  <span
                    className={`text-sm font-mono font-bold ${
                      isUp ? 'text-green-400' : isDown ? 'text-red-400' : 'text-slate-300'
                    }`}
                  >
                    {currentResult !== null ? currentResult.toFixed(2) : '—'}
                    {rel.unit ? ` ${rel.unit}` : ''}
                  </span>
                </div>
              </div>

              {safeBase !== 0 && Math.abs(delta) > 0.005 && (
                <p className="text-xs text-slate-500">
                  {isUp ? '▲' : '▼'} {Math.abs(delta * 100).toFixed(0)}% from base (
                  {safeBase.toFixed(2)} {rel.unit})
                </p>
              )}

              {rel.insight && (
                <p className="text-xs text-blue-300 italic border-t border-slate-700 pt-1 mt-1">
                  {rel.insight}
                </p>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
