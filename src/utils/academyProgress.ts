import {
  BusinessKidsProgress,
  LessonProgressRecord,
  LessonTabId,
} from '../types';

export const POINTS_PER_LESSON = 20;
export const PASSING_SCORE_PERCENT = 70;

export function createEmptyLessonRecord(lessonId: number): LessonProgressRecord {
  return {
    lessonId,
    visitedTabs: ['learn'],
    completedGoals: [],
    exerciseAnswers: {},
    quizAnswers: {},
    quizSubmitted: false,
    passed: false,
    attempts: 0,
  };
}

export function createInitialAcademyProgress(studentName?: string): BusinessKidsProgress {
  return {
    currentLessonId: 1,
    currentTab: 'learn',
    points: 0,
    lessons: {
      1: createEmptyLessonRecord(1),
    },
    unlockedMedals: [],
    studentName: studentName?.trim() || undefined,
  };
}

function mapLegacyTabId(tab: string | undefined): LessonTabId {
  if (tab === 'notes' || tab === 'notebook' || tab === 'example') return 'notes';
  if (tab === 'apply' || tab === 'quiz') return 'apply';
  return 'learn';
}

export function normalizeAcademyProgress(
  raw?: Partial<BusinessKidsProgress> | null
): BusinessKidsProgress {
  const base = createInitialAcademyProgress();
  if (!raw || typeof raw !== 'object') return base;

  const normalizedLessons: Record<number, LessonProgressRecord> = {};
  if (raw.lessons && typeof raw.lessons === 'object') {
    for (const [key, val] of Object.entries(raw.lessons)) {
      const id = Number(key);
      if (id >= 1 && id <= 15 && val && typeof val === 'object') {
        const mappedTabs =
          Array.isArray(val.visitedTabs) && val.visitedTabs.length > 0
            ? Array.from(new Set(val.visitedTabs.map((tab) => mapLegacyTabId(String(tab)))))
            : (['learn'] as LessonTabId[]);

        if (!mappedTabs.includes('learn')) {
          mappedTabs.unshift('learn');
        }

        normalizedLessons[id] = {
          lessonId: id,
          visitedTabs: mappedTabs,
          completedGoals: Array.isArray(val.completedGoals) ? val.completedGoals : [],
          exerciseAnswers:
            val.exerciseAnswers && typeof val.exerciseAnswers === 'object'
              ? val.exerciseAnswers
              : {},
          quizAnswers:
            val.quizAnswers && typeof val.quizAnswers === 'object'
              ? val.quizAnswers
              : {},
          quizSubmitted: Boolean(val.quizSubmitted),
          lastScorePercent:
            typeof val.lastScorePercent === 'number' && Number.isFinite(val.lastScorePercent)
              ? val.lastScorePercent
              : undefined,
          bestScorePercent:
            typeof val.bestScorePercent === 'number' && Number.isFinite(val.bestScorePercent)
              ? val.bestScorePercent
              : undefined,
          passed: Boolean(val.passed),
          completedAt: typeof val.completedAt === 'string' ? val.completedAt : undefined,
          attempts:
            typeof val.attempts === 'number' && Number.isFinite(val.attempts)
              ? Math.max(0, Math.floor(val.attempts))
              : 0,
        };
      }
    }
  }

  if (!normalizedLessons[1]) {
    normalizedLessons[1] = createEmptyLessonRecord(1);
  }

  const currentLessonId =
    typeof raw.currentLessonId === 'number' &&
    Number.isInteger(raw.currentLessonId) &&
    raw.currentLessonId >= 1 &&
    raw.currentLessonId <= 15
      ? raw.currentLessonId
      : 1;

  const currentTab: LessonTabId = mapLegacyTabId(
    typeof raw.currentTab === 'string' ? raw.currentTab : undefined
  );

  const completedCount = Object.values(normalizedLessons).filter((l) => l.passed).length;
  const computedMinPoints = completedCount * POINTS_PER_LESSON;
  const rawPoints =
    typeof raw.points === 'number' && Number.isFinite(raw.points) ? Math.max(0, raw.points) : 0;

  return {
    currentLessonId,
    currentTab,
    points: Math.max(computedMinPoints, rawPoints),
    lessons: normalizedLessons,
    unlockedMedals: Array.isArray(raw.unlockedMedals)
      ? raw.unlockedMedals.filter((m): m is string => typeof m === 'string')
      : [],
    certificateEarnedAt:
      typeof raw.certificateEarnedAt === 'string' ? raw.certificateEarnedAt : undefined,
    studentName: typeof raw.studentName === 'string' ? raw.studentName : undefined,
  };
}

export function isLessonCompleted(progress: BusinessKidsProgress, lessonId: number): boolean {
  return Boolean(progress.lessons[lessonId]?.passed);
}

export function isLessonUnlocked(progress: BusinessKidsProgress, lessonId: number): boolean {
  if (lessonId <= 1) return true;
  return isLessonCompleted(progress, lessonId - 1);
}
