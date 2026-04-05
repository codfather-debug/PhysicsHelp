import StepLine from './StepLine';
import FeedbackPanel from './FeedbackPanel';

export default function WorkDisplay({
  problem,
  flaggedStep,
  revealed,
  attempts,
  getStepStatus,
  onFlagStep,
  onReset,
}) {
  return (
    <div className="space-y-4">
      <div className="bg-slate-800 rounded-xl p-4 text-sm text-slate-300 leading-relaxed">
        <span className="text-xs font-semibold uppercase tracking-widest text-slate-500 block mb-1">
          Scenario
        </span>
        {problem.scenario}
      </div>

      <div className="space-y-2">
        <p className="text-xs font-semibold uppercase tracking-widest text-slate-400">
          Student Work — Find the Error
        </p>
        {problem.steps.map((step, i) => (
          <StepLine
            key={step.id}
            step={step}
            index={i}
            status={getStepStatus(i)}
            onFlag={onFlagStep}
            revealed={revealed}
          />
        ))}
      </div>

      <div className="pt-2 border-t border-slate-100">
        <p className="text-xs font-semibold uppercase tracking-widest text-slate-400 mb-3">
          Feedback
        </p>
        <FeedbackPanel
          flaggedStep={flaggedStep}
          revealed={revealed}
          attempts={attempts}
          onReset={onReset}
        />
      </div>
    </div>
  );
}
