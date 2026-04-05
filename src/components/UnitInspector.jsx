import { useState } from 'react';
import { CheckCircle, AlertTriangle, ChevronDown } from 'lucide-react';
import LatexBlock from './LatexBlock';

export default function UnitInspector({ unitCheck }) {
  const [expanded, setExpanded] = useState(false);

  if (!unitCheck) return null;

  return (
    <div className="rounded-xl border border-slate-200 bg-white overflow-hidden">
      <button
        onClick={() => setExpanded((e) => !e)}
        className="flex items-center justify-between w-full px-4 py-3 text-sm hover:bg-slate-50 transition-colors"
      >
        <div className="flex items-center gap-2">
          {unitCheck.valid ? (
            <CheckCircle size={15} className="text-green-500" />
          ) : (
            <AlertTriangle size={15} className="text-red-400" />
          )}
          <span className="font-semibold text-slate-700">Unit Inspector</span>
          <span
            className={`text-xs px-2 py-0.5 rounded-full font-medium ${
              unitCheck.valid
                ? 'bg-green-100 text-green-700'
                : 'bg-red-100 text-red-700'
            }`}
          >
            {unitCheck.valid ? 'Units Check Out ✓' : 'Dimensional Mismatch ✗'}
          </span>
        </div>
        <ChevronDown
          size={14}
          className={`text-slate-400 transition-transform ${expanded ? 'rotate-180' : ''}`}
        />
      </button>

      {expanded && (
        <div className="px-4 pb-4 space-y-3 border-t border-slate-100">
          <div className="pt-3">
            <p className="text-xs text-slate-500 mb-2">Formula:</p>
            <div className="bg-slate-50 rounded p-2 overflow-x-auto">
              <LatexBlock tex={unitCheck.formula} displayMode={true} />
            </div>
          </div>

          <div>
            <p className="text-xs text-slate-500 mb-2">Variable units:</p>
            <div className="flex flex-wrap gap-2">
              {Object.entries(unitCheck.variables).map(([variable, unit]) => (
                <div
                  key={variable}
                  className="flex items-center gap-1 bg-blue-50 border border-blue-200 rounded-lg px-2 py-1"
                >
                  <span className="text-xs font-mono font-semibold text-blue-700">
                    {variable}
                  </span>
                  <span className="text-xs text-slate-400">=</span>
                  <span className="text-xs text-blue-600">{unit}</span>
                </div>
              ))}
            </div>
          </div>

          <div>
            <p className="text-xs text-slate-500 mb-2">Dimensional derivation:</p>
            <div className="bg-slate-50 rounded p-2 overflow-x-auto">
              <LatexBlock tex={unitCheck.derivation} displayMode={true} />
            </div>
          </div>

          <div
            className={`flex items-center gap-2 rounded-lg p-3 ${
              unitCheck.valid
                ? 'bg-green-50 border border-green-200'
                : 'bg-red-50 border border-red-200'
            }`}
          >
            {unitCheck.valid ? (
              <CheckCircle size={16} className="text-green-500 shrink-0" />
            ) : (
              <AlertTriangle size={16} className="text-red-400 shrink-0" />
            )}
            <span
              className={`text-sm font-medium ${
                unitCheck.valid ? 'text-green-700' : 'text-red-700'
              }`}
            >
              Result unit:{' '}
              <span className="font-mono">{unitCheck.resultUnit}</span>
            </span>
          </div>
        </div>
      )}
    </div>
  );
}
