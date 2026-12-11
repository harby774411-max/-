import { SkinType } from '../types';
import { applyAnswer, getInitialScores, getQuestion } from '../data/skinTest';

export interface SkinTestResult {
  primaryType: Exclude<SkinType, 'sensitive' | 'all'>;
  confidence: 'محدودة' | 'متوسطة' | 'جيدة';
  confidenceScore: number;
  scores: Record<string, number>;
  sensitivity: boolean;
  dehydration: boolean;
  answeredCount: number;
  isPreliminary: boolean;
}

export function calculateSkinTestResult(answers: Record<string, string>): SkinTestResult {
  let scores = getInitialScores();
  let sensitivityScore = 0;
  let dehydrationScore = 0;
  Object.entries(answers).forEach(([questionId, optionId]) => {
    const question = getQuestion(questionId);
    if (!question) return;
    const applied = applyAnswer(scores, question, optionId);
    scores = applied.scores;
    sensitivityScore += applied.sensitivity;
    dehydrationScore += applied.dehydration;
  });

  const ranked = Object.entries(scores).sort((a, b) => b[1] - a[1]);
  const [winner, runnerUp] = ranked;
  const total = ranked.reduce((sum, [, value]) => sum + value, 0);
  const gap = (winner?.[1] || 0) - (runnerUp?.[1] || 0);
  const confidenceScore = Math.max(0, Math.min(100, Math.round((winner?.[1] || 0) / Math.max(total, 1) * 70 + gap * 8 + Object.keys(answers).length * 3)));
  const confidence = confidenceScore >= 70 ? 'جيدة' : confidenceScore >= 45 ? 'متوسطة' : 'محدودة';

  return {
    primaryType: (winner?.[0] || 'normal') as Exclude<SkinType, 'sensitive' | 'all'>,
    confidence,
    confidenceScore,
    scores,
    sensitivity: sensitivityScore >= 2,
    dehydration: dehydrationScore >= 1,
    answeredCount: Object.keys(answers).length,
    isPreliminary: Object.keys(answers).length < 3 || confidence === 'محدودة',
  };
}

export function answerAndScore(answers: Record<string, string>, questionId: string, optionId: string) {
  return calculateSkinTestResult({ ...answers, [questionId]: optionId });
}
