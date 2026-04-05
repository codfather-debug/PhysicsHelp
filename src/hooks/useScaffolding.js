import { useState, useCallback } from 'react';
import { TOPICS } from '../data/problemSet';
import { scaffoldingSet } from '../data/scaffoldingSet';

export function useScaffolding() {
  const [activeTopic, setActiveTopic] = useState(TOPICS[0]);
  const [activeProblemId, setActiveProblemId] = useState(
    scaffoldingSet[TOPICS[0]][0].id
  );
  const [selections, setSelections] = useState({});
  const [submitted, setSubmitted] = useState({});
  const [completed, setCompleted] = useState(false);

  const problems = scaffoldingSet[activeTopic] || [];
  const activeProblem = problems.find((p) => p.id === activeProblemId) || problems[0];

  const selectTopic = useCallback((topic) => {
    const topicProblems = scaffoldingSet[topic] || [];
    setActiveTopic(topic);
    setActiveProblemId(topicProblems[0]?.id || '');
    setSelections({});
    setSubmitted({});
    setCompleted(false);
  }, []);

  const selectOption = useCallback((stageId, optionId) => {
    if (submitted[stageId]) return;
    setSelections((prev) => ({ ...prev, [stageId]: optionId }));
  }, [submitted]);

  const submitStage = useCallback(
    (stageId) => {
      if (!selections[stageId] || submitted[stageId]) return;
      setSubmitted((prev) => ({ ...prev, [stageId]: true }));

      if (activeProblem) {
        const allStageIds = activeProblem.stages.map((s) => s.id);
        const allSubmitted = allStageIds.every(
          (id) => id === stageId || submitted[id]
        );
        if (allSubmitted) {
          const allCorrect = activeProblem.stages.every((stage) => {
            const selectedId = stage.id === stageId ? selections[stageId] : selections[stage.id];
            const correctOpt = stage.options.find((o) => o.correct);
            return selectedId === correctOpt?.id;
          });
          if (allCorrect) setCompleted(true);
        }
      }
    },
    [selections, submitted, activeProblem]
  );

  const resetProblem = useCallback(() => {
    setSelections({});
    setSubmitted({});
    setCompleted(false);
  }, []);

  const getStageResult = useCallback(
    (stageId) => {
      if (!submitted[stageId]) return null;
      const stage = activeProblem?.stages.find((s) => s.id === stageId);
      if (!stage) return null;
      const correctOpt = stage.options.find((o) => o.correct);
      return selections[stageId] === correctOpt?.id ? 'correct' : 'wrong';
    },
    [submitted, selections, activeProblem]
  );

  return {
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
  };
}
