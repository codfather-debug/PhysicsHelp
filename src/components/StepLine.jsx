import { AlertCircle, CheckCircle, XCircle, MousePointer } from 'lucide-react';
import LatexBlock from './LatexBlock';

const STATUS_STYLES = {
  idle: 'bg-white border-slate-200 hover:border-blue-300 hover:bg-blue-50 cursor-pointer hover:shadow-sm',
  correct: 'bg-green-50 border-green-400 shadow-sm',
  wrong: 'bg-red-50 border-red-300',
  highlighted: 'bg-amber-50 border-amber-400 shadow-sm',
};

const STATUS_ICONS = {
  idle: null,
  correct: <CheckCircle size={16} className="text-green-500 shrink-0" />,
  wrong: <XCircle size={16} className="text-red-400 shrink-0" />,
  highlighted: <AlertCircle size={16} className="text-amber-500 shrink-0" />,
};

export default function StepLine({ step, index, status, onFlag, revealed }) {
  const isClickable = status === 'idle' && !revealed;

  return (
    <div
      onClick={() => isClickable && onFlag(index)}
      className={`flex items-start gap-3 p-3 rounded-lg border transition-all duration-200 group ${STATUS_STYLES[status]}`}
      title={isClickable ? 'Click to flag this step as the error' : undefined}
    >
      <span className="text-xs font-mono text-slate-400 mt-1 w-6 shrink-0 text-right">
        {index + 1}.
      </span>

      <div className="flex-1 min-w-0">
        <div className="text-xs text-slate-400 mb-1 font-medium uppercase tracking-wide">
          {step.label}
        </div>
        <div className="overflow-x-auto">
          <LatexBlock tex={step.latex} displayMode={true} />
        </div>
      </div>

      <div className="shrink-0 mt-1">
        {STATUS_ICONS[status] ||
          (isClickable && (
            <MousePointer
              size={14}
              className="text-slate-300 group-hover:text-blue-400 transition-colors"
            />
          ))}
      </div>
    </div>
  );
}
