import React, { useState } from 'react';
import {
  Copy,
  Check,
  Share2,
  Zap,
  StickyNote,
  Plus,
  Trash2,
  Sparkles,
  ChevronDown,
} from 'lucide-react';
import { CalendarTargetView, CompanyProfile, CompanyNote } from '../types';
import { COLOR_PRESETS } from '../data/brandTemplates';
import { BrandLogoRenderer } from './BrandLogoRenderer';
import { SocialPostStudio } from './SocialPostStudio';
import { MicroWinStrip } from './MicroWinStrip';

interface MarketingHubProps {
  profile: CompanyProfile;
  onUpdateProfile: (updated: Partial<CompanyProfile>) => void;
  onNavigateTool?: (targetView: CalendarTargetView) => void;
}

type MarketingCategory =
  | 'nome'
  | 'slogan'
  | 'publico'
  | 'posicionamento'
  | 'conteudo'
  | 'redes'
  | 'anuncios'
  | 'campanhas'
  | 'notas';

export const MarketingHub: React.FC<MarketingHubProps> = ({
  profile,
  onUpdateProfile,
  onNavigateTool,
}) => {
  const [activeCategory, setActiveCategory] = useState<MarketingCategory>('slogan');
  const [showMoreChannels, setShowMoreChannels] = useState(false);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  // Notas rápidas associadas à empresa atual
  const notes = profile.notes || [];
  const [newNoteTitle, setNewNoteTitle] = useState('');
  const [newNoteContent, setNewNoteContent] = useState('');

  const companyName = profile.name || 'A Tua Empresa';
  const companyArea = profile.businessArea || 'Serviços';
  const targetAudience = profile.targetAudience || 'Clientes prioritários';
  const productService = profile.productService || 'Solução e produto especializado';
  const brandPreset = COLOR_PRESETS[profile.brand?.colors || 'moderna'] || COLOR_PRESETS.moderna;
  const brandPalette = profile.brand?.customPalette || brandPreset.paletteColors;
  const activeCampaigns = profile.campaigns || [];
  const totalCampaignBudget = activeCampaigns.reduce((s, c) => s + (Number(c.budget) || 0), 0);
  const totalCampaignRevenue = activeCampaigns.reduce((s, c) => s + (Number(c.revenueGenerated) || 0), 0);

  const copyToClipboard = (text: string, key: string) => {
    navigator.clipboard?.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2000);
  };

  const handleApplySlogan = (slogan: string) => {
    onUpdateProfile({
      brand: {
        ...profile.brand,
        slogan,
      },
      checklist: {
        ...profile.checklist,
        marketing: true,
      },
    });
    copyToClipboard(slogan, 'applied-slogan');
  };

  const handleApplyName = (name: string) => {
    onUpdateProfile({
      name,
    });
    copyToClipboard(name, 'applied-name');
  };

  // 1. Gerador Determinístico de Nomes
  const nameFormulas = [
    {
      title: 'Composto & Descritivo',
      example: `${companyName} Prime`,
      desc: 'Transmite autoridade, qualidade e clareza imediata.',
    },
    {
      title: 'Sufixo Moderno (Tech / SaaS)',
      example: `${companyName.replace(/\s+/g, '')}ify`,
      desc: 'Popular em soluções digitais e processos automatizados.',
    },
    {
      title: 'Raiz Artesanal / Local',
      example: `Atelier ${companyName}`,
      desc: 'Ideal para negócios que valorizam proximidade e cuidado manual.',
    },
    {
      title: 'Conceito Direto de Solução',
      example: `Ponto ${companyName}`,
      desc: 'Fácil de memorizar, informal e prático.',
    },
  ];

  // 2. Fórmulas Comprovadas de Slogan
  const sloganFormulas = [
    {
      formula: 'Benefício Direto + Agilidade',
      text: `${productService}: mais simplicidade e menos preocupações para o teu dia a dia.`,
      type: 'Clareza Prática',
    },
    {
      formula: 'Transformação Específica',
      text: `Criado para ${targetAudience} que exigem qualidade e transparência.`,
      type: 'Segmentação Forte',
    },
    {
      formula: 'Pergunta Provocatória',
      text: `E se criar a tua rotina com ${companyName} fosse muito mais simples?`,
      type: 'Curiosidade',
    },
    {
      formula: 'Compromisso de Excelência',
      text: `${companyName} — Da ideia ao negócio com resultados reais.`,
      type: 'Autoridade',
    },
  ];

  // 3. Fórmulas de Anúncios (AIDA e PAS)
  const adTemplates = [
    {
      framework: 'Framework AIDA',
      headline: `Atenção: estás cansado de perder tempo com soluções complicadas?`,
      body: `Conhece a ${companyName}. Desenvolvemos ${productService} a pensar em ${targetAudience}. Menos burocracia, resultados comprovados e suporte dedicado.`,
      cta: `Clica agora no botão abaixo e dá o primeiro passo.`,
    },
    {
      framework: 'Framework PAS',
      headline: `Sabes quanto tempo e dinheiro perdes por não ter a solução certa?`,
      body: `O mercado está cheio de alternativas genéricas que não resolvem o teu problema real. A ${companyName} elimina essas dores com uma abordagem personalizada para ${targetAudience}.`,
      cta: `Entra em contacto hoje e recebe uma proposta sem compromisso.`,
    },
    {
      framework: 'Framework BAB',
      headline: `Imagina ter os teus objetivos organizados e a funcionar já este mês.`,
      body: `Antes, o processo era confuso e demorado. Com ${companyName}, tens ${productService} pronto a entregar valor desde o primeiro dia.`,
      cta: `Reserva a tua vaga ou encomenda agora com condições exclusivas.`,
    },
  ];

  const handleApplyOneClickPreset = () => {
    const chosenSlogan = profile.brand?.slogan?.trim() || sloganFormulas[3].text;
    const starterCampaignExists = activeCampaigns.length > 0;
    onUpdateProfile({
      brand: {
        ...profile.brand,
        slogan: chosenSlogan,
      },
      checklist: {
        ...profile.checklist,
        marketing: true,
      },
      campaigns: starterCampaignExists
        ? activeCampaigns
        : [
            {
              id: `cmp-${Date.now()}`,
              name: `Lançamento ${companyName}`,
              channel: 'Instagram',
              budget: 120,
              startDate: new Date().toISOString().split('T')[0],
              endDate: new Date(Date.now() + 21 * 86400000).toISOString().split('T')[0],
              objective: 'Primeiros 20 clientes',
              reach: 1200,
              clicks: 85,
              conversions: 8,
              revenueGenerated: 320,
            },
          ],
    });
    setCopiedKey('preset-applied');
    setTimeout(() => setCopiedKey(null), 2200);
  };

  const handleAddNote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newNoteTitle.trim()) return;
    const newNote: CompanyNote = {
      id: `note-${Date.now()}`,
      title: newNoteTitle.trim(),
      content: newNoteContent.trim(),
      category: 'Marketing',
      colorTag: 'emerald',
      isPinned: false,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    const updated = [newNote, ...notes];
    onUpdateProfile({
      notes: updated,
      checklist: {
        ...profile.checklist,
        marketing: true,
      },
    });
    setNewNoteTitle('');
    setNewNoteContent('');
  };

  const handleDeleteNote = (id: string) => {
    const updated = notes.filter((n) => n.id !== id);
    onUpdateProfile({ notes: updated });
  };

  const coreCategories: { id: MarketingCategory; label: string }[] = [
    { id: 'slogan', label: 'Slogan' },
    { id: 'redes', label: 'Redes Sociais' },
    { id: 'campanhas', label: 'Campanhas' },
    { id: 'nome', label: 'Nome' },
  ];

  const extraCategories: { id: MarketingCategory; label: string }[] = [
    { id: 'publico', label: 'Público' },
    { id: 'posicionamento', label: 'Posicionamento' },
    { id: 'conteudo', label: 'Conteúdo' },
    { id: 'anuncios', label: 'Anúncios' },
    { id: 'notas', label: 'Bloco de Notas' },
  ];

  const isExtraSelected = extraCategories.some((c) => c.id === activeCategory);

  return (
    <div className="w-full max-w-6xl mx-auto px-4 py-6 space-y-5 overflow-x-hidden">
      <MicroWinStrip
        profile={profile}
        currentView="marketing"
        onNavigate={(v) => onNavigateTool?.(v as CalendarTargetView)}
      />

      {/* Cabeçalho + Ação Direta em 1 Clique */}
      <div className="bg-white dark:bg-[#111113] rounded-2xl border border-zinc-200 dark:border-zinc-800 p-5 space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-xl bg-zinc-900 border border-zinc-800 flex items-center justify-center shrink-0 p-1.5">
              <BrandLogoRenderer
                logoUrl={profile.brand?.uploadedLogoUrl}
                iconName={profile.brand?.logoIcon || 'Megaphone'}
                brandName={companyName}
                size="sm"
                variant="foil"
                color={brandPalette[0] || '#10B981'}
              />
            </div>
            <div>
              <span className="text-[11px] font-extrabold uppercase tracking-[0.12em] text-[#047857] dark:text-[#10B981] block">
                Crescimento &amp; Divulgação
              </span>
              <h1 className="text-2xl sm:text-3xl font-black text-zinc-950 dark:text-white tracking-tight">
                Marketing &amp; Comunicação
              </h1>
              <p className="text-xs sm:text-sm text-zinc-500 dark:text-zinc-400 mt-0.5">
                {companyName} · {profile.brand?.style || 'Moderno'}
                {profile.brand?.slogan ? ` · “${profile.brand.slogan}”` : ''}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {/* Swatches da marca */}
            <div className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-zinc-50 dark:bg-[#18181B] border border-zinc-200 dark:border-zinc-800">
              <span className="text-[11px] font-bold text-zinc-500 dark:text-zinc-400 mr-1">
                Paleta:
              </span>
              {brandPalette.map((hex, i) => (
                <span
                  key={i}
                  className="w-3.5 h-3.5 rounded-full border border-black/15 shrink-0"
                  style={{ backgroundColor: hex }}
                  title={hex}
                />
              ))}
            </div>

            {/* Resumo Campanhas Ativas */}
            <div className="px-3.5 py-2 rounded-xl bg-zinc-50 dark:bg-[#18181B] border border-zinc-200 dark:border-zinc-800 text-xs tabular-nums">
              <span className="text-zinc-500 dark:text-zinc-400 font-semibold">Campanhas: </span>
              <strong className="text-zinc-900 dark:text-zinc-100">{activeCampaigns.length}</strong>
              {activeCampaigns.length > 0 && (
                <span className="text-zinc-500 dark:text-zinc-400">
                  {' '}· €{totalCampaignBudget.toLocaleString('pt-PT')} · Retorno €{totalCampaignRevenue.toLocaleString('pt-PT')}
                </span>
              )}
            </div>

            <button
              type="button"
              onClick={handleApplyOneClickPreset}
              className="min-h-[44px] sm:min-h-[38px] px-3.5 py-2 rounded-xl bg-[#047857] hover:bg-[#065F46] dark:bg-[#10B981] dark:hover:bg-[#34D399] text-white dark:text-[#032217] text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer transition-colors duration-150"
            >
              {copiedKey === 'preset-applied' ? (
                <>
                  <Check className="w-3.5 h-3.5" />
                  <span>Kit Inicial Ativo!</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Ativar Marketing em 1 Clique</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Navegação Curta + Mais canais */}
      <div className="space-y-2 pb-1">
        <div className="flex flex-wrap items-center gap-2 border-b border-zinc-200 dark:border-zinc-800 pb-3">
          {coreCategories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setActiveCategory(cat.id)}
              className={`min-h-[44px] sm:min-h-[40px] px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold whitespace-nowrap transition-colors duration-150 cursor-pointer ${
                activeCategory === cat.id
                  ? 'bg-[#047857] dark:bg-[#10B981] text-white dark:text-[#032217]'
                  : 'bg-white dark:bg-[#111113] hover:bg-zinc-100 dark:hover:bg-[#18181B] text-zinc-700 dark:text-zinc-200 border border-zinc-200 dark:border-zinc-800'
              }`}
            >
              {cat.label}
            </button>
          ))}

          <button
            type="button"
            onClick={() => setShowMoreChannels((prev) => !prev)}
            className={`min-h-[44px] sm:min-h-[40px] px-3.5 py-2 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer border transition-colors duration-150 ${
              isExtraSelected || showMoreChannels
                ? 'bg-zinc-900 dark:bg-zinc-800 text-white border-zinc-900 dark:border-zinc-700'
                : 'bg-zinc-50 dark:bg-[#18181B] text-zinc-600 dark:text-zinc-300 border-zinc-200 dark:border-zinc-800 hover:border-zinc-300'
            }`}
          >
            <span>Mais canais ({extraCategories.length})</span>
            <ChevronDown
              className={`w-3.5 h-3.5 transition-transform duration-150 ${
                showMoreChannels ? 'rotate-180' : ''
              }`}
            />
          </button>
        </div>

        {(showMoreChannels || isExtraSelected) && (
          <div className="flex flex-wrap items-center gap-2 pt-1">
            {extraCategories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveCategory(cat.id)}
                className={`min-h-[36px] px-3 py-1.5 rounded-lg text-xs font-bold whitespace-nowrap transition-colors duration-150 cursor-pointer border ${
                  activeCategory === cat.id
                    ? 'bg-[#047857] dark:bg-[#10B981] text-white dark:text-[#032217] border-[#047857] dark:border-[#10B981]'
                    : 'bg-white dark:bg-[#111113] hover:bg-zinc-50 dark:hover:bg-[#18181B] text-zinc-600 dark:text-zinc-300 border-zinc-200 dark:border-zinc-800'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* CONTEÚDO POR CATEGORIA */}
      {/* 1. Nome */}
      {activeCategory === 'nome' && (
        <div className="bg-white dark:bg-[#111113] p-5 rounded-2xl border border-zinc-200 dark:border-zinc-800 space-y-4">
          <h2 className="text-base font-bold text-zinc-900 dark:text-zinc-50">
            Fórmulas de Naming para {companyArea}
          </h2>
          <p className="text-xs text-zinc-500 dark:text-zinc-400">
            Clica em qualquer sugestão para atualizar o nome oficial da empresa.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
            {nameFormulas.map((item, idx) => (
              <div
                key={idx}
                className="p-4 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/70 dark:bg-[#18181B] hover:border-[#047857] dark:hover:border-[#10B981] transition-colors duration-150 flex flex-col justify-between space-y-3"
              >
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-zinc-400 block">
                    {item.title}
                  </span>
                  <p className="text-base font-extrabold text-zinc-900 dark:text-zinc-50 mt-1">
                    {item.example}
                  </p>
                  <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">{item.desc}</p>
                </div>

                <div className="flex items-center gap-2 pt-2 border-t border-zinc-200/70 dark:border-zinc-800">
                  <button
                    type="button"
                    onClick={() => handleApplyName(item.example)}
                    className="text-xs font-bold text-[#047857] dark:text-[#10B981] hover:underline flex items-center gap-1 cursor-pointer"
                  >
                    {copiedKey === 'applied-name' ? (
                      <>
                        <Check className="w-3.5 h-3.5" />
                        <span>Nome Aplicado!</span>
                      </>
                    ) : (
                      <span>Usar como Nome Oficial →</span>
                    )}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 2. Slogan */}
      {activeCategory === 'slogan' && (
        <div className="bg-white dark:bg-[#111113] p-6 rounded-2xl border border-zinc-200 dark:border-zinc-800 space-y-4">
          <h2 className="text-base font-bold text-zinc-900 dark:text-zinc-50">
            Modelos de Slogan para {companyName}
          </h2>
          <p className="text-xs text-zinc-500 dark:text-zinc-400">
            Frases de alto impacto construídas com base no teu produto e público-alvo.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-1">
            {sloganFormulas.map((s, idx) => (
              <div
                key={idx}
                className="p-5 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/70 dark:bg-[#18181B] flex flex-col justify-between space-y-4"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2 text-[11px]">
                    <span className="font-bold uppercase tracking-wider text-[#047857] dark:text-[#10B981]">
                      {s.type}
                    </span>
                    <span className="text-zinc-400">{s.formula}</span>
                  </div>
                  <p className="text-sm font-bold text-zinc-900 dark:text-zinc-100 italic leading-relaxed">
                    &ldquo;{s.text}&rdquo;
                  </p>
                </div>

                <div className="flex items-center justify-between pt-2 border-t border-zinc-200 dark:border-zinc-800">
                  <button
                    type="button"
                    onClick={() => copyToClipboard(s.text, `slogan-${idx}`)}
                    className="text-xs font-semibold text-zinc-500 dark:text-zinc-300 hover:text-zinc-900 dark:hover:text-white flex items-center gap-1 cursor-pointer"
                  >
                    {copiedKey === `slogan-${idx}` ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-[#047857] dark:text-[#10B981]" />
                        <span>Copiado!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Copiar</span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => handleApplySlogan(s.text)}
                    className="text-xs font-bold text-[#047857] dark:text-[#10B981] hover:underline cursor-pointer"
                  >
                    {copiedKey === 'applied-slogan'
                      ? 'Aplicado como Slogan!'
                      : 'Definir como Slogan da Marca →'}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 3. Público */}
      {activeCategory === 'publico' && (
        <div className="bg-white dark:bg-[#111113] p-6 rounded-2xl border border-zinc-200 dark:border-zinc-800 space-y-4">
          <h2 className="text-base font-bold text-zinc-900 dark:text-zinc-50">
            Onde encontrar o teu cliente ideal ({targetAudience})
          </h2>
          <p className="text-xs text-zinc-500 dark:text-zinc-400">
            Mapeamento estratégico dos canais prioritários para alcançar o teu perfil de consumidor.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-1">
            <div className="p-4 bg-zinc-50 dark:bg-[#18181B] rounded-xl border border-zinc-200 dark:border-zinc-800 space-y-2">
              <span className="text-xs font-bold uppercase text-[#047857] dark:text-[#10B981] block">
                Canais Digitais
              </span>
              <ul className="text-xs text-zinc-600 dark:text-zinc-300 space-y-1.5 list-disc pl-4">
                <li>Instagram / TikTok para descoberta visual</li>
                <li>Google Maps / Google Meu Negócio se tiver localização</li>
                <li>WhatsApp Business para fecho rápido de vendas</li>
              </ul>
            </div>

            <div className="p-4 bg-zinc-50 dark:bg-[#18181B] rounded-xl border border-zinc-200 dark:border-zinc-800 space-y-2">
              <span className="text-xs font-bold uppercase text-[#047857] dark:text-[#10B981] block">
                Canais Presenciais
              </span>
              <ul className="text-xs text-zinc-600 dark:text-zinc-300 space-y-1.5 list-disc pl-4">
                <li>Parcerias com negócios complementares da zona</li>
                <li>Eventos locais e feiras temáticas</li>
                <li>Folhetos e cartazes em pontos de alta passagem</li>
              </ul>
            </div>

            <div className="p-4 bg-zinc-50 dark:bg-[#18181B] rounded-xl border border-zinc-200 dark:border-zinc-800 space-y-2">
              <span className="text-xs font-bold uppercase text-[#047857] dark:text-[#10B981] block">
                Mecanismo de Confiança
              </span>
              <ul className="text-xs text-zinc-600 dark:text-zinc-300 space-y-1.5 list-disc pl-4">
                <li>Depoimentos reais e fotos antes/depois</li>
                <li>Garantia clara de devolução ou satisfação</li>
                <li>Primeiro contacto sem compromisso</li>
              </ul>
            </div>
          </div>
        </div>
      )}

      {/* 4. Posicionamento */}
      {activeCategory === 'posicionamento' && (
        <div className="bg-white dark:bg-[#111113] p-6 rounded-2xl border border-zinc-200 dark:border-zinc-800 space-y-5">
          <h2 className="text-base font-bold text-zinc-900 dark:text-zinc-50">
            Declaração de Posicionamento Oficial
          </h2>
          <p className="text-xs text-zinc-500 dark:text-zinc-400">
            A frase mestre que define por que razão o cliente te escolhe a ti em vez da concorrência:
          </p>

          <div className="p-6 bg-zinc-950 dark:bg-[#18181B] border border-zinc-800 text-zinc-100 rounded-xl space-y-3 font-mono text-xs sm:text-sm leading-relaxed">
            <p>
              &ldquo;Para <strong>{targetAudience}</strong> que precisam de resolver{' '}
              <strong>{profile.problemSolved || 'a sua dor principal'}</strong>, a{' '}
              <strong>{companyName}</strong> é a solução em <strong>{companyArea}</strong> que oferece{' '}
              <strong>{productService}</strong>, ao contrário das soluções tradicionais, porque entregamos com foco em simplicidade e valor direto.&rdquo;
            </p>
          </div>

          <button
            type="button"
            onClick={() =>
              copyToClipboard(
                `Para ${targetAudience} que precisam de resolver ${profile.problemSolved || 'a sua dor principal'}, a ${companyName} é a solução que oferece ${productService}.`,
                'posicionamento'
              )
            }
            className="px-4 py-2 rounded-xl bg-zinc-100 dark:bg-[#18181B] hover:bg-zinc-200 dark:hover:bg-zinc-800 text-zinc-800 dark:text-zinc-100 border border-zinc-200 dark:border-zinc-700 font-bold text-xs flex items-center gap-2 cursor-pointer"
          >
            {copiedKey === 'posicionamento' ? (
              <>
                <Check className="w-3.5 h-3.5 text-[#047857] dark:text-[#10B981]" />
                <span>Declaração copiada!</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" />
                <span>Copiar Declaração</span>
              </>
            )}
          </button>
        </div>
      )}

      {/* 5. Conteúdo */}
      {activeCategory === 'conteudo' && (
        <div className="bg-white dark:bg-[#111113] p-6 rounded-2xl border border-zinc-200 dark:border-zinc-800 space-y-5">
          <h2 className="text-base font-bold text-zinc-900 dark:text-zinc-50">
            Calendário Semanal de 5 Pilares de Conteúdo
          </h2>
          <p className="text-xs text-zinc-500 dark:text-zinc-400">
            Publica 3 a 5 vezes por semana alternando estes pilares:
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-5 gap-3 pt-1">
            {[
              { dia: 'Segunda-feira', pilar: 'Educação / Dica', desc: 'Ensina algo prático que resolve uma dor rápida do teu cliente.' },
              { dia: 'Terça-feira', pilar: 'Bastidores', desc: 'Mostra como preparas o produto, o espaço ou a rotina da empresa.' },
              { dia: 'Quarta-feira', pilar: 'Prova Social', desc: 'Partilha a mensagem de um cliente satisfeito ou um caso de sucesso.' },
              { dia: 'Quinta-feira', pilar: 'Mitos & Erros', desc: 'Desmistifica uma crença errada que as pessoas têm no teu setor.' },
              { dia: 'Sexta-feira', pilar: 'Oferta Direta', desc: 'Chamada clara para comprar, agendar ou enviar mensagem privada.' },
            ].map((col, idx) => (
              <div
                key={idx}
                className="p-4 bg-zinc-50 dark:bg-[#18181B] rounded-xl border border-zinc-200 dark:border-zinc-800 space-y-2"
              >
                <span className="text-[10px] font-bold text-[#047857] dark:text-[#10B981] uppercase block">
                  {col.dia}
                </span>
                <h3 className="text-xs font-extrabold text-zinc-900 dark:text-zinc-50">
                  {col.pilar}
                </h3>
                <p className="text-[11px] text-zinc-600 dark:text-zinc-400 leading-snug">
                  {col.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 6. Redes Sociais */}
      {activeCategory === 'redes' && (
        <div className="space-y-6">
          <SocialPostStudio profile={profile} />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pt-2">
            <div className="bg-white dark:bg-[#111113] p-5 rounded-2xl border border-zinc-200 dark:border-zinc-800 space-y-3">
              <h3 className="text-sm font-bold text-zinc-900 dark:text-zinc-50 flex items-center gap-2">
                <Share2 className="w-4 h-4 text-[#047857] dark:text-[#10B981]" />
                Instagram &amp; TikTok (Descoberta &amp; Desejo)
              </h3>
              <ul className="text-xs text-zinc-600 dark:text-zinc-300 space-y-2 list-disc pl-4 leading-relaxed">
                <li>Usa vídeos verticais (Reels/TikTok) de 15 a 30 segundos mostrando o resultado direto do produto.</li>
                <li>Nos Stories, foca em perguntas e respostas para criar proximidade com quem já te segue.</li>
                <li>A biografia do perfil deve ter: o que fazes + para quem + link direto de contacto.</li>
              </ul>
            </div>

            <div className="bg-white dark:bg-[#111113] p-5 rounded-2xl border border-zinc-200 dark:border-zinc-800 space-y-3">
              <h3 className="text-sm font-bold text-zinc-900 dark:text-zinc-50 flex items-center gap-2">
                <Zap className="w-4 h-4 text-[#047857] dark:text-[#10B981]" />
                WhatsApp Business (Conversão &amp; Fecho)
              </h3>
              <ul className="text-xs text-zinc-600 dark:text-zinc-300 space-y-2 list-disc pl-4 leading-relaxed">
                <li>Cria um catálogo atualizado com fotos e preços transparentes.</li>
                <li>Mensagem automática de boas-vindas curta com horário de atendimento.</li>
                <li>Respostas rápidas guardadas para as 5 dúvidas mais frequentes de clientes.</li>
              </ul>
            </div>
          </div>
        </div>
      )}

      {/* 7. Anúncios */}
      {activeCategory === 'anuncios' && (
        <div className="bg-white dark:bg-[#111113] p-6 rounded-2xl border border-zinc-200 dark:border-zinc-800 space-y-4">
          <h2 className="text-base font-bold text-zinc-900 dark:text-zinc-50">
            Textos de Anúncios de Alta Conversão
          </h2>
          <p className="text-xs text-zinc-500 dark:text-zinc-400">
            Fórmulas comprovadas prontas a copiar para campanhas no Meta Ads ou Google.
          </p>

          <div className="space-y-4 pt-1">
            {adTemplates.map((ad, idx) => (
              <div
                key={idx}
                className="p-5 bg-zinc-50 dark:bg-[#18181B] rounded-xl border border-zinc-200 dark:border-zinc-800 space-y-3"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold text-[#047857] dark:text-[#10B981] uppercase tracking-wider">
                    {ad.framework}
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      copyToClipboard(`${ad.headline}\n\n${ad.body}\n\n${ad.cta}`, `ad-${idx}`)
                    }
                    className="text-xs font-semibold text-zinc-600 dark:text-zinc-300 hover:text-zinc-900 dark:hover:text-white flex items-center gap-1 cursor-pointer"
                  >
                    {copiedKey === `ad-${idx}` ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-[#047857] dark:text-[#10B981]" />
                        <span>Copiado!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Copiar Anúncio</span>
                      </>
                    )}
                  </button>
                </div>

                <p className="text-sm font-extrabold text-zinc-900 dark:text-zinc-50">{ad.headline}</p>
                <p className="text-xs text-zinc-700 dark:text-zinc-300 leading-relaxed">{ad.body}</p>
                <p className="text-xs font-bold text-[#047857] dark:text-[#10B981]">{ad.cta}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 8. Campanhas */}
      {activeCategory === 'campanhas' && (
        <div className="space-y-5">
          {activeCampaigns.length > 0 && (
            <div className="bg-white dark:bg-[#111113] p-5 rounded-2xl border border-zinc-200 dark:border-zinc-800 space-y-3">
              <h2 className="text-sm font-extrabold text-zinc-900 dark:text-zinc-50">
                Campanhas Registadas da Empresa ({activeCampaigns.length})
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {activeCampaigns.map((cmp) => (
                  <div
                    key={cmp.id}
                    className="p-4 rounded-xl bg-zinc-50 dark:bg-[#18181B] border border-zinc-200 dark:border-zinc-800 flex items-center justify-between gap-3"
                  >
                    <div>
                      <span className="text-[10px] font-bold uppercase text-[#047857] dark:text-[#10B981]">
                        {cmp.channel}
                      </span>
                      <p className="text-sm font-bold text-zinc-900 dark:text-zinc-50">{cmp.name}</p>
                      <p className="text-[11px] text-zinc-500 dark:text-zinc-400">{cmp.objective}</p>
                    </div>
                    <div className="text-right text-xs tabular-nums">
                      <p className="font-bold text-zinc-900 dark:text-zinc-100">
                        Orçamento: €{cmp.budget}
                      </p>
                      <p className="font-semibold text-[#047857] dark:text-[#10B981]">
                        Retorno: €{cmp.revenueGenerated}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <div className="bg-white dark:bg-[#111113] p-5 rounded-2xl border border-zinc-200 dark:border-zinc-800 space-y-3">
              <span className="text-xs font-bold uppercase text-[#047857] dark:text-[#10B981] block">
                Campanha 01
              </span>
              <h3 className="text-sm font-extrabold text-zinc-900 dark:text-zinc-50">
                Lançamento dos 50 Primeiros
              </h3>
              <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
                Oferece uma vantagem exclusiva apenas para os primeiros 50 clientes que efetuarem compra. Cria urgência real sem desvalorizar o preço.
              </p>
            </div>

            <div className="bg-white dark:bg-[#111113] p-5 rounded-2xl border border-zinc-200 dark:border-zinc-800 space-y-3">
              <span className="text-xs font-bold uppercase text-[#047857] dark:text-[#10B981] block">
                Campanha 02
              </span>
              <h3 className="text-sm font-extrabold text-zinc-900 dark:text-zinc-50">
                Programa &ldquo;Amigo Traz Amigo&rdquo;
              </h3>
              <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
                Cada cliente atual que indicar um amigo ganha um benefício no próximo pedido, reduzindo o custo de aquisição a zero.
              </p>
            </div>

            <div className="bg-white dark:bg-[#111113] p-5 rounded-2xl border border-zinc-200 dark:border-zinc-800 space-y-3">
              <span className="text-xs font-bold uppercase text-amber-600 dark:text-amber-400 block">
                Campanha 03
              </span>
              <h3 className="text-sm font-extrabold text-zinc-900 dark:text-zinc-50">
                Parceria de Tráfego Cruzado
              </h3>
              <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
                Faz uma ação conjunta com outro profissional da tua zona que vende para o mesmo público sem ser concorrente direto.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* 9. Bloco de Notas */}
      {activeCategory === 'notas' && (
        <div className="bg-white dark:bg-[#111113] p-6 rounded-2xl border border-zinc-200 dark:border-zinc-800 space-y-4">
          <h2 className="text-base font-bold text-zinc-900 dark:text-zinc-50 flex items-center gap-2">
            <StickyNote className="w-5 h-5 text-amber-500" />
            <span>Bloco de Notas e Rascunhos de Marketing</span>
          </h2>
          <p className="text-xs text-zinc-500 dark:text-zinc-400">
            Guarda ideias de campanhas, contactos ou mensagens diretamente no perfil de{' '}
            <strong>{companyName}</strong>.
          </p>

          <form
            onSubmit={handleAddNote}
            className="space-y-3 bg-zinc-50 dark:bg-[#18181B] p-4 rounded-xl border border-zinc-200 dark:border-zinc-800"
          >
            <input
              type="text"
              value={newNoteTitle}
              onChange={(e) => setNewNoteTitle(e.target.value)}
              placeholder="Título da nota (ex: Ideia para vídeo no Instagram)..."
              className="w-full px-3 py-2 rounded-lg border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-[#111113] text-xs font-semibold text-zinc-900 dark:text-zinc-100 outline-hidden focus:border-[#047857] dark:focus:border-[#10B981]"
            />
            <textarea
              rows={2}
              value={newNoteContent}
              onChange={(e) => setNewNoteContent(e.target.value)}
              placeholder="Detalhes ou texto da ideia..."
              className="w-full px-3 py-2 rounded-lg border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-[#111113] text-xs text-zinc-900 dark:text-zinc-100 outline-hidden resize-none focus:border-[#047857] dark:focus:border-[#10B981]"
            />
            <button
              type="submit"
              className="px-4 py-2 bg-[#047857] hover:bg-[#065F46] dark:bg-[#10B981] dark:hover:bg-[#34D399] text-white dark:text-[#032217] font-bold text-xs rounded-lg transition-colors duration-150 flex items-center gap-1.5 cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Guardar Nota</span>
            </button>
          </form>

          {notes.length === 0 ? (
            <p className="text-xs text-zinc-500 dark:text-zinc-400 py-4 text-center">
              Ainda não tens notas guardadas para esta empresa.
            </p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
              {notes.map((note) => (
                <div
                  key={note.id}
                  className="p-4 bg-white dark:bg-[#18181B] rounded-xl border border-zinc-200 dark:border-zinc-800 flex flex-col justify-between space-y-3"
                >
                  <div>
                    <h3 className="text-xs font-bold text-zinc-900 dark:text-zinc-50">{note.title}</h3>
                    <p className="text-xs text-zinc-600 dark:text-zinc-300 mt-1 whitespace-pre-line leading-relaxed">
                      {note.content}
                    </p>
                  </div>
                  <div className="flex items-center justify-between pt-2 border-t border-zinc-100 dark:border-zinc-800 text-[10px] text-zinc-400">
                    <span className="tabular-nums">
                      {new Date(note.createdAt).toLocaleDateString('pt-PT')}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleDeleteNote(note.id)}
                      className="text-rose-500 hover:text-rose-400 p-1 cursor-pointer"
                      aria-label="Remover nota"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
