import { useState } from 'react';
import { FlaskConical, TrendingUp, TrendingDown, Minus } from 'lucide-react';
import LatexBlock from './LatexBlock';
import { sandboxFormulas } from '../data/sandboxFormulas';

export default function SandboxTab() {
  const [selectedId, setSelectedId] = useState(sandboxFormulas[0].id);
  const formula = sandboxFormulas.find((f) => f.id === selectedId);

  const [values, setValues] = useState(
    () => Object.fromEntries(formula.variables.map((v) => [v.key, v.default]))
  );

  const handleFormulaChange = (id) => {
    const f = sandboxFormulas.find((f) => f.id === id);
    setSelectedId(id);
    setValues(Object.fromEntries(f.variables.map((v) => [v.key, v.default])));
  };

  const handleSlider = (key, value) => {
    setValues((prev) => ({ ...prev, [key]: value }));
  };

  const result = formula.compute(values);

  const baseValues = Object.fromEntries(
    formula.variables.map((v) => [v.key, v.default])
  );
  const baseResult = formula.compute(baseValues);
  const delta =
    baseResult && baseResult !== 0
      ? (result - baseResult) / Math.abs(baseResult)
      : 0;
  const isUp = delta > 0.005;
  const isDown = delta < -0.005;

  const doubleVariable = (key) => {
    setValues((prev) => ({ ...prev, [key]: Math.min(prev[key] * 2, formula.variables.find(v => v.key === key).max) }));
  };

  const resetToDefaults = () => {
    setValues(Object.fromEntries(formula.variables.map((v) => [v.key, v.default])));
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <FlaskConical size={20} className="text-purple-500" />
        <div>
          <h2 className="text-lg font-bold text-slate-800">Variable Sandbox</h2>
          <p className="text-sm text-slate-500">
            Explore how changing variables affects the result — no right or wrong, just physics.
          </p>
        </div>
      </div>

      <div>
        <label className="block text-xs font-semibold uppercase tracking-widest text-slate-400 mb-2">
          Choose a formula
        </label>
        <div className="flex flex-wrap gap-2">
          {sandboxFormulas.map((f) => (
            <button
              key={f.id}
              onClick={() => handleFormulaChange(f.id)}
              className={`px-3 py-1.5 rounded-lg text-sm transition-all ${
                f.id === selectedId
                  ? 'bg-purple-600 text-white shadow'
                  : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'
              }`}
            >
              {f.title}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-slate-800 rounded-xl p-5 space-y-5">
          <div>
            <p className="text-xs text-slate-400 uppercase tracking-widest mb-2">Formula</p>
            <div className="bg-slate-700 rounded-lg p-3 overflow-x-auto">
              <LatexBlock tex={formula.latex} displayMode={true} className="text-white" />
            </div>
            <p className="text-xs text-slate-400 mt-2">{formula.description}</p>
          </div>

          <div className="space-y-4">
            {formula.variables.map((variable) => {
              const val = values[variable.key] ?? variable.default;
              return (
                <div key={variable.key}>
                  <div className="flex justify-between items-center text-xs mb-1">
                    <span className="text-slate-300 font-medium">{variable.label}</span>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => doubleVariable(variable.key)}
                        className="text-blue-400 hover:text-blue-300 text-xs border border-blue-700 rounded px-1.5 py-0.5 transition-colors"
                      >
                        ×2
                      </button>
                      <span className="text-blue-400 font-mono font-semibold">
                        {typeof val === 'number' && !Number.isInteger(val)
                          ? val.toFixed(2)
                          : val}
                        {variable.unit ? ` ${variable.unit}` : ''}
                      </span>
                    </div>
                  </div>
                  <input
                    type="range"
                    min={variable.min}
                    max={variable.max}
                    step={variable.step}
                    value={val}
                    onChange={(e) => handleSlider(variable.key, parseFloat(e.target.value))}
                    className="w-full accent-purple-400"
                  />
                  {variable.note && (
                    <p className="text-xs text-slate-500 mt-0.5 italic">{variable.note}</p>
                  )}
                </div>
              );
            })}
          </div>

          <button
            onClick={resetToDefaults}
            className="text-xs text-slate-500 hover:text-slate-300 transition-colors"
          >
            ↺ Reset to defaults
          </button>
        </div>

        <div className="space-y-4">
          <div className="bg-white rounded-xl border border-slate-200 p-5 text-center">
            <p className="text-xs text-slate-400 uppercase tracking-widest mb-2">
              {formula.resultLabel}
            </p>

            <div
              className={`text-4xl font-bold font-mono mb-1 ${
                isUp ? 'text-green-600' : isDown ? 'text-red-500' : 'text-slate-800'
              }`}
            >
              {result !== null ? result.toFixed(3) : '—'}
            </div>
            <p className="text-sm text-slate-500">{formula.resultUnit}</p>

            {Math.abs(delta) > 0.005 && (
              <div
                className={`flex items-center justify-center gap-1 mt-3 text-sm ${
                  isUp ? 'text-green-600' : 'text-red-500'
                }`}
              >
                {isUp ? <TrendingUp size={14} /> : <TrendingDown size={14} />}
                <span>
                  {isUp ? '+' : ''}
                  {(delta * 100).toFixed(1)}% from defaults
                </span>
              </div>
            )}
            {Math.abs(delta) <= 0.005 && (
              <div className="flex items-center justify-center gap-1 mt-3 text-sm text-slate-400">
                <Minus size={14} />
                <span>At default values</span>
              </div>
            )}
          </div>

          <div className="bg-purple-50 border border-purple-200 rounded-xl p-4">
            <p className="text-xs font-semibold text-purple-600 uppercase tracking-widest mb-2">
              Proportionality Insight
            </p>
            <p className="text-sm text-purple-800">{formula.proportionalityNote}</p>
          </div>

          <div className="bg-slate-50 rounded-xl p-4">
            <p className="text-xs font-semibold text-slate-500 uppercase tracking-widest mb-3">
              Quick Comparisons
            </p>
            <div className="space-y-2">
              {formula.variables.map((variable) => {
                const doubled = {
                  ...values,
                  [variable.key]: Math.min(values[variable.key] * 2, variable.max),
                };
                const doubledResult = formula.compute(doubled);
                const ratio =
                  result && result !== 0 && doubledResult !== null
                    ? doubledResult / result
                    : null;

                return (
                  <div
                    key={variable.key}
                    className="flex items-center justify-between text-xs text-slate-600"
                  >
                    <span>Double {variable.label.split(' ')[variable.label.split(' ').length - 1]} →</span>
                    <span className="font-mono font-semibold">
                      {ratio !== null ? `×${ratio.toFixed(2)}` : '—'}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
