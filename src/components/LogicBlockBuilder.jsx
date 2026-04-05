import { useState } from 'react';
import { CheckCircle, XCircle, ChevronRight, Trophy, RefreshCw } from 'lucide-react';
import LatexBlock from './LatexBlock';
import { TOPICS } from '../data/problemSet';
import { scaffoldingSet } from '../data/scaffoldingSet';
import TopicSelector from './TopicSelector';
import { useScaffolding } from '../hooks/useScaffolding';

const STAGE_COLORS = {
  system: { bg: 'bg-blue-50', border: 'border-blue-200', label: 'text-blue-700', icon: 'text-blue-500' },
  law: { bg: 'bg-purple-50', border: 'border-purple-200', label: 'text-purple-700', icon: 'text-purple-500' },
  algebra: { bg: 'bg-emerald-50', border: 'border-emerald-200', label: 'text-emerald-700', icon: 'text-emerald-500' },
};

export default function LogicBlockBuilder() {
  const {
    activeTopic,
    activeProblem,
    problems,
    selections,
    submitted,
    completed,
    selectTopic,
    selectOption,
    submitStage,
    resetProblem,
    getStageResult,
  } = useScaffolding();

  if (!activeProblem) {
    return (
      <div className="text-center text-slate-400 py-16">
        No scaffolding problems available for this topic yet.
      </div>
    );
  }

  const availableTopics = TOPICS.filter((t) => scaffoldingSet[t]?.length > 0);

  return (
    <div className="space-y-6">
      <div className="space-y-3">
        <TopicSelector
          topics={availableTopics}
          activeTopic={activeTopic}
          onSelect={selectTopic}
        />
        <div className="bg-slate-800 rounded-xl p-4 text-slate-300 text-sm leading-relaxed">
          <span className="text-xs font-semibold uppercase tracking-widest text-slate-500 block mb-1">
            Scenario
          </span>
          {activeProblem.scenario}
        </div>
      </div>

      {completed && (
        <div className="rounded-xl border border-yellow-300 bg-yellow-50 p-4 flex items-center gap-3">
          <Trophy size={24} className="text-yellow-500 shrink-0" />
          <div>
            <p className="font-semibold text-yellow-800">Derivation Complete!</p>
            <p className="text-sm text-yellow-700 mt-1">{activeProblem.completionNote}</p>
          </div>
        </div>
      )}

      <div className="space-y-4">
        {activeProblem.stages.map((stage, stageIndex) => {
          const colors = STAGE_COLORS[stage.id] || STAGE_COLORS.algebra;
          const result = getStageResult(stage.id);
          const isSubmitted = submitted[stage.id];
          const selectedId = selections[stage.id];
          const prevStageId = stageIndex > 0 ? activeProblem.stages[stageIndex - 1].id : null;
          const isUnlocked = stageIndex === 0 || submitted[prevStageId];

          return (
            <div
              key={stage.id}
              className={`rounded-xl border-2 transition-all duration-300 overflow-hidden ${
                isUnlocked
                  ? `${colors.bg} ${colors.border}`
                  : 'bg-slate-50 border-slate-200 opacity-60'
              }`}
            >
              <div className="px-4 py-3 flex items-center gap-2">
                <ChevronRight size={14} className={colors.icon} />
                <span className={`font-semibold text-sm ${colors.label}`}>
                  {stage.label}
                </span>
                {result === 'correct' && (
                  <CheckCircle size={14} className="text-green-500 ml-auto" />
                )}
                {result === 'wrong' && (
                  <XCircle size={14} className="text-red-400 ml-auto" />
                )}
              </div>

              {isUnlocked && (
                <div className="px-4 pb-4 space-y-3">
                  <p className="text-sm text-slate-600">{stage.prompt}</p>

                  <div className="space-y-2">
                    {stage.options.map((option) => {
                      const isSelected = selectedId === option.id;
                      const showResult = isSubmitted && isSelected;

                      let optStyle = 'bg-white border-slate-200 hover:border-slate-400 cursor-pointer';
                      if (isSelected && !isSubmitted) optStyle = 'bg-white border-slate-500 ring-2 ring-slate-400';
                      if (showResult && option.correct) optStyle = 'bg-green-50 border-green-400';
                      if (showResult && !option.correct) optStyle = 'bg-red-50 border-red-300';

                      return (
                        <div
                          key={option.id}
                          onClick={() => !isSubmitted && selectOption(stage.id, option.id)}
                          className={`rounded-lg border-2 p-3 transition-all duration-150 ${optStyle} ${
                            isSubmitted ? 'cursor-default' : ''
                          }`}
                        >
                          {option.latex ? (
                            <div className="overflow-x-auto">
                              <LatexBlock tex={option.latex} displayMode={false} />
                            </div>
                          ) : (
                            <p className="text-sm text-slate-700">{option.text}</p>
                          )}
                        </div>
                      );
                    })}
                  </div>

                  {!isSubmitted && selectedId && (
                    <button
                      onClick={() => submitStage(stage.id)}
                      className="px-4 py-2 bg-slate-800 text-white text-sm rounded-lg hover:bg-slate-700 transition-colors"
                    >
                      Confirm Selection
                    </button>
                  )}

                  {isSubmitted && result === 'wrong' && (
                    <div className="rounded-lg bg-amber-50 border border-amber-200 p-3">
                      <p className="text-xs font-semibold text-amber-700 mb-1">Hint</p>
                      <p className="text-sm text-amber-800">{stage.hint}</p>
                    </div>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>

      <button
        onClick={resetProblem}
        className="flex items-center gap-2 text-sm text-slate-500 hover:text-slate-700 transition-colors"
      >
        <RefreshCw size={14} />
        Reset problem
      </button>
    </div>
  );
}
