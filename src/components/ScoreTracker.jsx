import { Award, Target } from 'lucide-react';
import { TOPICS } from '../data/problemSet';

export default function ScoreTracker({ topicStats }) {
  const total = TOPICS.reduce((sum, t) => sum + topicStats[t].total, 0);
  if (total === 0) return null;

  return (
    <div className="flex flex-wrap gap-2 items-center">
      <div className="flex items-center gap-1 text-xs text-slate-500">
        <Target size={12} />
        <span>Progress:</span>
      </div>
      {TOPICS.map((topic) => {
        const { hits, total } = topicStats[topic];
        if (total === 0) return null;
        const pct = Math.round((hits / total) * 100);
        const color =
          pct === 100
            ? 'bg-green-100 text-green-700 border-green-200'
            : pct >= 60
            ? 'bg-amber-100 text-amber-700 border-amber-200'
            : 'bg-red-100 text-red-700 border-red-200';

        return (
          <span
            key={topic}
            className={`flex items-center gap-1 px-2 py-0.5 rounded-full border text-xs font-medium ${color}`}
          >
            {pct === 100 && <Award size={10} />}
            {topic}: {hits}/{total}
          </span>
        );
      })}
    </div>
  );
}
