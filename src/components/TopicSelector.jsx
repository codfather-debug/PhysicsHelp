import { Atom, ArrowRight, Zap, RotateCcw } from 'lucide-react';

const TOPIC_ICONS = {
  Kinematics: ArrowRight,
  Forces: Zap,
  Momentum: Atom,
  Rotational: RotateCcw,
};

const TOPIC_COLORS = {
  Kinematics: 'from-blue-500 to-blue-600',
  Forces: 'from-amber-500 to-amber-600',
  Momentum: 'from-purple-500 to-purple-600',
  Rotational: 'from-emerald-500 to-emerald-600',
};

export default function TopicSelector({ topics, activeTopic, onSelect }) {
  return (
    <div className="flex flex-wrap gap-2">
      {topics.map((topic) => {
        const Icon = TOPIC_ICONS[topic] || Atom;
        const isActive = topic === activeTopic;
        return (
          <button
            key={topic}
            onClick={() => onSelect(topic)}
            className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold transition-all duration-200 ${
              isActive
                ? `bg-gradient-to-r ${TOPIC_COLORS[topic]} text-white shadow-md scale-105`
                : 'bg-white text-slate-600 border border-slate-200 hover:border-slate-400 hover:bg-slate-50'
            }`}
          >
            <Icon size={14} />
            {topic}
          </button>
        );
      })}
    </div>
  );
}
