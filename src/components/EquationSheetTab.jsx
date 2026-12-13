import { useMemo, useState } from 'react';
import { BookOpen, Search, AlertTriangle, ChevronDown, ChevronRight } from 'lucide-react';
import LatexBlock from './LatexBlock';
import {
  AP_UNITS,
  apEquations,
  SHEET_CONSTANTS,
  SHEET_CONVENTIONS,
} from '../data/apEquationSheet';

const byId = Object.fromEntries(apEquations.map((e) => [e.id, e]));

function EquationCard({ eq }) {
  const derived = !eq.onSheet;
  return (
    <div
      className={`rounded-xl border p-4 space-y-3 bg-white ${
        derived ? 'border-amber-300 ring-1 ring-amber-100' : 'border-slate-200'
      }`}
    >
      <div className="flex items-start justify-between gap-2">
        <h3 className="text-sm font-semibold text-slate-800">{eq.name}</h3>
        <div className="flex flex-wrap gap-1 justify-end shrink-0">
          {derived ? (
            <span className="text-[10px] font-bold uppercase tracking-wide px-2 py-0.5 rounded-full bg-amber-100 text-amber-800">
              Not on sheet
            </span>
          ) : (
            <span className="text-[10px] font-bold uppercase tracking-wide px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800">
              On sheet
            </span>
          )}
          {eq.vector && (
            <span className="text-[10px] font-bold uppercase tracking-wide px-2 py-0.5 rounded-full bg-sky-100 text-sky-800">
              Vector
            </span>
          )}
        </div>
      </div>

      <div className="overflow-x-auto py-1 text-slate-900">
        <LatexBlock tex={eq.latex} displayMode />
      </div>

      {eq.assumes && (
        <p className="text-xs text-slate-500">
          <span className="font-semibold text-slate-600">Applies when: </span>
          {eq.assumes}
        </p>
      )}

      {derived && (
        <div className="rounded-lg bg-amber-50 p-3 space-y-2">
          <p className="text-xs font-semibold text-amber-900">
            Know how to derive it{eq.lo ? ` (LO ${eq.lo})` : ''}. Start from:
          </p>
          <div className="flex flex-col gap-1 text-slate-800">
            {eq.from.map((pid) => (
              <div key={pid} className="text-sm overflow-x-auto">
                <LatexBlock tex={byId[pid].latex} />
                <span className="ml-2 text-[11px] text-slate-500">{byId[pid].name}</span>
              </div>
            ))}
          </div>
          {eq.tip && <p className="text-xs text-amber-900">{eq.tip}</p>}
        </div>
      )}
    </div>
  );
}

export default function EquationSheetTab() {
  const [unit, setUnit] = useState('all');
  const [showDerived, setShowDerived] = useState(true);
  const [derivedOnly, setDerivedOnly] = useState(false);
  const [query, setQuery] = useState('');
  const [showRef, setShowRef] = useState(false);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return apEquations.filter((e) => {
      if (unit !== 'all' && e.unit !== unit) return false;
      if (!showDerived && !e.onSheet) return false;
      if (derivedOnly && e.onSheet) return false;
      if (q && !`${e.name} ${e.latex} ${e.assumes ?? ''}`.toLowerCase().includes(q)) return false;
      return true;
    });
  }, [unit, showDerived, derivedOnly, query]);

  const unitsToShow = AP_UNITS.filter(
    (u) => (unit === 'all' || u.id === unit) && filtered.some((e) => e.unit === u.id)
  );

  const derivedCount = apEquations.filter((e) => !e.onSheet).length;

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <BookOpen size={20} className="text-emerald-600" />
        <div>
          <h2 className="text-lg font-bold text-slate-800">AP Physics 1 Equation Sheet</h2>
          <p className="text-sm text-slate-500">
            The equations you get on exam day, using the same symbols — plus the {derivedCount} you
            have to derive yourself.
          </p>
        </div>
      </div>

      {/* Filters */}
      <div className="space-y-3">
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setUnit('all')}
            className={`px-3 py-1.5 rounded-lg text-sm transition-all ${
              unit === 'all'
                ? 'bg-slate-800 text-white shadow'
                : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'
            }`}
          >
            All units
          </button>
          {AP_UNITS.map((u) => (
            <button
              key={u.id}
              onClick={() => setUnit(u.id)}
              className={`px-3 py-1.5 rounded-lg text-sm transition-all ${
                unit === u.id
                  ? 'bg-slate-800 text-white shadow'
                  : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'
              }`}
            >
              {u.id}. {u.name}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-4">
          <label className="relative flex-1 min-w-[200px] max-w-sm">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search (e.g. torque, spring, pressure)"
              className="w-full pl-8 pr-3 py-2 text-sm rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-slate-300"
            />
          </label>
          <label className="flex items-center gap-2 text-sm text-slate-600">
            <input
              type="checkbox"
              checked={showDerived}
              onChange={(e) => {
                setShowDerived(e.target.checked);
                if (!e.target.checked) setDerivedOnly(false);
              }}
            />
            Show derived equations
          </label>
          <label className="flex items-center gap-2 text-sm text-slate-600">
            <input
              type="checkbox"
              checked={derivedOnly}
              onChange={(e) => {
                setDerivedOnly(e.target.checked);
                if (e.target.checked) setShowDerived(true);
              }}
            />
            Only what's NOT on the sheet
          </label>
        </div>
      </div>

      {/* Derived callout */}
      {showDerived && (
        <div className="flex gap-3 rounded-xl bg-amber-50 border border-amber-200 p-4">
          <AlertTriangle size={18} className="text-amber-600 shrink-0 mt-0.5" />
          <p className="text-sm text-amber-900">
            Equations marked <span className="font-semibold">Not on sheet</span> are "derived
            equations" from the course framework. They won't be printed on the exam, so you need to
            remember them or derive them from the sheet equations shown.
          </p>
        </div>
      )}

      {/* Equations grouped by unit */}
      {unitsToShow.length === 0 ? (
        <p className="text-sm text-slate-500">No equations match that search.</p>
      ) : (
        unitsToShow.map((u) => (
          <section key={u.id} className="space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-widest text-slate-400">
              Unit {u.id} · {u.name}
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3">
              {filtered
                .filter((e) => e.unit === u.id)
                .map((eq) => (
                  <EquationCard key={eq.id} eq={eq} />
                ))}
            </div>
          </section>
        ))
      )}

      {/* Constants & conventions */}
      <div className="rounded-xl border border-slate-200">
        <button
          onClick={() => setShowRef((s) => !s)}
          className="w-full flex items-center gap-2 px-4 py-3 text-sm font-semibold text-slate-700"
        >
          {showRef ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
          Constants &amp; exam conventions
        </button>
        {showRef && (
          <div className="px-4 pb-4 grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="space-y-2">
              {SHEET_CONSTANTS.map((c) => (
                <div key={c.label}>
                  <p className="text-xs text-slate-500">{c.label}</p>
                  <div className="text-sm text-slate-900 overflow-x-auto">
                    <LatexBlock tex={c.latex} />
                  </div>
                </div>
              ))}
            </div>
            <div>
              <p className="text-xs font-semibold text-slate-600 mb-2">
                Assume these unless the problem says otherwise:
              </p>
              <ul className="list-disc pl-5 space-y-1 text-sm text-slate-600">
                {SHEET_CONVENTIONS.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
