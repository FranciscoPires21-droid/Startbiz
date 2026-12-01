import React, { useEffect, useState } from 'react';
import confetti from 'canvas-confetti';
import {
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  RotateCcw,
  Sparkles,
  XCircle,
} from 'lucide-react';
import {
  BusinessKidsLesson,
  LessonProgressRecord,
  QuizOptionKey,
} from '../../types';
import {
  PASSING_SCORE_PERCENT,
  POINTS_PER_LESSON,
  evaluateQuizAnswers,
} from '../../data/businessKidsLessons';
import { Badge, Button, Card } from '../ui';

interface LessonQuizTabProps {
  lesson: BusinessKidsLesson;
  record: LessonProgressRecord;
  hasNextLesson: boolean;
  onSelectAnswer: (questionId: string, optionKey: QuizOptionKey) => void;
  onSubmitQuiz: (answers: Record<string, QuizOptionKey>) => void;
  onResetQuiz: () => void;
  onGoToExplanation: () => void;
  onGoToNextLesson: () => void;
  onBackToRoad?: () => void;
  onOpenRewardsModal: () => void;
}

export const LessonQuizTab: React.FC<LessonQuizTabProps> = ({
  lesson,
  record,
  hasNextLesson,
  onSelectAnswer,
  onSubmitQuiz,
  onResetQuiz,
  onGoToExplanation,
  onGoToNextLesson,
  onBackToRoad,
  onOpenRewardsModal,
}) => {
  const [justCelebrated, setJustCelebrated] = useState(false);

  const answers = record.quizAnswers || {};
  const totalQuestions = lesson.quiz.length;
  const answeredCount = lesson.quiz.filter((q) => Boolean(answers[q.id])).length;
  const allAnswered = answeredCount === totalQuestions;

  const liveResult = evaluateQuizAnswers(lesson, answers);

  useEffect(() => {
    setJustCelebrated(false);
  }, [lesson.id]);

  const handleOptionPick = (questionId: string, optionKey: QuizOptionKey) => {
    if (record.quizSubmitted) return;
    const question = lesson.quiz.find((q) => q.id === questionId);
    onSelectAnswer(questionId, optionKey);

    if (question && question.correctKey === optionKey) {
      try {
        confetti({
          particleCount: 28,
          spread: 55,
          origin: { y: 0.7 },
          colors: ['#10B981', '#047857', '#F59E0B', '#111113'],
        });
      } catch {
        // Ignore confetti errors in headless test runners
      }
    }
  };

  const handleFinalize = () => {
    if (!allAnswered) return;
    onSubmitQuiz(answers);
    if (liveResult.scorePercent >= PASSING_SCORE_PERCENT) {
      setJustCelebrated(true);
      try {
        confetti({
          particleCount: 75,
          spread: 75,
          origin: { y: 0.6 },
          colors: ['#10B981', '#047857', '#F59E0B', '#111113'],
        });
      } catch {
        // Ignore confetti errors in headless environments
      }
    }
  };

  return (
    <div className="space-y-5">
      {/* Cabeçalho da Etapa Aplicar */}
      <div className="bg-[#111113] text-white border border-zinc-800 rounded-2xl p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <p className="text-xs font-semibold text-[#10B981]">
            Etapa 3 · Aplicar · Nível {lesson.id}
          </p>
          <h3 className="text-lg sm:text-xl font-bold tracking-tight">
            Desafio Rápido — {totalQuestions} Perguntas
          </h3>
          <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">
            Responde a cada pergunta clicando numa opção. Precisas de{' '}
            <strong className="text-[#10B981]">{PASSING_SCORE_PERCENT}%</strong> para desbloquear o nível seguinte.
          </p>
        </div>

        <div className="bg-[#18181B] border border-zinc-800 rounded-xl px-4 py-2.5 text-center shrink-0 tabular-nums">
          <span className="block text-[11px] font-medium text-zinc-400">
            Respondidas
          </span>
          <span className="text-lg font-bold text-[#10B981]">
            {answeredCount} / {totalQuestions}
          </span>
        </div>
      </div>

      {/* Perguntas */}
      <div className="space-y-4">
        {lesson.quiz.map((question, index) => {
          const selected = answers[question.id];
          const isAnswered = Boolean(selected);
          const isCorrect = selected === question.correctKey;

          const kindLabel =
            question.kind === 'definition'
              ? 'Definição'
              : question.kind === 'application'
              ? 'Aplicação prática'
              : 'Compreensão';

          return (
            <Card
              key={question.id}
              data-testid={`quiz-question-${question.id}`}
              padding="md"
              className="space-y-4"
            >
              <div className="flex items-center justify-between gap-2 text-xs">
                <span className="font-semibold text-zinc-500 dark:text-zinc-400 tabular-nums">
                  Pergunta {index + 1} de {totalQuestions} · {kindLabel}
                </span>
                {isAnswered && (
                  <Badge
                    data-testid={`quiz-feedback-badge-${question.id}`}
                    variant={isCorrect ? 'success' : 'danger'}
                  >
                    {isCorrect ? (
                      <>
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>Acertaste</span>
                      </>
                    ) : (
                      <>
                        <XCircle className="w-3.5 h-3.5" />
                        <span>Não foi desta</span>
                      </>
                    )}
                  </Badge>
                )}
              </div>

              <h4 className="text-sm sm:text-base font-bold text-zinc-950 dark:text-zinc-50 leading-snug">
                {question.question}
              </h4>

              <div className="grid grid-cols-1 gap-2">
                {question.options.map((opt) => {
                  const isPicked = selected === opt.key;
                  const showCorrectHighlight = isAnswered && opt.key === question.correctKey;
                  const showWrongHighlight = isAnswered && isPicked && opt.key !== question.correctKey;

                  return (
                    <button
                      key={opt.key}
                      type="button"
                      data-testid={`quiz-option-${question.id}-${opt.key}`}
                      disabled={isAnswered || record.quizSubmitted}
                      onClick={() => handleOptionPick(question.id, opt.key)}
                      className={`w-full text-left p-3.5 rounded-xl border transition-colors flex items-center gap-3 ${
                        showCorrectHighlight
                          ? 'bg-emerald-50 dark:bg-emerald-500/15 border-emerald-500 text-emerald-950 dark:text-emerald-100'
                          : showWrongHighlight
                          ? 'bg-rose-50 dark:bg-rose-500/15 border-rose-500 text-rose-950 dark:text-rose-100'
                          : isPicked
                          ? 'bg-zinc-100 dark:bg-zinc-800 border-zinc-400 text-zinc-950 dark:text-white'
                          : isAnswered
                          ? 'bg-zinc-50/70 dark:bg-[#18181B]/60 border-zinc-200 dark:border-zinc-800 text-zinc-500 dark:text-zinc-400 opacity-75'
                          : 'bg-zinc-50/70 dark:bg-[#18181B] border-zinc-200 dark:border-zinc-800 hover:border-[#047857] dark:hover:border-[#10B981] text-zinc-800 dark:text-zinc-100 cursor-pointer'
                      }`}
                    >
                      <span
                        className={`w-7 h-7 rounded-lg text-xs font-bold flex items-center justify-center shrink-0 ${
                          showCorrectHighlight
                            ? 'bg-[#047857] dark:bg-[#10B981] text-white dark:text-[#032217]'
                            : showWrongHighlight
                            ? 'bg-rose-600 text-white'
                            : 'bg-white dark:bg-[#111113] border border-zinc-200 dark:border-zinc-700 text-zinc-700 dark:text-zinc-200'
                        }`}
                      >
                        {opt.key}
                      </span>
                      <span className="text-xs sm:text-sm font-medium leading-snug flex-1">
                        {opt.text}
                      </span>
                    </button>
                  );
                })}
              </div>

              {isAnswered && (
                <div
                  data-testid={`quiz-explanation-${question.id}`}
                  className={`p-3.5 rounded-xl border text-xs sm:text-[13px] leading-relaxed ${
                    isCorrect
                      ? 'bg-emerald-50/70 dark:bg-emerald-500/10 border-emerald-200 dark:border-emerald-500/30 text-emerald-950 dark:text-emerald-100'
                      : 'bg-amber-50/80 dark:bg-amber-500/10 border-amber-200 dark:border-amber-500/30 text-amber-950 dark:text-amber-100'
                  }`}
                >
                  <p className="font-bold mb-0.5">
                    {isCorrect
                      ? 'Acertaste! Boa resposta!'
                      : `Erraste esta — a opção certa é a ${question.correctKey}.`}
                  </p>
                  <p>{isCorrect ? question.explanationCorrect : question.explanationWrong}</p>
                </div>
              )}
            </Card>
          );
        })}
      </div>

      {/* Ação Finalizar ou Resultado */}
      {!record.quizSubmitted ? (
        <Card padding="md" className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <p className="text-xs sm:text-sm font-medium text-zinc-600 dark:text-zinc-300">
            {allAnswered
              ? `Respondeste às ${totalQuestions} perguntas! Clica para guardar o teu resultado.`
              : `Responde às ${totalQuestions} perguntas (${answeredCount}/${totalQuestions}) para concluir o nível.`}
          </p>
          <Button
            variant="primary"
            size="lg"
            data-testid="btn-submit-lesson-quiz"
            disabled={!allAnswered}
            onClick={handleFinalize}
            leftIcon={<Sparkles className="w-4 h-4" />}
          >
            Concluir Nível
          </Button>
        </Card>
      ) : (
        <Card
          data-testid="quiz-result-summary"
          padding="lg"
          className={`space-y-5 ${
            liveResult.passed
              ? 'bg-emerald-50/60 dark:bg-emerald-500/10 border-emerald-300 dark:border-emerald-500/40'
              : 'bg-amber-50/60 dark:bg-amber-500/10 border-amber-300 dark:border-amber-500/40'
          }`}
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <p className="text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                Resultado do Nível {lesson.id} · Tentativa #{record.attempts}
              </p>
              <h3 className="text-xl sm:text-2xl font-extrabold text-zinc-950 dark:text-zinc-50 tabular-nums">
                {liveResult.scorePercent}% — {liveResult.label}
              </h3>
              <p className="text-xs sm:text-sm text-zinc-700 dark:text-zinc-300">
                Acertaste {liveResult.correctCount} de {liveResult.totalQuestions} perguntas.{' '}
                {liveResult.passed
                  ? `Nível ${lesson.id} concluído! Ganhaste +${POINTS_PER_LESSON} pontos.`
                  : `Precisas de pelo menos ${PASSING_SCORE_PERCENT}% para desbloquear o próximo nível.`}
              </p>
            </div>

            {liveResult.passed && (
              <div className="px-3.5 py-2 rounded-xl bg-amber-400 text-zinc-950 font-bold text-xs sm:text-sm flex items-center gap-1.5 shrink-0 self-start sm:self-center">
                <Award className="w-4 h-4 shrink-0" />
                <span>+{POINTS_PER_LESSON} pontos</span>
              </div>
            )}
          </div>

          {justCelebrated && lesson.id === 15 && (
            <div className="p-4 rounded-xl bg-[#111113] text-white border border-zinc-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <p className="text-sm font-bold text-[#10B981]">
                  Programa Business Kids Concluído!
                </p>
                <p className="text-xs text-zinc-300">
                  Completaste os 15 níveis da estrada e já podes gerar o teu Certificado oficial.
                </p>
              </div>
              <Button variant="primary" size="sm" onClick={onOpenRewardsModal}>
                Abrir Certificado
              </Button>
            </div>
          )}

          <div className="flex flex-wrap items-center gap-2.5">
            <Button
              variant="secondary"
              size="md"
              data-testid="btn-retry-lesson-quiz"
              onClick={onResetQuiz}
              leftIcon={<RotateCcw className="w-4 h-4" />}
            >
              Repetir Perguntas
            </Button>

            {!liveResult.passed && (
              <Button
                variant="primary"
                size="md"
                onClick={onGoToExplanation}
                leftIcon={<BookOpen className="w-4 h-4" />}
              >
                Rever Etapa 1 (Aprender)
              </Button>
            )}

            {liveResult.passed && hasNextLesson && (
              <Button
                variant="primary"
                size="md"
                data-testid="btn-next-lesson"
                onClick={onGoToNextLesson}
                rightIcon={<ArrowRight className="w-4 h-4" />}
              >
                Avançar para o Nível {lesson.id + 1}
              </Button>
            )}

            {onBackToRoad && (
              <Button
                variant="secondary"
                size="md"
                data-testid="btn-quiz-back-to-road"
                onClick={onBackToRoad}
              >
                Voltar à Estrada
              </Button>
            )}
          </div>
        </Card>
      )}
    </div>
  );
};
