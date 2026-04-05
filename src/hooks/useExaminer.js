import { useState, useCallback } from 'react';
import { TOPICS, problemSet } from '../data/problemSet';

export function useExaminer() {
  const [activeTopic, setActiveTopic] = useState(TOPICS[0]);
  const [activeProblemId, setActiveProblemId] = useState(
    problemSet[TOPICS[0]][0].id
  );
  const [flaggedIndex, setFlaggedIndex] = useState(null);
  const [attempts, setAttempts] = useState([]);
  const [revealed, setRevealed] = useState(false);
  const [topicStats, setTopicStats] = useState(
    Object.fromEntries(TOPICS.map((t) => [t, { hits: 0, total: 0 }]))
  );

  const problems = problemSet[activeTopic];
  const activeProblem = problems.find((p) => p.id === activeProblemId) || problems[0];

  const selectTopic = useCallback((topic) => {
    setActiveTopic(topic);
    setActiveProblemId(problemSet[topic][0].id);
    setFlaggedIndex(null);
    setAttempts([]);
    setRevealed(false);
  }, []);

  const selectProblem = useCallback((id) => {
    setActiveProblemId(id);
    setFlaggedIndex(null);
    setAttempts([]);
    setRevealed(false);
  }, []);

  const flagStep = useCallback(
    (index) => {
      if (revealed) return;

      const step = activeProblem.steps[index];
      const wasCorrect = step.isError;

      setFlaggedIndex(index);
      setAttempts((prev) => [...prev, { index, wasCorrect }]);

      if (wasCorrect) {
        setRevealed(true);
        setTopicStats((prev) => ({
          ...prev,
          [activeTopic]: {
            hits: prev[activeTopic].hits + (attempts.length === 0 ? 1 : 0),
            total: prev[activeTopic].total + 1,
          },
        }));
      }
    },
    [revealed, activeProblem, activeTopic, attempts]
  );

  const resetProblem = useCallback(() => {
    setFlaggedIndex(null);
    setAttempts([]);
    setRevealed(false);
  }, []);

  const getStepStatus = useCallback(
    (index) => {
      if (flaggedIndex === index) {
        return activeProblem.steps[index].isError ? 'correct' : 'wrong';
      }
      if (revealed && activeProblem.steps[index].isError) {
        return 'highlighted';
      }
      return 'idle';
    },
    [flaggedIndex, revealed, activeProblem]
  );

  const flaggedStep = flaggedIndex !== null ? activeProblem.steps[flaggedIndex] : null;
  const firstTrySuccess =
    attempts.length === 1 && attempts[0].wasCorrect;

  return {
    activeTopic,
    activeProblem,
    problems,
    flaggedIndex,
    flaggedStep,
    attempts,
    revealed,
    topicStats,
    firstTrySuccess,
    selectTopic,
    selectProblem,
    flagStep,
    resetProblem,
    getStepStatus,
  };
}
