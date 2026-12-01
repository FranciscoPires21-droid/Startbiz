import { describe, expect, it } from 'vitest';
import {
  BUSINESS_KIDS_LESSONS,
  BUSINESS_KIDS_MODULES,
  POINTS_PER_LESSON,
  computeAcademyOverview,
  createInitialAcademyProgress,
  evaluateQuizAnswers,
  getGradeTier,
  getLessonCompletionSteps,
  isLessonUnlocked,
  normalizeAcademyProgress,
  syncMedalsAndCertificate,
} from '../../data/businessKidsLessons';
import { BusinessKidsProgress, QuizOptionKey } from '../../types';

describe('Business Kids 15-Lesson Curriculum & Engine', () => {
  it('defines 15 sequential lessons across 4 modules with tables/schemas, kidsFunExample, and 4 questions (2-3 options) each', () => {
    expect(BUSINESS_KIDS_LESSONS).toHaveLength(15);
    expect(BUSINESS_KIDS_MODULES).toHaveLength(4);

    const expectedIds = Array.from({ length: 15 }, (_, i) => i + 1);
    expect(BUSINESS_KIDS_LESSONS.map((l) => l.id)).toEqual(expectedIds);

    for (const lesson of BUSINESS_KIDS_LESSONS) {
      expect(lesson.title.trim().length).toBeGreaterThan(3);
      expect(lesson.intro.trim().length).toBeGreaterThan(20);
      expect(lesson.kidsFunExample).toBeDefined();
      expect((lesson.kidsFunExample ?? '').trim().length).toBeGreaterThan(15);
      expect(lesson.explanationSections.length).toBeGreaterThanOrEqual(1);
      expect(lesson.notebook.summaryPoints.length).toBeGreaterThanOrEqual(3);
      expect(lesson.notebook.definitions.length).toBeGreaterThanOrEqual(2);
      expect(lesson.notebook.openQuestions.length).toBeGreaterThanOrEqual(3);
      expect(lesson.notebook.tables.length).toBeGreaterThanOrEqual(1);
      expect(lesson.notebook.schemas.length).toBeGreaterThanOrEqual(1);
      expect(lesson.examples.length).toBeGreaterThanOrEqual(1);
      expect(lesson.learningGoals.length).toBeGreaterThanOrEqual(3);
      expect(lesson.quiz).toHaveLength(4);

      const questionIds = new Set<string>();
      for (const q of lesson.quiz) {
        expect(questionIds.has(q.id)).toBe(false);
        questionIds.add(q.id);
        expect(q.options.length).toBeGreaterThanOrEqual(2);
        expect(q.options.length).toBeLessThanOrEqual(3);
        const expectedKeys = q.options.length === 2 ? ['A', 'B'] : ['A', 'B', 'C'];
        const keys = q.options.map((o) => o.key);
        expect(keys).toEqual(expectedKeys);
        expect(expectedKeys).toContain(q.correctKey);
        const uniqueTexts = new Set(q.options.map((o) => o.text.trim()));
        expect(uniqueTexts.size).toBe(q.options.length);
        expect(q.explanationCorrect.trim().length).toBeGreaterThan(10);
        expect(q.explanationWrong.trim().length).toBeGreaterThan(10);
      }
    }
  });

  it('computes exact grade classification tiers and pass threshold (>=70%, e.g. 3/4 = 75%)', () => {
    expect(getGradeTier(0)).toEqual({ passed: false, label: 'Precisas de rever', tone: 'retry' });
    expect(getGradeTier(25)).toEqual({ passed: false, label: 'Precisas de rever', tone: 'retry' });
    expect(getGradeTier(50)).toEqual({ passed: false, label: 'Em desenvolvimento', tone: 'developing' });
    expect(getGradeTier(75)).toEqual({ passed: true, label: 'Muito bem!', tone: 'good' });
    expect(getGradeTier(100)).toEqual({ passed: true, label: 'Excelente!', tone: 'excellent' });

    const lesson9 = BUSINESS_KIDS_LESSONS[8]; // Aula 9 — Como definir os preços?
    const allCorrect: Record<string, QuizOptionKey> = {};
    lesson9.quiz.forEach((q) => {
      allCorrect[q.id] = q.correctKey;
    });
    const perfect = evaluateQuizAnswers(lesson9, allCorrect);
    expect(perfect.scorePercent).toBe(100);
    expect(perfect.passed).toBe(true);
    expect(perfect.label).toBe('Excelente!');

    // 3 out of 4 correct = 75% => passed
    const threeOfFour: Record<string, QuizOptionKey> = { ...allCorrect };
    const firstQ = lesson9.quiz[0];
    threeOfFour[firstQ.id] = firstQ.options.find((o) => o.key !== firstQ.correctKey)!.key;
    const partial = evaluateQuizAnswers(lesson9, threeOfFour);
    expect(partial.correctCount).toBe(3);
    expect(partial.scorePercent).toBe(75);
    expect(partial.passed).toBe(true);
  });

  it('normalizes legacy tab IDs, computes 3-step completion, enforces locking, medals, +20 pts, and certificate', () => {
    let progress: BusinessKidsProgress = createInitialAcademyProgress('Mariana');
    expect(isLessonUnlocked(progress, 1)).toBe(true);
    expect(isLessonUnlocked(progress, 2)).toBe(false);

    // Complete Module 1 (Lessons 1, 2, 3) using legacy tab names to test migration
    for (const id of [1, 2, 3]) {
      progress = {
        ...progress,
        points: progress.points + POINTS_PER_LESSON,
        lessons: {
          ...progress.lessons,
          [id]: {
            lessonId: id,
            visitedTabs: ['explanation', 'notebook', 'example', 'quiz'] as unknown as BusinessKidsProgress['lessons'][number]['visitedTabs'],
            completedGoals: [],
            exerciseAnswers: {},
            quizAnswers: {},
            quizSubmitted: true,
            lastScorePercent: 75,
            bestScorePercent: 75,
            passed: true,
            attempts: 1,
          },
        },
      };
    }

    const normalizedMod1 = normalizeAcademyProgress(progress);
    expect(normalizedMod1.lessons[1].visitedTabs).toEqual(['learn', 'notes', 'apply']);
    expect(
      getLessonCompletionSteps(BUSINESS_KIDS_LESSONS[0], normalizedMod1.lessons[1])
    ).toEqual({
      hasLearn: true,
      hasNotes: true,
      hasApplyPassed: true,
      percent: 100,
    });

    expect(isLessonUnlocked(normalizedMod1, 4)).toBe(true);
    expect(isLessonUnlocked(normalizedMod1, 5)).toBe(false);

    const mod1Sync = syncMedalsAndCertificate(normalizedMod1);
    expect(mod1Sync.unlockedMedals).toContain('medal_mod_1');
    expect(mod1Sync.unlockedMedals).not.toContain('medal_mod_2');
    expect(mod1Sync.certificateEarnedAt).toBeUndefined();

    // Complete remaining lessons 4..15
    for (let id = 4; id <= 15; id += 1) {
      progress = {
        ...progress,
        points: progress.points + POINTS_PER_LESSON,
        lessons: {
          ...progress.lessons,
          [id]: {
            lessonId: id,
            visitedTabs: ['learn', 'notes', 'apply'],
            completedGoals: [],
            exerciseAnswers: {},
            quizAnswers: {},
            quizSubmitted: true,
            lastScorePercent: 100,
            bestScorePercent: 100,
            passed: true,
            attempts: 1,
          },
        },
      };
    }

    const fullSync = syncMedalsAndCertificate(progress);
    expect(fullSync.unlockedMedals).toHaveLength(4);
    expect(fullSync.certificateEarnedAt).toBeTruthy();

    const normalized = normalizeAcademyProgress({
      ...progress,
      unlockedMedals: fullSync.unlockedMedals,
      certificateEarnedAt: fullSync.certificateEarnedAt,
    });
    const overview = computeAcademyOverview(normalized);
    expect(overview.completedCount).toBe(15);
    expect(overview.overallPercent).toBe(100);
    expect(overview.points).toBe(15 * POINTS_PER_LESSON);
    expect(overview.hasCertificate).toBe(true);
  });
});
