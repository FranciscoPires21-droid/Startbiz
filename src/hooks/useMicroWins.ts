import { useMemo } from 'react';
import { AppView, CompanyProfile } from '../types';

export interface MicroWinStep {
  id: 'idea' | 'brand' | 'produtos' | 'client' | 'finances' | 'marketing' | 'plan';
  order: number;
  label: string;
  shortDesc: string;
  weightPercent: number;
  coinHint: number;
  completed: boolean;
  targetView: AppView;
}

export interface MicroWinJourney {
  steps: MicroWinStep[];
  completedCount: number;
  totalCount: number;
  percent: number;
  currentStep: MicroWinStep;
  nextStep: MicroWinStep | null;
}

export function computeMicroWinJourney(profile: CompanyProfile): MicroWinJourney {
  const hasIdea =
    Boolean(profile.name?.trim()) && Boolean(profile.productService?.trim());
  const hasBrand =
    Boolean(profile.brand?.slogan?.trim()) && Boolean(profile.brand?.logoIcon);
  const hasProduct = (profile.products || []).length > 0;
  const hasClient =
    Boolean(profile.targetAudience?.trim()) &&
    (Boolean(profile.problemSolved?.trim()) || (profile.clients || []).length > 0);
  const hasFinances =
    (profile.financials?.averagePrice || 0) > 0 &&
    (profile.financials?.expectedClients || 0) > 0;
  const hasMarketing =
    (profile.campaigns || []).length > 0 ||
    (profile.notes || []).some((n) => n.category === 'Marketing') ||
    Boolean(profile.checklist?.marketing);
  const hasPlan =
    Boolean(profile.checklist?.objectives) ||
    (profile.tasks || []).length > 0 ||
    (hasIdea && hasBrand && hasFinances);

  const steps: MicroWinStep[] = [
    {
      id: 'idea',
      order: 1,
      label: 'Ideia & Nome',
      shortDesc: 'Nome da empresa e oferta principal',
      weightPercent: 10,
      coinHint: 15,
      completed: hasIdea,
      targetView: 'idea',
    },
    {
      id: 'brand',
      order: 2,
      label: 'Marca & Cores',
      shortDesc: 'Estilo, paleta e slogan',
      weightPercent: 15,
      coinHint: 20,
      completed: hasBrand,
      targetView: 'brand',
    },
    {
      id: 'produtos',
      order: 3,
      label: '1º Produto / Serviço',
      shortDesc: 'Item com preço e custo definidos',
      weightPercent: 15,
      coinHint: 20,
      completed: hasProduct,
      targetView: 'produtos',
    },
    {
      id: 'client',
      order: 4,
      label: 'Cliente Ideal',
      shortDesc: 'Quem compra e que dor resolves',
      weightPercent: 15,
      coinHint: 15,
      completed: hasClient,
      targetView: 'client',
    },
    {
      id: 'finances',
      order: 5,
      label: 'Simular Lucro',
      shortDesc: 'Preço, clientes e break-even',
      weightPercent: 15,
      coinHint: 20,
      completed: hasFinances,
      targetView: 'finances',
    },
    {
      id: 'marketing',
      order: 6,
      label: 'Ativar Marketing',
      shortDesc: 'Post inicial ou campanha ativa',
      weightPercent: 15,
      coinHint: 20,
      completed: hasMarketing,
      targetView: 'marketing',
    },
    {
      id: 'plan',
      order: 7,
      label: 'Rever Plano',
      shortDesc: 'Documento final pronto a partilhar',
      weightPercent: 15,
      coinHint: 25,
      completed: hasPlan,
      targetView: 'plan',
    },
  ];

  const completedCount = steps.filter((s) => s.completed).length;
  const percent = Math.min(
    100,
    steps.reduce((acc, s) => acc + (s.completed ? s.weightPercent : 0), 0)
  );
  const firstPending = steps.find((s) => !s.completed) || steps[steps.length - 1];
  const nextStep =
    steps.find((s) => !s.completed && s.id !== firstPending.id) ||
    (firstPending.completed ? null : firstPending);

  return {
    steps,
    completedCount,
    totalCount: steps.length,
    percent,
    currentStep: firstPending,
    nextStep,
  };
}

export function useMicroWins(profile: CompanyProfile, currentView?: AppView) {
  return useMemo(() => {
    const journey = computeMicroWinJourney(profile);
    const activeStep =
      journey.steps.find((s) => s.targetView === currentView) ||
      journey.currentStep;

    const currentIdx = journey.steps.findIndex((s) => s.id === activeStep.id);
    const nextAfterCurrent =
      journey.steps
        .slice(currentIdx + 1)
        .find((s) => !s.completed) ||
      journey.steps[currentIdx + 1] ||
      journey.steps.find((s) => !s.completed && s.id !== activeStep.id) ||
      null;

    return {
      journey,
      activeStep,
      nextAfterCurrent,
    };
  }, [profile, currentView]);
}
