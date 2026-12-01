import React, { useMemo, useState } from 'react';
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  Award,
  BookOpen,
  Check,
  CheckCircle2,
  ClipboardCopy,
  FileText,
  GitBranch,
  HelpCircle,
  Layers,
  ListChecks,
  Lock,
  Play,
  RotateCcw,
  Sparkles,
  Star,
  Table2,
  Trophy,
} from 'lucide-react';
import {
  BusinessKidsProgress,
  CompanyProfile,
  DeviceMode,
  ExperienceMode,
  LessonProgressRecord,
  LessonTabId,
  QuizOptionKey,
} from '../../types';
import {
  BUSINESS_KIDS_MODULES,
  POINTS_PER_LESSON,
  computeAcademyOverview,
  createEmptyLessonRecord,
  evaluateQuizAnswers,
  getLessonById,
  isLessonCompleted,
  isLessonUnlocked,
  normalizeAcademyProgress,
  syncMedalsAndCertificate,
} from '../../data/businessKidsLessons';
import { DynamicIcon } from '../DynamicIcon';
import { LessonQuizTab } from './LessonQuizTab';
import { CertificateModal } from './CertificateModal';
import { Badge, Button, Card } from '../ui';
import { useIsMobileViewport } from '../../hooks/useIsMobileViewport';

interface BusinessKidsAcademyViewProps {
  profile: CompanyProfile;
  deviceMode: DeviceMode;
  experienceMode: ExperienceMode;
  onUpdateAcademyProgress: (
    nextProgress: BusinessKidsProgress,
    activityLog?: { title: string; detail?: string }
  ) => void;
  onNotify?: (title: string, detail?: string, tone?: 'ok' | 'err' | 'achievement') => void;
}

const STEP_ORDER: LessonTabId[] = ['learn', 'notes', 'apply'];

const LESSON_STEPS: {
  id: LessonTabId;
  num: number;
  label: string;
  subtitle: string;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  { id: 'learn', num: 1, label: 'Aprender', subtitle: 'Explicação + Exemplos', icon: BookOpen },
  { id: 'notes', num: 2, label: 'Anotar', subtitle: 'Tabelas e Esquemas', icon: FileText },
  { id: 'apply', num: 3, label: 'Aplicar', subtitle: '4 Perguntas', icon: HelpCircle },
];

// Deslocamento horizontal em S para replicar o trilho sinuoso vertical
const SNAKE_OFFSETS_DESKTOP = [0, 56, 78, 36, -42, -68];
const SNAKE_OFFSETS_MOBILE = [0, 34, 46, 20, -28, -42];

export const BusinessKidsAcademyView: React.FC<BusinessKidsAcademyViewProps> = ({
  profile,
  deviceMode,
  experienceMode,
  onUpdateAcademyProgress,
  onNotify,
}) => {
  const progress = useMemo(
    () => normalizeAcademyProgress(profile.businessKidsAcademy),
    [profile.businessKidsAcademy]
  );

  const isMobile = useIsMobileViewport(deviceMode);
  const isKidsMode = experienceMode === 'kids';

  const [viewMode, setViewMode] = useState<'road' | 'level'>('road');
  const [selectedLevelId, setSelectedLevelId] = useState<number>(progress.currentLessonId || 1);
  const [activeStep, setActiveStep] = useState<LessonTabId>('learn');
  const [unlockedStepIndexInVisit, setUnlockedStepIndexInVisit] = useState<number>(0);

  const [rewardsModalOpen, setRewardsModalOpen] = useState(false);
  const [copiedNotebook, setCopiedNotebook] = useState(false);
  const [mascotImgError, setMascotImgError] = useState(false);

  const activeLesson = getLessonById(selectedLevelId);
  const lessonRecord: LessonProgressRecord =
    progress.lessons[activeLesson.id] || createEmptyLessonRecord(activeLesson.id);

  const overview = computeAcademyOverview(progress);

  const saveUpdatedProgress = (
    updater: (curr: BusinessKidsProgress) => BusinessKidsProgress,
    activityLog?: { title: string; detail?: string }
  ) => {
    const next = updater(progress);
    onUpdateAcademyProgress(next, activityLog);
  };

  const handleOpenLevelFromRoad = (lessonId: number) => {
    if (!isLessonUnlocked(progress, lessonId)) {
      onNotify?.(
        `Nível ${lessonId} bloqueado`,
        `Conclui primeiro o Nível ${lessonId - 1} para abrir este caminho na estrada!`,
        'err'
      );
      return;
    }

    setSelectedLevelId(lessonId);
    setActiveStep('learn');
    setUnlockedStepIndexInVisit(0);
    setCopiedNotebook(false);
    setViewMode('level');

    saveUpdatedProgress((curr) => {
      const existingRec = curr.lessons[lessonId] || createEmptyLessonRecord(lessonId);
      const visitedTabs = existingRec.visitedTabs.includes('learn')
        ? existingRec.visitedTabs
        : (['learn', ...existingRec.visitedTabs] as LessonTabId[]);

      return {
        ...curr,
        currentLessonId: lessonId,
        currentTab: 'learn',
        lessons: {
          ...curr.lessons,
          [lessonId]: {
            ...existingRec,
            visitedTabs,
          },
        },
      };
    });
  };

  const handleBackToRoad = () => {
    setViewMode('road');
    setCopiedNotebook(false);
  };

  const goToStep = (targetStep: LessonTabId, viaNextButton: boolean) => {
    const targetIdx = STEP_ORDER.indexOf(targetStep);
    const currentIdx = STEP_ORDER.indexOf(activeStep);

    if (!viaNextButton && targetIdx > unlockedStepIndexInVisit) {
      onNotify?.(
        'Segue a ordem das etapas!',
        'Clica no botão "Próximo →" no fundo da etapa atual para avançar.',
        'err'
      );
      return;
    }

    if (viaNextButton && targetIdx > currentIdx + 1) return;

    setCopiedNotebook(false);
    setActiveStep(targetStep);
    setUnlockedStepIndexInVisit((prev) => Math.max(prev, targetIdx));

    saveUpdatedProgress((curr) => {
      const existingRec =
        curr.lessons[activeLesson.id] || createEmptyLessonRecord(activeLesson.id);
      const visitedTabs = existingRec.visitedTabs.includes(targetStep)
        ? existingRec.visitedTabs
        : ([...existingRec.visitedTabs, targetStep] as LessonTabId[]);

      return {
        ...curr,
        currentTab: targetStep,
        lessons: {
          ...curr.lessons,
          [activeLesson.id]: {
            ...existingRec,
            visitedTabs,
          },
        },
      };
    });
  };

  const handleSelectQuizAnswer = (questionId: string, optionKey: QuizOptionKey) => {
    saveUpdatedProgress((curr) => {
      const existingRec =
        curr.lessons[activeLesson.id] || createEmptyLessonRecord(activeLesson.id);
      return {
        ...curr,
        lessons: {
          ...curr.lessons,
          [activeLesson.id]: {
            ...existingRec,
            quizAnswers: {
              ...existingRec.quizAnswers,
              [questionId]: optionKey,
            },
          },
        },
      };
    });
  };

  const handleSubmitQuiz = (submittedAnswers: Record<string, QuizOptionKey>) => {
    const grade = evaluateQuizAnswers(activeLesson, submittedAnswers);
    const wasAlreadyPassed = Boolean(lessonRecord.passed);

    let unlockedNewLesson = false;
    let earnedMedalTitle: string | null = null;
    let earnedCertificateNow = false;

    saveUpdatedProgress(
      (curr) => {
        const existingRec =
          curr.lessons[activeLesson.id] || createEmptyLessonRecord(activeLesson.id);
        const nowPassed = existingRec.passed || grade.passed;
        const shouldAwardPoints = !existingRec.passed && grade.passed;
        unlockedNewLesson = shouldAwardPoints && activeLesson.id < 15;

        const nextBest =
          typeof existingRec.bestScorePercent === 'number'
            ? Math.max(existingRec.bestScorePercent, grade.scorePercent)
            : grade.scorePercent;

        const updatedRecord: LessonProgressRecord = {
          ...existingRec,
          visitedTabs: Array.from(new Set([...existingRec.visitedTabs, 'apply'])) as LessonTabId[],
          completedGoals: nowPassed
            ? Array.from(new Set([...existingRec.completedGoals, ...activeLesson.learningGoals]))
            : existingRec.completedGoals,
          quizAnswers: submittedAnswers,
          quizSubmitted: true,
          lastScorePercent: grade.scorePercent,
          bestScorePercent: nextBest,
          passed: nowPassed,
          completedAt: existingRec.completedAt || (nowPassed ? new Date().toISOString() : undefined),
          attempts: existingRec.attempts + 1,
        };

        const draftProgress: BusinessKidsProgress = {
          ...curr,
          points: curr.points + (shouldAwardPoints ? POINTS_PER_LESSON : 0),
          lessons: {
            ...curr.lessons,
            [activeLesson.id]: updatedRecord,
          },
        };

        const medalSync = syncMedalsAndCertificate(draftProgress);
        if (medalSync.newlyUnlockedMedalIds.length > 0) {
          earnedMedalTitle = activeLesson.moduleTitle;
        }
        earnedCertificateNow = medalSync.justEarnedCertificate;

        return {
          ...draftProgress,
          unlockedMedals: medalSync.unlockedMedals,
          certificateEarnedAt: medalSync.certificateEarnedAt,
        };
      },
      grade.passed
        ? {
            title: `Nível ${activeLesson.id} concluído: ${activeLesson.title}`,
            detail: `Classificação de ${grade.scorePercent}% (${grade.label})${
              !wasAlreadyPassed ? ` · +${POINTS_PER_LESSON} pontos` : ''
            }.`,
          }
        : {
            title: `Desafio do Nível ${activeLesson.id} realizado (${grade.scorePercent}%)`,
            detail: `${grade.label} — revê o nível e tenta novamente.`,
          }
    );

    if (earnedCertificateNow) {
      onNotify?.(
        'Certificado Business Kids Desbloqueado!',
        'Concluíste todos os 15 níveis da estrada!',
        'achievement'
      );
    } else if (earnedMedalTitle) {
      onNotify?.(
        'Medalha de Módulo Desbloqueada!',
        `Concluíste todos os níveis de ${earnedMedalTitle}.`,
        'achievement'
      );
    } else if (!wasAlreadyPassed && grade.passed) {
      onNotify?.(
        `Nível ${activeLesson.id} concluído (+${POINTS_PER_LESSON} pts)!`,
        unlockedNewLesson
          ? `O Nível ${activeLesson.id + 1} na estrada foi desbloqueado.`
          : 'Excelente trabalho!',
        'achievement'
      );
    }
  };

  const handleResetQuiz = () => {
    saveUpdatedProgress((curr) => {
      const existingRec =
        curr.lessons[activeLesson.id] || createEmptyLessonRecord(activeLesson.id);
      return {
        ...curr,
        lessons: {
          ...curr.lessons,
          [activeLesson.id]: {
            ...existingRec,
            quizAnswers: {},
            quizSubmitted: false,
          },
        },
      };
    });
  };

  const handleCopyNotebook = async () => {
    const tableText = (activeLesson.notebook.tables || []).flatMap((t) => [
      `TABELA: ${t.title}`,
      t.headers.join(' | '),
      ...t.rows.map((r) => r.join(' | ')),
      '',
    ]);
    const schemaText = (activeLesson.notebook.schemas || []).flatMap((s) => [
      `ESQUEMA: ${s.title}`,
      ...s.nodes.map((n) => `- ${n.label}${n.sublabel ? ` (${n.sublabel})` : ''}`),
      '',
    ]);

    const lines = [
      `BUSINESS KIDS — NÍVEL ${activeLesson.id}: ${activeLesson.title}`,
      `Objetivo: ${activeLesson.objective}`,
      '',
      ...tableText,
      ...schemaText,
      'APONTAMENTOS PARA O CADERNO:',
      ...activeLesson.notebook.summaryPoints.map((pt) => `- ${pt}`),
      '',
      'DEFINIÇÕES:',
      ...activeLesson.notebook.definitions.map((d) => `- ${d.term}: ${d.definition}`),
      '',
      'PERGUNTAS PARA O CADERNO:',
      ...activeLesson.notebook.openQuestions.map((q, idx) => `${idx + 1}. ${q}`),
    ];

    const textToCopy = lines.join('\n');

    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(textToCopy);
      } else {
        const el = document.createElement('textarea');
        el.value = textToCopy;
        document.body.appendChild(el);
        el.select();
        document.execCommand('copy');
        document.body.removeChild(el);
      }
      setCopiedNotebook(true);
      onNotify?.('Apontamentos copiados!', 'Podes colar ou copiar à mão para o teu caderno.', 'ok');
      window.setTimeout(() => setCopiedNotebook(false), 2600);
    } catch {
      onNotify?.('Copia manualmente o texto e tabelas para o teu caderno', undefined, 'err');
    }
  };

  return (
    <div
      className={`mx-auto w-full px-4 sm:px-6 lg:px-8 pt-6 space-y-6 overflow-x-hidden ${
        isMobile ? 'max-w-md pb-24' : 'max-w-3xl pb-14'
      }`}
    >
      {/* VISTA 1: ESTRADA VERTICAL ESTILO DUOLINGO (NA PALETA STARTBIZ) */}
      {viewMode === 'road' && (
        <div className="space-y-8" data-testid="academy-road-view">
          {/* Barra Superior Limpa: Estatísticas & Prémios */}
          <Card padding="sm" className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-10 h-10 rounded-xl bg-zinc-50 dark:bg-[#18181B] border border-zinc-200 dark:border-zinc-800 flex items-center justify-center overflow-hidden shrink-0">
                {!mascotImgError ? (
                  <img
                    src="/assets/aistudio/mascot_fox.webp"
                    alt="Raposa Business Kids"
                    referrerPolicy="no-referrer"
                    decoding="async"
                    onError={() => setMascotImgError(true)}
                    className="w-full h-full object-contain p-0.5"
                  />
                ) : (
                  <Sparkles className="w-5 h-5 text-[#047857] dark:text-[#10B981]" />
                )}
              </div>
              <div className="min-w-0">
                <span className="text-[11px] font-extrabold uppercase tracking-[0.12em] text-[#047857] dark:text-[#10B981] block">
                  Estrada do Empreendedor
                </span>
                <h1 className="text-xl sm:text-2xl font-black text-zinc-950 dark:text-white tracking-tight truncate">
                  Aulas Business Kids
                </h1>
                <p className="text-xs text-zinc-500 dark:text-zinc-400 tabular-nums">
                  {overview.completedCount}/15 níveis concluídos · {overview.points} pts
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <Button
                variant="secondary"
                size="sm"
                data-testid="btn-open-rewards"
                onClick={() => setRewardsModalOpen(true)}
                leftIcon={<Award className="w-3.5 h-3.5 text-amber-500" />}
              >
                Medalhas ({overview.unlockedMedals.length}/4)
              </Button>
              <Button
                variant="primary"
                size="sm"
                rightIcon={<ArrowRight className="w-3.5 h-3.5" />}
                onClick={() => handleOpenLevelFromRoad(overview.nextAvailableLessonId)}
              >
                Nível {overview.nextAvailableLessonId}
              </Button>
            </div>
          </Card>

          {/* Trilho Sinuoso Vertical por Unidades (Unidade 1..4) */}
          <div className="space-y-10">
            {BUSINESS_KIDS_MODULES.map((mod, modIdx) => {
              const modLessons = mod.lessonIds.map((id) => getLessonById(id));
              const modDoneCount = modLessons.filter((l) => isLessonCompleted(progress, l.id)).length;
              const modMedalUnlocked = overview.unlockedMedals.includes(mod.medalId);
              const offsets = isMobile ? SNAKE_OFFSETS_MOBILE : SNAKE_OFFSETS_DESKTOP;

              return (
                <section key={mod.id} className="space-y-7">
                  {/* Banner de Unidade (Inspirado na barra verde da referência, na paleta StartBiz) */}
                  <div className="rounded-2xl bg-[#047857] dark:bg-[#065F46] text-white border border-emerald-700/40 dark:border-emerald-500/30 overflow-hidden flex items-stretch">
                    <div className="flex-1 px-5 py-4 space-y-1">
                      <p className="text-[11px] font-bold uppercase tracking-wider text-emerald-200 tabular-nums">
                        Unidade {modIdx + 1} · {modDoneCount}/{modLessons.length} concluídos
                      </p>
                      <h2 className="text-base sm:text-lg font-extrabold tracking-tight text-white">
                        {mod.title}
                      </h2>
                      <p className="text-xs text-emerald-100/90 leading-snug">
                        {mod.subtitle}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        handleOpenLevelFromRoad(
                          modLessons.find((l) => isLessonUnlocked(progress, l.id) && !isLessonCompleted(progress, l.id))?.id ||
                            modLessons[0].id
                        )
                      }
                      aria-label={`Abrir guia da unidade ${mod.title}`}
                      className="px-4 sm:px-5 border-l border-white/15 hover:bg-black/10 transition-colors flex flex-col items-center justify-center gap-1 cursor-pointer shrink-0"
                    >
                      <BookOpen className="w-5 h-5 text-white" />
                      <span className="text-[10px] font-semibold uppercase tracking-wider text-emerald-100">
                        Guia
                      </span>
                    </button>
                  </div>

                  {/* Caminho Sinuoso de Nós Táteis + Mascote Raposa lateral */}
                  <div className="relative py-2 flex flex-col items-center">
                    {/* Mascote Raposa lateral (como na referência, usando a nossa raposa existente) */}
                    {!isMobile && (
                      <div className="hidden sm:flex flex-col items-center gap-2 absolute left-3 top-1/2 -translate-y-1/2 w-28 pointer-events-none select-none">
                        <div className="w-20 h-20 rounded-2xl bg-white dark:bg-[#111113] border border-zinc-200 dark:border-zinc-800 p-1.5 shadow-xs flex items-center justify-center">
                          {!mascotImgError ? (
                            <img
                              src="/assets/aistudio/mascot_fox.webp"
                              alt=""
                              className="w-full h-full object-contain"
                            />
                          ) : (
                            <Sparkles className="w-8 h-8 text-[#047857]" />
                          )}
                        </div>
                        <div className="flex items-center gap-1">
                          {[0, 1, 2].map((starIdx) => (
                            <Star
                              key={starIdx}
                              className={`w-4 h-4 ${
                                modDoneCount > starIdx
                                  ? 'text-amber-400 fill-amber-400'
                                  : 'text-zinc-300 dark:text-zinc-700 fill-zinc-200 dark:fill-zinc-800'
                              }`}
                            />
                          ))}
                        </div>
                      </div>
                    )}

                    <div className="flex flex-col items-center space-y-5 w-full">
                      {modLessons.map((lesson, idx) => {
                        const completed = isLessonCompleted(progress, lesson.id);
                        const unlocked = isLessonUnlocked(progress, lesson.id);
                        const isNextUp = unlocked && !completed;
                        const shiftX = offsets[idx % offsets.length];

                        return (
                          <div
                            key={lesson.id}
                            className="relative flex flex-col items-center"
                            style={{ transform: `translateX(${shiftX}px)` }}
                          >
                            {/* Etiqueta flutuante "COMEÇAR" no nível ativo */}
                            {isNextUp && (
                              <div className="mb-2 px-3 py-1 rounded-lg bg-white dark:bg-[#111113] border border-zinc-200 dark:border-zinc-700 shadow-xs text-[11px] font-extrabold uppercase tracking-wider text-[#047857] dark:text-[#10B981] animate-bounce">
                                Começar
                              </div>
                            )}

                            {/* Botão Circular Tátil 3D */}
                            <div className="relative flex items-center justify-center">
                              {isNextUp && (
                                <span
                                  aria-hidden="true"
                                  className="absolute -inset-2 rounded-full border-4 border-emerald-500/25 dark:border-emerald-400/25"
                                />
                              )}

                              <button
                                type="button"
                                data-testid={`road-level-${lesson.id}`}
                                onClick={() => handleOpenLevelFromRoad(lesson.id)}
                                aria-label={`Nível ${lesson.id}: ${lesson.title}`}
                                className={`relative w-[68px] h-[68px] rounded-full flex items-center justify-center transition-transform duration-150 cursor-pointer active:translate-y-0.5 ${
                                  completed
                                    ? 'bg-[#047857] dark:bg-[#10B981] text-white dark:text-[#032217] border-b-4 border-[#064E3B] dark:border-[#047857]'
                                    : isNextUp
                                    ? 'bg-[#10B981] hover:bg-[#059669] text-white border-b-4 border-[#047857] shadow-[0_8px_20px_rgba(16,185,129,0.28)]'
                                    : unlocked
                                    ? 'bg-white dark:bg-[#18181B] text-zinc-900 dark:text-zinc-100 border-2 border-zinc-300 dark:border-zinc-700 border-b-4'
                                    : 'bg-zinc-200 dark:bg-zinc-800/80 text-zinc-400 dark:text-zinc-500 border-b-4 border-zinc-300 dark:border-zinc-900'
                                }`}
                              >
                                {completed ? (
                                  <Check className="w-7 h-7 stroke-[2.75]" />
                                ) : isNextUp ? (
                                  <Play className="w-6 h-6 fill-current ml-0.5" />
                                ) : unlocked ? (
                                  <DynamicIcon name={lesson.iconName} className="w-6 h-6" />
                                ) : (
                                  <Lock className="w-5 h-5" />
                                )}
                              </button>
                            </div>

                            {/* Rótulo discreto do nível */}
                            <div className="mt-2 text-center max-w-[180px]">
                              <span className="text-[10px] font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400 tabular-nums block">
                                Nível {lesson.id}
                              </span>
                              <span
                                className={`text-xs font-bold leading-snug block ${
                                  unlocked
                                    ? 'text-zinc-900 dark:text-zinc-100'
                                    : 'text-zinc-400 dark:text-zinc-500'
                                }`}
                              >
                                {lesson.title}
                              </span>
                            </div>

                            {/* Conector vertical para o próximo nó */}
                            {idx < modLessons.length - 1 && (
                              <div
                                aria-hidden="true"
                                className="w-0.5 h-5 border-l-2 border-dashed border-zinc-300 dark:border-zinc-700 mt-2"
                              />
                            )}
                          </div>
                        );
                      })}

                      {/* Marco de Medalha no final da unidade */}
                      <div className="pt-1 flex flex-col items-center">
                        <div
                          aria-hidden="true"
                          className="w-0.5 h-4 border-l-2 border-dashed border-zinc-300 dark:border-zinc-700 mb-2"
                        />
                        <button
                          type="button"
                          onClick={() => setRewardsModalOpen(true)}
                          className={`w-14 h-14 rounded-2xl border-2 border-b-4 flex items-center justify-center transition-colors cursor-pointer ${
                            modMedalUnlocked
                              ? 'bg-amber-400 border-amber-500 text-zinc-950'
                              : 'bg-zinc-100 dark:bg-[#18181B] border-zinc-200 dark:border-zinc-800 text-zinc-400 dark:text-zinc-600'
                          }`}
                          title={mod.medalTitle}
                        >
                          <Trophy className="w-6 h-6" />
                        </button>
                        <span className="mt-1.5 text-[11px] font-semibold text-zinc-500 dark:text-zinc-400">
                          {mod.medalTitle}
                        </span>
                      </div>
                    </div>
                  </div>
                </section>
              );
            })}
          </div>
        </div>
      )}

      {/* VISTA 2: NÍVEL SELECIONADO EM VERSÃO AUMENTADA */}
      {viewMode === 'level' && (
        <div
          className="max-w-4xl mx-auto space-y-6"
          data-testid={`academy-level-zoom-${activeLesson.id}`}
        >
          {/* Botão Voltar à Estrada + Pontos */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <Button
              variant="secondary"
              size="md"
              data-testid="btn-back-to-road"
              onClick={handleBackToRoad}
              leftIcon={<ArrowLeft className="w-4 h-4" />}
            >
              Voltar à Estrada
            </Button>

            <Button
              variant="secondary"
              size="md"
              onClick={() => setRewardsModalOpen(true)}
              leftIcon={<Trophy className="w-4 h-4 text-amber-500" />}
            >
              {overview.points} pts · {overview.completedCount}/15 Níveis
            </Button>
          </div>

          {/* Cartão Principal Aumentado do Nível */}
          <Card padding="none" className="overflow-hidden">
            <div className="bg-[#111113] text-white p-6 sm:p-8 border-b border-zinc-800">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-5">
                <div className="space-y-2.5 max-w-2xl">
                  <div className="flex flex-wrap items-center gap-2 text-xs">
                    <span className="px-2.5 py-1 rounded-md bg-[#10B981] text-[#032217] font-bold tabular-nums">
                      Nível {activeLesson.id} de 15
                    </span>
                    <span className="text-zinc-400 font-medium">{activeLesson.moduleTitle}</span>
                  </div>

                  <h1
                    data-testid="academy-active-lesson-title"
                    className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white leading-tight"
                  >
                    {activeLesson.title}
                  </h1>

                  <p className="text-sm text-zinc-300 leading-relaxed">
                    {activeLesson.intro}
                  </p>
                </div>

                <div className="bg-[#18181B] border border-zinc-800 rounded-xl p-4 flex flex-col items-center text-center gap-2 sm:w-44 shrink-0">
                  <div className="w-12 h-12 rounded-xl bg-emerald-500/15 border border-emerald-500/30 text-[#10B981] flex items-center justify-center">
                    <DynamicIcon name={activeLesson.iconName} className="w-6 h-6" />
                  </div>
                  <p className="text-xs font-medium text-zinc-300 leading-snug">
                    {activeLesson.illustrationCaption}
                  </p>
                </div>
              </div>
            </div>

            {/* Indicador das 3 Etapas Sequenciais (Apenas avança clicando "Próximo →") */}
            <div
              className="p-3 bg-zinc-50 dark:bg-[#141417] grid grid-cols-3 gap-2"
              role="tablist"
              aria-label="Etapas do Nível"
            >
              {LESSON_STEPS.map((step, idx) => {
                const Icon = step.icon;
                const isActive = activeStep === step.id;
                const isReachable = idx <= unlockedStepIndexInVisit;
                const isCompletedStep =
                  idx < unlockedStepIndexInVisit || (step.id === 'apply' && lessonRecord.passed);

                return (
                  <button
                    key={step.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    data-testid={`academy-step-${step.id}`}
                    onClick={() => goToStep(step.id, false)}
                    className={`min-h-[52px] px-2 sm:px-3 py-2 rounded-xl text-left transition-colors flex items-center gap-1.5 sm:gap-2.5 border ${
                      isActive
                        ? 'bg-[#047857] dark:bg-[#10B981] text-white dark:text-[#032217] border-transparent'
                        : isReachable
                        ? 'bg-white dark:bg-[#111113] border-zinc-200 dark:border-zinc-800 text-zinc-900 dark:text-zinc-100 hover:border-zinc-300 cursor-pointer'
                        : 'bg-zinc-100 dark:bg-[#18181B] border-zinc-200 dark:border-zinc-800 text-zinc-400 opacity-70 cursor-not-allowed'
                    }`}
                  >
                    <span
                      className={`w-7 h-7 rounded-lg flex items-center justify-center text-xs font-bold shrink-0 ${
                        isActive
                          ? 'bg-white/20 dark:bg-black/15'
                          : isCompletedStep
                          ? 'bg-emerald-500/15 text-[#047857] dark:text-[#10B981]'
                          : isReachable
                          ? 'bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-200'
                          : 'bg-zinc-200 dark:bg-zinc-800 text-zinc-400'
                      }`}
                    >
                      {isCompletedStep && !isActive ? (
                        <CheckCircle2 className="w-4 h-4" />
                      ) : !isReachable ? (
                        <Lock className="w-3.5 h-3.5" />
                      ) : (
                        <Icon className="w-4 h-4" />
                      )}
                    </span>
                    <div className="min-w-0">
                      <span className="block text-xs sm:text-sm font-bold truncate">
                        {step.num}. {step.label}
                      </span>
                      <span
                        className={`hidden sm:block text-[11px] truncate ${
                          isActive
                            ? 'text-emerald-100 dark:text-[#032217]/80'
                            : 'text-zinc-500 dark:text-zinc-400'
                        }`}
                      >
                        {step.subtitle}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </Card>

          {/* ETAPA 1: APRENDER */}
          {activeStep === 'learn' && (
            <div className="space-y-5" data-testid="academy-panel-learn">
              {/* Dica da Raposa + Exemplo Engraçado */}
              <Card
                padding="md"
                className="border-amber-200 dark:border-amber-500/30 bg-amber-50/40 dark:bg-amber-500/5 flex flex-col sm:flex-row items-start gap-4"
              >
                <div className="w-14 h-14 rounded-xl bg-white dark:bg-[#18181B] border border-amber-200 dark:border-amber-500/30 overflow-hidden shrink-0 flex items-center justify-center">
                  {!mascotImgError ? (
                    <img
                      src="/assets/aistudio/mascot_fox.webp"
                      alt="Dica da Raposa"
                      referrerPolicy="no-referrer"
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-contain p-0.5"
                    />
                  ) : (
                    <Sparkles className="w-6 h-6 text-amber-500" />
                  )}
                </div>
                <div className="space-y-1.5">
                  <Badge variant="warning">
                    {isKidsMode ? 'Super Exemplo Divertido (Versão Kids)' : 'Exemplo & Dica da Raposa'}
                  </Badge>
                  {activeLesson.kidsFunExample && (
                    <p className="text-sm sm:text-base font-semibold text-zinc-950 dark:text-zinc-50 leading-relaxed">
                      {activeLesson.kidsFunExample}
                    </p>
                  )}
                  <p className="text-xs sm:text-sm text-amber-800 dark:text-amber-300">
                    Dica da Raposa: {activeLesson.mascotTip}
                  </p>
                </div>
              </Card>

              {/* Objetivo e Introdução */}
              <Card padding="lg" className="space-y-2.5">
                <p className="text-xs font-semibold text-[#047857] dark:text-[#10B981]">
                  Objetivo deste Nível: {activeLesson.objective}
                </p>
                <p className="text-sm sm:text-base text-zinc-700 dark:text-zinc-200 leading-relaxed">
                  {activeLesson.explanationIntro}
                </p>
              </Card>

              {/* Secções da Explicação */}
              {activeLesson.explanationSections.map((section) => (
                <Card key={section.id} padding="lg" className="space-y-5">
                  <h2 className="text-lg sm:text-xl font-bold text-zinc-950 dark:text-zinc-50">
                    {section.heading}
                  </h2>

                  <div className="space-y-3">
                    {section.body.map((paragraph, idx) => (
                      <p
                        key={idx}
                        className="text-sm sm:text-[15px] text-zinc-700 dark:text-zinc-300 leading-relaxed"
                      >
                        {paragraph}
                      </p>
                    ))}
                  </div>

                  {section.glossaryTerms && section.glossaryTerms.length > 0 && (
                    <div className="bg-zinc-50 dark:bg-[#18181B] rounded-xl border border-zinc-200 dark:border-zinc-800 p-4 space-y-3">
                      <p className="text-xs font-semibold text-[#047857] dark:text-[#10B981]">
                        Palavras-chave explicadas de forma simples
                      </p>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {section.glossaryTerms.map((g) => (
                          <div
                            key={g.term}
                            className="bg-white dark:bg-[#111113] rounded-lg border border-zinc-200 dark:border-zinc-800 p-3.5"
                          >
                            <p className="text-xs sm:text-sm font-bold text-zinc-950 dark:text-zinc-50">
                              {g.term}
                            </p>
                            <p className="text-xs text-zinc-600 dark:text-zinc-400 mt-1 leading-relaxed">
                              {g.meaning}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  <div className="bg-zinc-50 dark:bg-[#18181B] rounded-xl border border-zinc-200 dark:border-zinc-800 p-4 space-y-1">
                    <p className="text-xs font-semibold text-[#047857] dark:text-[#34D399]">
                      Na vida real: {section.realWorldExample.title}
                    </p>
                    <p className="text-xs sm:text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed">
                      {section.realWorldExample.story}
                    </p>
                  </div>

                  <div className="bg-amber-50/70 dark:bg-amber-500/10 rounded-xl border border-amber-200 dark:border-amber-500/30 p-4 flex items-start gap-3">
                    <Star className="w-4 h-4 text-amber-500 fill-current shrink-0 mt-0.5" />
                    <div>
                      <p className="text-[11px] font-bold text-amber-800 dark:text-amber-300 uppercase tracking-wide">
                        Para memorizar
                      </p>
                      <p className="text-xs sm:text-sm font-semibold text-zinc-900 dark:text-zinc-100 mt-0.5 leading-snug">
                        {section.memorizeHighlight}
                      </p>
                    </div>
                  </div>
                </Card>
              ))}

              {/* Resumo + Botão Único Próximo para Anotar */}
              <div className="bg-[#111113] text-white border border-zinc-800 rounded-2xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
                <div className="space-y-1">
                  <p className="text-xs font-semibold text-[#10B981]">
                    Resumo desta etapa
                  </p>
                  <p className="text-sm text-zinc-200 leading-relaxed">
                    {activeLesson.finalSummary}
                  </p>
                </div>
                <Button
                  variant="primary"
                  size="lg"
                  data-testid="btn-academy-next-step"
                  onClick={() => goToStep('notes', true)}
                  rightIcon={<ArrowRight className="w-4 h-4" />}
                >
                  Próximo: Anotar
                </Button>
              </div>
            </div>
          )}

          {/* ETAPA 2: ANOTAR */}
          {activeStep === 'notes' && (
            <div className="space-y-5" data-testid="academy-panel-notes">
              <Card padding="lg" className="space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-zinc-100 dark:border-zinc-800 pb-4">
                  <div>
                    <p className="text-xs font-semibold text-[#047857] dark:text-[#10B981]">
                      Etapa 2 · Anotar no Caderno · Nível {activeLesson.id}
                    </p>
                    <h2 className="text-lg sm:text-xl font-bold text-zinc-950 dark:text-zinc-50 mt-0.5">
                      Tabelas e Esquemas para Passar ao Caderno
                    </h2>
                  </div>

                  <Button
                    variant={copiedNotebook ? 'primary' : 'secondary'}
                    size="md"
                    data-testid="btn-copy-notebook"
                    onClick={handleCopyNotebook}
                    leftIcon={
                      copiedNotebook ? (
                        <Check className="w-4 h-4" />
                      ) : (
                        <ClipboardCopy className="w-4 h-4" />
                      )
                    }
                  >
                    {copiedNotebook ? 'Copiado!' : 'Copiar apontamentos'}
                  </Button>
                </div>

                {/* TABELAS */}
                {activeLesson.notebook.tables && activeLesson.notebook.tables.length > 0 && (
                  <div className="space-y-4">
                    <h3 className="text-sm font-bold text-zinc-950 dark:text-zinc-50 flex items-center gap-2">
                      <Table2 className="w-4 h-4 text-[#047857] dark:text-[#10B981]" />
                      <span>Tabelas para copiar para o caderno</span>
                    </h3>

                    <div className="space-y-4">
                      {activeLesson.notebook.tables.map((table) => (
                        <div
                          key={table.title}
                          data-testid="academy-notebook-table"
                          className="rounded-xl border border-zinc-200 dark:border-zinc-800 overflow-hidden bg-white dark:bg-[#111113]"
                        >
                          <div className="px-4 py-3 bg-[#111113] text-white border-b border-zinc-800 flex flex-wrap items-center justify-between gap-2">
                            <p className="text-xs sm:text-sm font-bold text-[#10B981]">{table.title}</p>
                            {table.caption && (
                              <span className="text-xs text-zinc-400">{table.caption}</span>
                            )}
                          </div>
                          <div className="overflow-x-auto">
                            <table className="w-full text-left border-collapse">
                              <thead>
                                <tr className="bg-zinc-50 dark:bg-[#18181B] border-b border-zinc-200 dark:border-zinc-800">
                                  {table.headers.map((header) => (
                                    <th
                                      key={header}
                                      className="px-4 py-2.5 text-xs font-semibold text-zinc-700 dark:text-zinc-200 border-r last:border-r-0 border-zinc-200 dark:border-zinc-800"
                                    >
                                      {header}
                                    </th>
                                  ))}
                                </tr>
                              </thead>
                              <tbody>
                                {table.rows.map((row, rIdx) => (
                                  <tr
                                    key={rIdx}
                                    className="border-b last:border-b-0 border-zinc-100 dark:border-zinc-800/80 odd:bg-white dark:odd:bg-[#111113] even:bg-zinc-50/50 dark:even:bg-[#141417]"
                                  >
                                    {row.map((cell, cIdx) => (
                                      <td
                                        key={cIdx}
                                        className={`px-4 py-2.5 text-xs sm:text-[13px] border-r last:border-r-0 border-zinc-100 dark:border-zinc-800/80 ${
                                          cIdx === 0
                                            ? 'font-semibold text-zinc-950 dark:text-zinc-50'
                                            : 'text-zinc-600 dark:text-zinc-300'
                                        }`}
                                      >
                                        {cell}
                                      </td>
                                    ))}
                                  </tr>
                                ))}
                              </tbody>
                            </table>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* ESQUEMAS VISUAIS */}
                {activeLesson.notebook.schemas && activeLesson.notebook.schemas.length > 0 && (
                  <div className="space-y-4">
                    <h3 className="text-sm font-bold text-zinc-950 dark:text-zinc-50 flex items-center gap-2">
                      <GitBranch className="w-4 h-4 text-[#047857] dark:text-[#10B981]" />
                      <span>Esquemas visuais para desenhar no caderno</span>
                    </h3>

                    <div className="space-y-4">
                      {activeLesson.notebook.schemas.map((schema) => (
                        <div
                          key={schema.title}
                          data-testid="academy-notebook-schema"
                          className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/70 dark:bg-[#18181B] p-4 sm:p-5 space-y-4"
                        >
                          <div>
                            <p className="text-sm font-bold text-zinc-950 dark:text-zinc-50">
                              {schema.title}
                            </p>
                            {schema.subtitle && (
                              <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
                                {schema.subtitle}
                              </p>
                            )}
                          </div>

                          {schema.kind === 'flow' ? (
                            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
                              {schema.nodes.map((node, nIdx) => (
                                <React.Fragment key={node.label}>
                                  <div
                                    className={`flex-1 p-3.5 rounded-xl border text-center ${
                                      node.highlight
                                        ? 'bg-[#047857] dark:bg-[#10B981] text-white dark:text-[#032217] border-transparent'
                                        : 'bg-white dark:bg-[#111113] border-zinc-200 dark:border-zinc-800 text-zinc-950 dark:text-zinc-50'
                                    }`}
                                  >
                                    <p className="text-xs sm:text-sm font-bold">{node.label}</p>
                                    {node.sublabel && (
                                      <p
                                        className={`text-[11px] mt-1 ${
                                          node.highlight
                                            ? 'opacity-90'
                                            : 'text-zinc-500 dark:text-zinc-400'
                                        }`}
                                      >
                                        {node.sublabel}
                                      </p>
                                    )}
                                  </div>
                                  {nIdx < schema.nodes.length - 1 && (
                                    <div className="flex items-center justify-center text-zinc-400 shrink-0">
                                      <ArrowRight className="hidden sm:block w-4 h-4" />
                                      <ArrowDown className="sm:hidden w-4 h-4" />
                                    </div>
                                  )}
                                </React.Fragment>
                              ))}
                            </div>
                          ) : (
                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                              {schema.nodes.map((node) => (
                                <div
                                  key={node.label}
                                  className={`p-4 rounded-xl border ${
                                    node.highlight
                                      ? 'bg-[#111113] text-white border-[#10B981]'
                                      : 'bg-white dark:bg-[#111113] border-zinc-200 dark:border-zinc-800 text-zinc-950 dark:text-zinc-50'
                                  }`}
                                >
                                  <p
                                    className={`text-sm font-bold ${
                                      node.highlight ? 'text-[#10B981]' : ''
                                    }`}
                                  >
                                    {node.label}
                                  </p>
                                  {node.sublabel && (
                                    <p
                                      className={`text-xs mt-1 leading-relaxed ${
                                        node.highlight
                                          ? 'text-zinc-300'
                                          : 'text-zinc-500 dark:text-zinc-400'
                                      }`}
                                    >
                                      {node.sublabel}
                                    </p>
                                  )}
                                </div>
                              ))}
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Pontos de Matéria */}
                <div className="space-y-2.5">
                  <h3 className="text-sm font-bold text-zinc-950 dark:text-zinc-50 flex items-center gap-2">
                    <ListChecks className="w-4 h-4 text-[#047857] dark:text-[#10B981]" />
                    <span>Pontos-chave para anotar</span>
                  </h3>
                  <ul className="space-y-2">
                    {activeLesson.notebook.summaryPoints.map((point, idx) => (
                      <li
                        key={idx}
                        className="p-3 rounded-xl bg-zinc-50 dark:bg-[#18181B] border border-zinc-200 dark:border-zinc-800 text-xs sm:text-sm font-medium text-zinc-800 dark:text-zinc-100 flex items-start gap-2.5"
                      >
                        <span className="w-5 h-5 rounded-md bg-[#047857] dark:bg-[#10B981] text-white dark:text-[#032217] text-[11px] font-bold flex items-center justify-center shrink-0 tabular-nums mt-0.5">
                          {idx + 1}
                        </span>
                        <span className="leading-relaxed">{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Definições */}
                <div className="space-y-2.5">
                  <h3 className="text-sm font-bold text-zinc-950 dark:text-zinc-50 flex items-center gap-2">
                    <Layers className="w-4 h-4 text-[#047857] dark:text-[#10B981]" />
                    <span>Definições essenciais</span>
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {activeLesson.notebook.definitions.map((item) => (
                      <div
                        key={item.term}
                        className="p-3.5 rounded-xl bg-zinc-50 dark:bg-[#18181B] border border-zinc-200 dark:border-zinc-800"
                      >
                        <p className="text-xs font-bold text-[#047857] dark:text-[#34D399]">
                          {item.term}
                        </p>
                        <p className="text-xs sm:text-[13px] text-zinc-700 dark:text-zinc-300 mt-1 leading-relaxed">
                          {item.definition}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Perguntas para praticar no caderno */}
                <div className="bg-amber-50/70 dark:bg-amber-500/10 rounded-xl border border-amber-200 dark:border-amber-500/30 p-4 space-y-2">
                  <p className="text-xs font-bold text-amber-800 dark:text-amber-300">
                    Perguntas para escreveres e responderes no caderno:
                  </p>
                  <ol className="space-y-1.5 list-decimal list-inside text-xs sm:text-sm font-medium text-zinc-800 dark:text-zinc-100">
                    {activeLesson.notebook.openQuestions.map((q) => (
                      <li key={q}>{q}</li>
                    ))}
                  </ol>
                </div>

                {/* Navegação Anterior / Próximo */}
                <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-zinc-100 dark:border-zinc-800">
                  <Button
                    variant="secondary"
                    size="md"
                    onClick={() => goToStep('learn', false)}
                    leftIcon={<ArrowLeft className="w-4 h-4" />}
                  >
                    Anterior (Aprender)
                  </Button>

                  <Button
                    variant="primary"
                    size="lg"
                    data-testid="btn-academy-next-step"
                    onClick={() => goToStep('apply', true)}
                    rightIcon={<ArrowRight className="w-4 h-4" />}
                  >
                    Próximo: Aplicar (4 Perguntas)
                  </Button>
                </div>
              </Card>
            </div>
          )}

          {/* ETAPA 3: APLICAR */}
          {activeStep === 'apply' && (
            <div className="space-y-4" data-testid="academy-panel-apply">
              <div className="flex items-center justify-between">
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={() => goToStep('notes', false)}
                  leftIcon={<ArrowLeft className="w-3.5 h-3.5" />}
                >
                  Anterior (Anotar)
                </Button>
              </div>

              <LessonQuizTab
                lesson={activeLesson}
                record={lessonRecord}
                hasNextLesson={activeLesson.id < 15}
                onSelectAnswer={handleSelectQuizAnswer}
                onSubmitQuiz={handleSubmitQuiz}
                onResetQuiz={handleResetQuiz}
                onGoToExplanation={() => goToStep('learn', false)}
                onGoToNextLesson={() => handleOpenLevelFromRoad(activeLesson.id + 1)}
                onBackToRoad={handleBackToRoad}
                onOpenRewardsModal={() => setRewardsModalOpen(true)}
              />
            </div>
          )}
        </div>
      )}

      <CertificateModal
        isOpen={rewardsModalOpen}
        progress={progress}
        defaultCompanyName={profile.name}
        onUpdateStudentName={(name) =>
          saveUpdatedProgress((curr) => ({ ...curr, studentName: name }))
        }
        onClose={() => setRewardsModalOpen(false)}
      />
    </div>
  );
};
