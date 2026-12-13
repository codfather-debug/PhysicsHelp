import { useState } from 'react';
import { Microscope, Layers, FlaskConical, BookOpen } from 'lucide-react';
import { TOPICS } from './data/problemSet';
import { useExaminer } from './hooks/useExaminer';
import TopicSelector from './components/TopicSelector';
import ProblemSelector from './components/ProblemSelector';
import WorkDisplay from './components/WorkDisplay';
import VariableSidebar from './components/VariableSidebar';
import UnitInspector from './components/UnitInspector';
import ScoreTracker from './components/ScoreTracker';
import LogicBlockBuilder from './components/LogicBlockBuilder';
import SandboxTab from './components/SandboxTab';
import EquationSheetTab from './components/EquationSheetTab';

const TABS = [
  { id: 'examiner', label: 'Medical Examiner', icon: Microscope },
  { id: 'scaffolding', label: 'Derivation Builder', icon: Layers },
  { id: 'sandbox', label: 'Sandbox', icon: FlaskConical },
  { id: 'equations', label: 'Equation Sheet', icon: BookOpen },
];

export default function App() {
  const [activeTab, setActiveTab] = useState('examiner');

  const {
    activeTopic,
    activeProblem,
    problems,
    flaggedStep,
    attempts,
    revealed,
    topicStats,
    selectTopic,
    selectProblem,
    flagStep,
    resetProblem,
    getStepStatus,
  } = useExaminer();

  return (
    <div className="min-h-screen bg-slate-100">
      {/* Header */}
      <header className="bg-slate-900 text-white px-6 py-4 shadow-lg">
        <div className="max-w-7xl mx-auto flex items-center justify-between flex-wrap gap-3">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-red-500 flex items-center justify-center text-lg">
              ☠
            </div>
            <div>
              <h1 className="text-lg font-bold tracking-tight">Physics Medical Examiner</h1>
              <p className="text-xs text-slate-400">Find the corpse. Fix the math.</p>
            </div>
          </div>
          <ScoreTracker topicStats={topicStats} />
        </div>
      </header>

      {/* Tab Bar */}
      <div className="bg-white border-b border-slate-200 px-6">
        <div className="max-w-7xl mx-auto flex gap-1">
          {TABS.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              onClick={() => setActiveTab(id)}
              className={`flex items-center gap-2 px-4 py-3 text-sm font-medium border-b-2 transition-colors ${
                activeTab === id
                  ? 'border-slate-800 text-slate-800'
                  : 'border-transparent text-slate-500 hover:text-slate-700 hover:border-slate-300'
              }`}
            >
              <Icon size={14} />
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-6">
        {activeTab === 'examiner' && (
          <div className="space-y-4">
            {/* Topic + Problem Selectors */}
            <div className="bg-white rounded-xl p-4 space-y-3 shadow-sm">
              <TopicSelector
                topics={TOPICS}
                activeTopic={activeTopic}
                onSelect={selectTopic}
              />
              <ProblemSelector
                problems={problems}
                activeProblemId={activeProblem.id}
                onSelect={selectProblem}
              />
            </div>

            {/* Two-column grid */}
            <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
              {/* Left: Work + Feedback */}
              <div className="xl:col-span-2 bg-white rounded-xl p-5 shadow-sm">
                <WorkDisplay
                  problem={activeProblem}
                  flaggedStep={flaggedStep}
                  revealed={revealed}
                  attempts={attempts}
                  getStepStatus={getStepStatus}
                  onFlagStep={flagStep}
                  onReset={resetProblem}
                />
              </div>

              {/* Right: Sidebar */}
              <div className="space-y-4">
                <VariableSidebar variableView={activeProblem.variableView} />
                <UnitInspector unitCheck={activeProblem.unitCheck} />
              </div>
            </div>
          </div>
        )}

        {activeTab === 'scaffolding' && (
          <div className="bg-white rounded-xl p-6 shadow-sm">
            <div className="mb-4">
              <h2 className="text-lg font-bold text-slate-800">Derivation Builder</h2>
              <p className="text-sm text-slate-500">
                Build the physics logic step-by-step: Define → Law → Algebra.
                Each stage unlocks after the previous is confirmed.
              </p>
            </div>
            <LogicBlockBuilder />
          </div>
        )}

        {activeTab === 'sandbox' && (
          <div className="bg-white rounded-xl p-6 shadow-sm">
            <SandboxTab />
          </div>
        )}

        {activeTab === 'equations' && (
          <div className="bg-white rounded-xl p-6 shadow-sm">
            <EquationSheetTab />
          </div>
        )}
      </main>

      <footer className="text-center text-xs text-slate-400 py-6">
        Physics Medical Examiner — Honors Physics Study Tool
      </footer>
    </div>
  );
}
