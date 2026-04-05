import { BookOpen } from 'lucide-react';

export default function ProblemSelector({ problems, activeProblemId, onSelect }) {
  return (
    <div className="flex flex-wrap gap-2">
      {problems.map((problem) => {
        const isActive = problem.id === activeProblemId;
        return (
          <button
            key={problem.id}
            onClick={() => onSelect(problem.id)}
            className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm transition-all duration-150 ${
              isActive
                ? 'bg-slate-800 text-white shadow'
                : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-100'
            }`}
          >
            <BookOpen size={12} />
            {problem.title}
          </button>
        );
      })}
    </div>
  );
}
