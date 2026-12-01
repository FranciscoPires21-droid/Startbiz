import {
  BusinessKidsLesson,
  BusinessKidsModuleMeta,
  BusinessKidsProgress,
  LessonProgressRecord,
  QuizOptionKey,
} from '../types';
import { MODULE_1_LESSONS } from './lessons/module1';
import { MODULE_2_LESSONS } from './lessons/module2';
import { MODULE_3_LESSONS } from './lessons/module3';
import { MODULE_4_LESSONS } from './lessons/module4';
import {
  POINTS_PER_LESSON,
  PASSING_SCORE_PERCENT,
  createEmptyLessonRecord,
  createInitialAcademyProgress,
  normalizeAcademyProgress,
  isLessonCompleted,
  isLessonUnlocked,
} from '../utils/academyProgress';

export {
  POINTS_PER_LESSON,
  PASSING_SCORE_PERCENT,
  createEmptyLessonRecord,
  createInitialAcademyProgress,
  normalizeAcademyProgress,
  isLessonCompleted,
  isLessonUnlocked,
};

export const BUSINESS_KIDS_MODULES: BusinessKidsModuleMeta[] = [
  {
    id: 1,
    title: 'Módulo 1 — Conhecer os negócios',
    subtitle: 'O que é uma empresa, ser empreendedor e descobrir oportunidades.',
    medalId: 'medal_mod_1',
    medalTitle: 'Explorador de Negócios',
    medalDescription: 'Concluíste as 3 aulas do Módulo 1 (Conhecer os negócios).',
    lessonIds: [1, 2, 3],
  },
  {
    id: 2,
    title: 'Módulo 2 — Criar uma empresa',
    subtitle: 'Ideias úteis, conhecer clientes e estudar a concorrência.',
    medalId: 'medal_mod_2',
    medalTitle: 'Arquiteto de Empresas',
    medalDescription: 'Concluíste as 3 aulas do Módulo 2 (Criar uma empresa).',
    lessonIds: [4, 5, 6],
  },
  {
    id: 3,
    title: 'Módulo 3 — Construir uma marca',
    subtitle: 'Identidade visual, logótipo, produto de qualidade e preços.',
    medalId: 'medal_mod_3',
    medalTitle: 'Construtor de Marcas',
    medalDescription: 'Concluíste as 3 aulas do Módulo 3 (Construir uma marca).',
    lessonIds: [7, 8, 9],
  },
  {
    id: 4,
    title: 'Módulo 4 — Gerir uma empresa',
    subtitle: 'Marketing, vendas, atendimento, finanças, sustentabilidade e Pitch final.',
    medalId: 'medal_mod_4',
    medalTitle: 'Jovem Gestor Business Kids',
    medalDescription: 'Concluíste todas as 6 aulas do Módulo 4 (Gerir uma empresa).',
    lessonIds: [10, 11, 12, 13, 14, 15],
  },
];

export const BUSINESS_KIDS_LESSONS: BusinessKidsLesson[] = [
  ...MODULE_1_LESSONS,
  ...MODULE_2_LESSONS,
  ...MODULE_3_LESSONS,
  ...MODULE_4_LESSONS,
];

export function getLessonById(lessonId: number): BusinessKidsLesson {
  return (
    BUSINESS_KIDS_LESSONS.find((l) => l.id === lessonId) || BUSINESS_KIDS_LESSONS[0]
  );
}

export interface GradeTierResult {
  scorePercent: number;
  correctCount: number;
  totalQuestions: number;
  passed: boolean;
  label: 'Precisas de rever' | 'Em desenvolvimento' | 'Muito bem!' | 'Excelente!';
  tone: 'retry' | 'developing' | 'good' | 'excellent';
}

export function getGradeTier(scorePercent: number): Omit<GradeTierResult, 'scorePercent' | 'correctCount' | 'totalQuestions'> {
  if (scorePercent >= 90) {
    return { passed: true, label: 'Excelente!', tone: 'excellent' };
  }
  if (scorePercent >= 70) {
    return { passed: true, label: 'Muito bem!', tone: 'good' };
  }
  if (scorePercent >= 50) {
    return { passed: false, label: 'Em desenvolvimento', tone: 'developing' };
  }
  return { passed: false, label: 'Precisas de rever', tone: 'retry' };
}

export function evaluateQuizAnswers(
  lesson: BusinessKidsLesson,
  answers: Record<string, QuizOptionKey>
): GradeTierResult {
  const totalQuestions = lesson.quiz.length;
  let correctCount = 0;

  for (const q of lesson.quiz) {
    if (answers[q.id] === q.correctKey) {
      correctCount += 1;
    }
  }

  const scorePercent =
    totalQuestions > 0 ? Math.round((correctCount / totalQuestions) * 100) : 0;
  const tier = getGradeTier(scorePercent);

  return {
    scorePercent,
    correctCount,
    totalQuestions,
    ...tier,
  };
}

export function syncMedalsAndCertificate(
  progress: BusinessKidsProgress
): {
  unlockedMedals: string[];
  newlyUnlockedMedalIds: string[];
  certificateEarnedAt?: string;
  justEarnedCertificate: boolean;
} {
  const existing = new Set(progress.unlockedMedals || []);
  const newlyUnlockedMedalIds: string[] = [];

  for (const mod of BUSINESS_KIDS_MODULES) {
    const allModuleDone = mod.lessonIds.every((id) => isLessonCompleted(progress, id));
    if (allModuleDone && !existing.has(mod.medalId)) {
      existing.add(mod.medalId);
      newlyUnlockedMedalIds.push(mod.medalId);
    }
  }

  const all15Done = BUSINESS_KIDS_LESSONS.every((l) => isLessonCompleted(progress, l.id));
  const certificateEarnedAt =
    progress.certificateEarnedAt ||
    (all15Done ? new Date().toISOString() : undefined);
  const justEarnedCertificate = Boolean(all15Done && !progress.certificateEarnedAt);

  return {
    unlockedMedals: Array.from(existing),
    newlyUnlockedMedalIds,
    certificateEarnedAt,
    justEarnedCertificate,
  };
}

export function computeAcademyOverview(progress: BusinessKidsProgress) {
  const totalLessons = BUSINESS_KIDS_LESSONS.length;
  const completedLessonIds = BUSINESS_KIDS_LESSONS.filter((l) =>
    isLessonCompleted(progress, l.id)
  ).map((l) => l.id);
  const completedCount = completedLessonIds.length;
  const overallPercent = Math.round((completedCount / totalLessons) * 100);
  const nextAvailableLesson =
    BUSINESS_KIDS_LESSONS.find(
      (l) => isLessonUnlocked(progress, l.id) && !isLessonCompleted(progress, l.id)
    ) || BUSINESS_KIDS_LESSONS[totalLessons - 1];

  return {
    totalLessons,
    completedCount,
    completedLessonIds,
    overallPercent,
    points: progress.points,
    unlockedMedals: progress.unlockedMedals,
    hasCertificate: completedCount === totalLessons,
    nextAvailableLessonId: nextAvailableLesson.id,
  };
}

export function getLessonCompletionSteps(
  _lesson: BusinessKidsLesson,
  record: LessonProgressRecord
) {
  const visitedSet = new Set(record.visitedTabs);
  const hasLearn = visitedSet.has('learn');
  const hasNotes = visitedSet.has('notes');
  const hasApplyPassed = Boolean(record.passed);

  const stepsDone =
    (hasLearn ? 1 : 0) +
    (hasNotes ? 1 : 0) +
    (hasApplyPassed ? 1 : 0);

  return {
    hasLearn,
    hasNotes,
    hasApplyPassed,
    percent: Math.round((stepsDone / 3) * 100),
  };
}
