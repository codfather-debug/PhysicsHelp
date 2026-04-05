import { Lightbulb, Skull, Heart, RefreshCw } from 'lucide-react';
import LatexBlock from './LatexBlock';

export default function FeedbackPanel({ flaggedStep, revealed, attempts, onReset }) {
  if (!flaggedStep) {
    return (
      <div className="flex flex-col items-center justify-center h-40 text-slate-400 text-sm gap-2">
        <Skull size={28} className="text-slate-300" />
        <p className="font-medium">Click a step to flag the error</p>
        <p className="text-xs text-slate-300">
          One line contains a deliberate mistake. Can you find the corpse?
        </p>
      </div>
    );
  }

  if (!flaggedStep.isError) {
    return (
      <div className="rounded-xl border border-amber-200 bg-amber-50 p-4 space-y-2">
        <div className="flex items-center gap-2 text-amber-700 font-semibold">
          <Lightbulb size={16} />
          <span>Not quite — here's a hint</span>
        </div>
        <p className="text-sm text-amber-800">{flaggedStep.hint}</p>
        <p className="text-xs text-amber-600 mt-1">
          Attempts so far: {attempts.length}. Keep looking!
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="rounded-xl border border-green-300 bg-green-50 p-4 space-y-3">
        <div className="flex items-center gap-2 text-green-700 font-semibold">
          <Heart size={16} />
          <span>
            Resuscitated!{' '}
            {attempts.length === 1 ? '🎯 First try!' : `Found it in ${attempts.length} attempts.`}
          </span>
        </div>

        <div>
          <p className="text-xs font-semibold text-green-600 uppercase tracking-wide mb-1">
            The Algebra Trap
          </p>
          <p className="text-sm text-green-900">{flaggedStep.algebraTrap}</p>
        </div>

        <div>
          <p className="text-xs font-semibold text-green-600 uppercase tracking-wide mb-2">
            Corrected Derivation
          </p>
          <div className="bg-white rounded-lg p-3 border border-green-200 overflow-x-auto">
            <LatexBlock tex={flaggedStep.correctedLatex} displayMode={true} />
          </div>
        </div>
      </div>

      <button
        onClick={onReset}
        className="flex items-center gap-2 text-sm text-slate-500 hover:text-slate-700 transition-colors"
      >
        <RefreshCw size={14} />
        Try another pass
      </button>
    </div>
  );
}
