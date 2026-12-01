import React, { useState, useRef } from 'react';
import {
  Sparkles,
  Share2,
  Copy,
  Check,
  Download,
  Eye,
  Sliders,
  Maximize2,
  Smartphone,
  Square,
  RectangleHorizontal,
  Palette,
  Layers,
  Flame,
  Gem,
  Zap,
  Leaf,
  FileText,
  Star,
  Tag,
  ArrowRight,
  RefreshCw,
} from 'lucide-react';
import { CompanyProfile } from '../types';
import { StartBizLogo } from './StartBizLogo';
import { DynamicIcon } from './DynamicIcon';

export type PostVisualTheme =
  | 'dark-neon'
  | 'editorial-clean'
  | 'gold-luxury'
  | 'neo-brutalist'
  | 'warm-pastel';

export type PostFormat = '1:1' | '9:16' | '16:9';

interface SocialPostStudioProps {
  profile: CompanyProfile;
}

export const SocialPostStudio: React.FC<SocialPostStudioProps> = ({ profile }) => {
  const companyName = profile.name || 'A Minha Empresa';
  const companySlogan = profile.brand.slogan || 'Da ideia ao negócio com resultados.';
  const businessArea = profile.businessArea || 'Serviços & Produtos';
  const targetAudience = profile.targetAudience || 'Clientes prioritários';
  const productService = profile.productService || 'Solução especializada';
  const location = profile.location || 'Portugal';

  // 1. As sugestões de posts que eu tenho (baseado na segunda imagem e no briefing de posts)
  const POST_SUGGESTIONS = [
    {
      id: 'post-1',
      category: 'Educativo / Carrossel',
      title: '3 Dicas Práticas para Simplificar o teu Negócio',
      formatLabel: 'Feed 1:1 & Carrossel',
      badge: 'DICA DE OURO',
      headline: `3 Formas de Resolver ${profile.problemSolved || 'o teu maior desafio'}`,
      subheadline: `Dicas essenciais preparadas pela equipa da ${companyName}`,
      bodyText: `1. Define prioridades claras sem perder tempo com processos manuais.\n2. Escolhe parceiros confiáveis com garantia comprovada em ${location}.\n3. Utiliza as ferramentas certas da ${companyName} para focar apenas no crescimento.`,
      ctaText: 'Guarda este post & Partilha',
      hashtags: [`#${companyName.replace(/\s+/g, '')}`, '#DicasDeNegocio', '#Empreendedorismo', '#Sucesso'],
      themeSuggestion: 'editorial-clean' as PostVisualTheme,
    },
    {
      id: 'post-2',
      category: 'Promoção & Urgência',
      title: 'Oferta Especial de Lançamento (Desconto Exclusivo)',
      formatLabel: 'Feed 1:1 & Stories 9:16',
      badge: 'OFERTA LIMITADA',
      headline: `Apenas para os Primeiros 30 Pedidos: 20% OFF em ${productService}`,
      subheadline: `Aproveita antes que o stock e vagas esgotem esta semana!`,
      bodyText: `Chegou a oportunidade que estavas à espera. Experimenta a qualidade superior da ${companyName} com condições imperdíveis e atendimento prioritário em ${location}.`,
      ctaText: 'Garante Já a Tua Vaga →',
      hashtags: ['#OfertaEspecial', `#${companyName.replace(/\s+/g, '')}`, '#DescontoExclusivo', '#Portugal'],
      themeSuggestion: 'neo-brutalist' as PostVisualTheme,
    },
    {
      id: 'post-3',
      category: 'Frase & Posicionamento',
      title: 'Citação de Autoridade & Missão da Marca',
      formatLabel: 'Feed 1:1',
      badge: 'VALORES DA MARCA',
      headline: `"O sucesso de uma empresa não se mede pelo ruído, mas pela consistência da entrega."`,
      subheadline: `O nosso compromisso diário na ${companyName}`,
      bodyText: `Trabalhamos todos os dias para que ${targetAudience} tenham acesso ao que de melhor se faz em ${businessArea}. Sem atalhos, com dedicação máxima e paixão em cada detalhe.`,
      ctaText: 'Concordas? Deixa a tua opinião',
      hashtags: ['#Inspiracao', '#Foco', `#${companyName.replace(/\s+/g, '')}`, '#Autoridade'],
      themeSuggestion: 'gold-luxury' as PostVisualTheme,
    },
    {
      id: 'post-4',
      category: 'Vitrine de Produto',
      title: 'Apresentação Oficial do Produto / Solução Estrela',
      formatLabel: 'Feed 1:1 & Banner 16:9',
      badge: 'PRODUTO EM DESTAQUE',
      headline: `Conhece o ${productService}: Concebido para Quem Exige o Melhor`,
      subheadline: `Disponível agora com garantia total de satisfação.`,
      bodyText: `Desenvolvido especificamente para resolver os problemas reais de ${targetAudience}. Acabamentos rigorosos, entrega pontual e suporte dedicado a qualquer momento.`,
      ctaText: 'Pedir Orçamento / Encomendar',
      hashtags: [`#${companyName.replace(/\s+/g, '')}`, '#NovoProduto', `#${businessArea.replace(/\s+/g, '')}`, '#Qualidade'],
      themeSuggestion: 'dark-neon' as PostVisualTheme,
    },
    {
      id: 'post-5',
      category: 'Prova Social & Depoimento',
      title: 'Avaliação 5 Estrelas de Cliente Satisfeito',
      formatLabel: 'Feed 1:1 & Stories 9:16',
      badge: 'AVALIAÇÃO ★★★★★',
      headline: `"A melhor decisão que tomei este ano foi confiar na ${companyName}!"`,
      subheadline: `Testemunho real de um cliente satisfeito em ${location}`,
      bodyText: `“Estava hesitante no início, mas a rapidez, atenção ao pormenor e simpatia da equipa conquistaram-me logo no primeiro contacto. Tornaram o processo incrivelmente simples!”`,
      ctaText: 'Vê mais casos de sucesso',
      hashtags: ['#ClientesFelizes', '#ProvaSocial', `#${companyName.replace(/\s+/g, '')}`, '#Confianca'],
      themeSuggestion: 'warm-pastel' as PostVisualTheme,
    },
    {
      id: 'post-6',
      category: 'Bastidores & Artesanal',
      title: 'Nos Bastidores: O Processo Passo a Passo',
      formatLabel: 'Stories 9:16 & Reels',
      badge: 'POR DETRÁS DAS CÂMARAS',
      headline: `Já viste como preparamos cada detalhe antes de chegar até ti?`,
      subheadline: `A dedicação e o rigor que fazem a diferença na ${companyName}`,
      bodyText: `Desde a seleção criteriosa dos materiais até à verificação final de qualidade, partilhamos a paixão pelo que fazemos todos os dias.`,
      ctaText: 'Arrasta para Cima para Ver Mais',
      hashtags: ['#Bastidores', '#ProcessoCriativo', `#${companyName.replace(/\s+/g, '')}`, '#FeitoComAmor'],
      themeSuggestion: 'editorial-clean' as PostVisualTheme,
    },
    {
      id: 'post-7',
      category: 'Interativo & Enquete',
      title: 'Pergunta Dinâmica para os Teus Seguidores',
      formatLabel: 'Stories 9:16',
      badge: 'A TUA OPINIÃO CONTA',
      headline: `Se tivesses de escolher apenas um, qual seria a tua prioridade hoje?`,
      subheadline: `Opção A: Mais Rapidez | Opção B: Mais Personalização`,
      bodyText: `Queremos ouvir-te para continuarmos a evoluir os nossos serviços da ${companyName}. Vota na caixa de perguntas ou comenta abaixo!`,
      ctaText: 'Responde no Story / Comenta',
      hashtags: ['#Enquete', '#Comunidade', `#${companyName.replace(/\s+/g, '')}`, '#Interacao'],
      themeSuggestion: 'dark-neon' as PostVisualTheme,
    },
  ];

  // 2. Os 5 Estilos Visuais Selecionáveis solicitados pelo utilizador:
  // "outras 5 que sao os estilos que eu posso escolher, que ai tu fazes"
  const VISUAL_THEMES: {
    id: PostVisualTheme;
    name: string;
    description: string;
    icon: React.FC<{ className?: string }>;
    accentColor: string;
    bgSample: string;
  }[] = [
    {
      id: 'dark-neon',
      name: '1. Dark Neon & Futurista',
      description: 'Fundo escuro profundo, bordas em degradê ciano/violeta e glow vibrante moderno.',
      icon: Zap,
      accentColor: '#06B6D4',
      bgSample: 'from-slate-950 via-indigo-950 to-purple-950',
    },
    {
      id: 'editorial-clean',
      name: '2. Editorial Clean & Suíço',
      description: 'Fundo branco puro, tipografia limpa e espaçada, grelha minimalista de revista.',
      icon: FileText,
      accentColor: '#0F172A',
      bgSample: 'from-slate-50 to-white',
    },
    {
      id: 'gold-luxury',
      name: '3. Ouro & Luxo Intemporal',
      description: 'Preto ônix acetinado com detalhes requintados em ouro e tipografia clássica.',
      icon: Gem,
      accentColor: '#F59E0B',
      bgSample: 'from-stone-950 via-zinc-900 to-black',
    },
    {
      id: 'neo-brutalist',
      name: '4. Neo-Brutalist & Pop Urbano',
      description: 'Cores elétricas, bordas pretas grossas de 3px e sombras duras sólidas de impacto.',
      icon: Flame,
      accentColor: '#FBBF24',
      bgSample: 'from-amber-300 to-yellow-400',
    },
    {
      id: 'warm-pastel',
      name: '5. Cálido Artesanal & Orgânico',
      description: 'Tons terra suaves, bege areia e verde salva, estética acolhedora e natural.',
      icon: Leaf,
      accentColor: '#059669',
      bgSample: 'from-emerald-50 via-amber-50 to-stone-100',
    },
  ];

  // Estado atual do post em edição
  const [selectedSuggestionId, setSelectedSuggestionId] = useState<string>('post-1');
  const [currentTheme, setCurrentTheme] = useState<PostVisualTheme>('dark-neon');
  const [format, setFormat] = useState<PostFormat>('1:1');

  const currentSuggestion = POST_SUGGESTIONS.find((s) => s.id === selectedSuggestionId) || POST_SUGGESTIONS[0];

  // Campos customizáveis em tempo real
  const [headline, setHeadline] = useState(currentSuggestion.headline);
  const [subheadline, setSubheadline] = useState(currentSuggestion.subheadline);
  const [bodyText, setBodyText] = useState(currentSuggestion.bodyText);
  const [badge, setBadge] = useState(currentSuggestion.badge);
  const [ctaText, setCtaText] = useState(currentSuggestion.ctaText);
  const [hashtags, setHashtags] = useState(currentSuggestion.hashtags.join(' '));

  // Estados auxiliares
  const [copiedCaption, setCopiedCaption] = useState(false);
  const [isExporting, setIsExporting] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  // Quando o utilizador escolhe uma nova sugestão de post
  const handleSelectSuggestion = (suggestion: (typeof POST_SUGGESTIONS)[0]) => {
    setSelectedSuggestionId(suggestion.id);
    setHeadline(suggestion.headline);
    setSubheadline(suggestion.subheadline);
    setBodyText(suggestion.bodyText);
    setBadge(suggestion.badge);
    setCtaText(suggestion.ctaText);
    setHashtags(suggestion.hashtags.join(' '));
    setCurrentTheme(suggestion.themeSuggestion);
  };

  // Copiar legenda pronta para colar no Instagram / redes
  const handleCopyCaption = () => {
    const fullCaption = `${headline}\n\n${subheadline}\n\n${bodyText}\n\n👉 ${ctaText}\n\n📍 ${location} | ${companyName} - ${companySlogan}\n\n${hashtags}`;
    navigator.clipboard.writeText(fullCaption);
    setCopiedCaption(true);
    setTimeout(() => setCopiedCaption(false), 2000);
  };

  // Gerar e descarregar imagem PNG nativa de alta resolução
  const handleDownloadPostPng = () => {
    setIsExporting(true);

    const canvas = document.createElement('canvas');
    let width = 1080;
    let height = 1080;

    if (format === '9:16') {
      width = 1080;
      height = 1920;
    } else if (format === '16:9') {
      width = 1200;
      height = 675;
    }

    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d');

    if (!ctx) {
      setIsExporting(false);
      return;
    }

    // Renderizar de acordo com o Estilo Visual escolhido
    switch (currentTheme) {
      case 'dark-neon': {
        // Fundo futurista escuro com gradiente
        const grad = ctx.createLinearGradient(0, 0, width, height);
        grad.addColorStop(0, '#0B0F19');
        grad.addColorStop(0.5, '#111827');
        grad.addColorStop(1, '#1E1B4B');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, width, height);

        // Borda de neon glow
        ctx.strokeStyle = '#06B6D4';
        ctx.lineWidth = 12;
        ctx.strokeRect(30, 30, width - 60, height - 60);

        // Badge
        ctx.fillStyle = '#4F46E5';
        ctx.roundRect(80, 80, 260, 48, 24);
        ctx.fill();
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 20px sans-serif';
        ctx.fillText(badge, 110, 112);

        // Headline
        ctx.fillStyle = '#FFFFFF';
        ctx.font = '900 48px sans-serif';
        wrapText(ctx, headline, 80, 200, width - 160, 58);

        // Body
        ctx.fillStyle = '#94A3B8';
        ctx.font = '28px sans-serif';
        wrapText(ctx, bodyText, 80, height * 0.45, width - 160, 40);

        // Rodapé com StartBiz Logo e Nome da Empresa
        ctx.fillStyle = '#06B6D4';
        ctx.font = 'bold 36px sans-serif';
        ctx.fillText(companyName, 80, height - 120);
        ctx.fillStyle = '#64748B';
        ctx.font = '22px sans-serif';
        ctx.fillText(companySlogan, 80, height - 80);
        break;
      }

      case 'editorial-clean': {
        // Fundo limpo minimalista
        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(0, 0, width, height);

        ctx.strokeStyle = '#E2E8F0';
        ctx.lineWidth = 2;
        ctx.strokeRect(50, 50, width - 100, height - 100);

        // Badge simples
        ctx.fillStyle = '#0F172A';
        ctx.font = 'bold 18px sans-serif';
        ctx.fillText(badge.toUpperCase(), 90, 110);

        // Linha divisória
        ctx.strokeStyle = '#0F172A';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(90, 130);
        ctx.lineTo(240, 130);
        ctx.stroke();

        // Headline
        ctx.fillStyle = '#0F172A';
        ctx.font = '800 46px sans-serif';
        wrapText(ctx, headline, 90, 210, width - 180, 56);

        // Body
        ctx.fillStyle = '#475569';
        ctx.font = '26px sans-serif';
        wrapText(ctx, bodyText, 90, height * 0.48, width - 180, 40);

        // Rodapé
        ctx.fillStyle = '#0F172A';
        ctx.font = 'bold 32px sans-serif';
        ctx.fillText(companyName, 90, height - 120);
        ctx.fillStyle = '#94A3B8';
        ctx.font = '22px sans-serif';
        ctx.fillText(location, 90, height - 80);
        break;
      }

      case 'gold-luxury': {
        // Fundo preto luxo
        ctx.fillStyle = '#0F0F11';
        ctx.fillRect(0, 0, width, height);

        // Borda dourada
        ctx.strokeStyle = '#D97706';
        ctx.lineWidth = 4;
        ctx.strokeRect(40, 40, width - 80, height - 80);
        ctx.strokeStyle = '#FBBF24';
        ctx.lineWidth = 1;
        ctx.strokeRect(48, 48, width - 96, height - 96);

        // Badge
        ctx.fillStyle = '#F59E0B';
        ctx.font = 'bold 20px Georgia, serif';
        ctx.fillText(`◆ ${badge} ◆`, 90, 110);

        // Headline
        ctx.fillStyle = '#FEF3C7';
        ctx.font = 'italic bold 44px Georgia, serif';
        wrapText(ctx, headline, 90, 200, width - 180, 56);

        // Body
        ctx.fillStyle = '#D1D5DB';
        ctx.font = '26px Georgia, serif';
        wrapText(ctx, bodyText, 90, height * 0.48, width - 180, 42);

        // Rodapé
        ctx.fillStyle = '#F59E0B';
        ctx.font = 'bold 32px Georgia, serif';
        ctx.fillText(companyName, 90, height - 120);
        ctx.fillStyle = '#9CA3AF';
        ctx.font = 'italic 22px Georgia, serif';
        ctx.fillText(companySlogan, 90, height - 80);
        break;
      }

      case 'neo-brutalist': {
        // Fundo amarelo elétrico
        ctx.fillStyle = '#FDE047';
        ctx.fillRect(0, 0, width, height);

        // Sombra dura preta
        ctx.fillStyle = '#000000';
        ctx.fillRect(58, 58, width - 100, height - 100);
        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(50, 50, width - 100, height - 100);
        ctx.strokeStyle = '#000000';
        ctx.lineWidth = 8;
        ctx.strokeRect(50, 50, width - 100, height - 100);

        // Badge
        ctx.fillStyle = '#000000';
        ctx.fillRect(90, 80, 240, 46);
        ctx.fillStyle = '#FDE047';
        ctx.font = '900 20px sans-serif';
        ctx.fillText(badge, 110, 112);

        // Headline
        ctx.fillStyle = '#000000';
        ctx.font = '900 48px sans-serif';
        wrapText(ctx, headline.toUpperCase(), 90, 200, width - 180, 56);

        // Body
        ctx.fillStyle = '#1E293B';
        ctx.font = 'bold 26px sans-serif';
        wrapText(ctx, bodyText, 90, height * 0.48, width - 180, 40);

        // Rodapé
        ctx.fillStyle = '#000000';
        ctx.font = '900 36px sans-serif';
        ctx.fillText(companyName, 90, height - 120);
        break;
      }

      case 'warm-pastel': {
        // Fundo pastel orgânico
        const grad = ctx.createLinearGradient(0, 0, width, height);
        grad.addColorStop(0, '#FEF3C7');
        grad.addColorStop(1, '#F0FDF4');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, width, height);

        // Badge
        ctx.fillStyle = '#065F46';
        ctx.font = 'bold 20px sans-serif';
        ctx.fillText(`🌿 ${badge}`, 90, 110);

        // Headline
        ctx.fillStyle = '#064E3B';
        ctx.font = 'bold 44px sans-serif';
        wrapText(ctx, headline, 90, 190, width - 180, 54);

        // Body
        ctx.fillStyle = '#1F2937';
        ctx.font = '26px sans-serif';
        wrapText(ctx, bodyText, 90, height * 0.46, width - 180, 40);

        // Rodapé
        ctx.fillStyle = '#065F46';
        ctx.font = 'bold 34px sans-serif';
        ctx.fillText(companyName, 90, height - 120);
        ctx.fillStyle = '#4B5563';
        ctx.font = '22px sans-serif';
        ctx.fillText(companySlogan, 90, height - 80);
        break;
      }
    }

    // Trigger download
    canvas.toBlob((blob) => {
      if (blob) {
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `post_${companyName.toLowerCase().replace(/\s+/g, '_')}_${currentTheme}.png`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
      }
      setIsExporting(false);
    }, 'image/png');
  };

  // Helper de quebra de linhas para o Canvas
  function wrapText(
    ctx: CanvasRenderingContext2D,
    text: string,
    x: number,
    y: number,
    maxWidth: number,
    lineHeight: number
  ) {
    const paragraphs = text.split('\n');
    let currentY = y;

    for (const paragraph of paragraphs) {
      const words = paragraph.split(' ');
      let line = '';

      for (let n = 0; n < words.length; n++) {
        const testLine = line + words[n] + ' ';
        const metrics = ctx.measureText(testLine);
        const testWidth = metrics.width;
        if (testWidth > maxWidth && n > 0) {
          ctx.fillText(line, x, currentY);
          line = words[n] + ' ';
          currentY += lineHeight;
        } else {
          line = testLine;
        }
      }
      ctx.fillText(line, x, currentY);
      currentY += lineHeight * 1.2;
    }
  }

  return (
    <div className="w-full bg-[#F8FAFC] min-h-screen space-y-6">
      {/* Top Header */}
      <div className="bg-white border-b border-slate-200 px-6 py-4 flex flex-col md:flex-row md:items-center justify-between gap-4 sticky top-0 z-20">
        <div>
          <div className="inline-flex items-center gap-2 px-2.5 py-0.5 rounded-full bg-pink-50 border border-pink-200 text-pink-700 text-[11px] font-bold mb-1">
            <Share2 className="w-3.5 h-3.5 text-pink-600" />
            <span>Estúdio de Posts &amp; Redes Sociais</span>
          </div>
          <h1 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
            Criador de Posts da {companyName}
          </h1>
          <p className="text-xs text-slate-500">
            Sugestões estruturadas de publicação com 5 novos estilos visuais para escolher e descarregar.
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          {/* Seletor de Formato */}
          <div className="flex items-center bg-slate-100 p-1 rounded-xl border border-slate-200">
            <button
              onClick={() => setFormat('1:1')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition flex items-center gap-1 cursor-pointer ${
                format === '1:1' ? 'bg-white text-indigo-700 shadow-2xs' : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              <Square className="w-3.5 h-3.5" />
              <span>1:1 Feed</span>
            </button>
            <button
              onClick={() => setFormat('9:16')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition flex items-center gap-1 cursor-pointer ${
                format === '9:16' ? 'bg-white text-indigo-700 shadow-2xs' : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              <Smartphone className="w-3.5 h-3.5" />
              <span>9:16 Story</span>
            </button>
            <button
              onClick={() => setFormat('16:9')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition flex items-center gap-1 cursor-pointer ${
                format === '16:9' ? 'bg-white text-indigo-700 shadow-2xs' : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              <RectangleHorizontal className="w-3.5 h-3.5" />
              <span>16:9 Banner</span>
            </button>
          </div>

          <button
            onClick={handleCopyCaption}
            className="px-3.5 py-2 bg-white hover:bg-slate-50 border border-slate-200 text-slate-700 font-bold text-xs rounded-xl flex items-center gap-1.5 cursor-pointer transition"
          >
            {copiedCaption ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copiedCaption ? 'Legenda Copiada!' : 'Copiar Legenda'}</span>
          </button>

          <button
            onClick={handleDownloadPostPng}
            disabled={isExporting}
            className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs rounded-xl shadow-xs flex items-center gap-1.5 cursor-pointer transition active:scale-95 disabled:opacity-50"
          >
            <Download className="w-3.5 h-3.5" />
            <span>{isExporting ? 'A Gerar...' : 'Descarregar Imagem (.png)'}</span>
          </button>
        </div>
      </div>

      {/* ÁREA PRINCIPAL: SUGESTÕES À ESQUERDA + PRÉ-VISUALIZAÇÃO AO CENTRO + PERSONALIZADOR À DIREITA */}
      <div className="max-w-[1600px] mx-auto px-4 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* ========================================================================= */}
        {/* COLUNA ESQUERDA: AS SUGESTÕES DE POSTS (Segunda Imagem)                  */}
        {/* ========================================================================= */}
        <div className="lg:col-span-4 bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-4 sticky top-24 max-h-[85vh] overflow-y-auto">
          <div className="flex items-center justify-between pb-2 border-b border-slate-100">
            <div>
              <h2 className="text-sm font-extrabold text-slate-900 flex items-center gap-2">
                <FileText className="w-4 h-4 text-indigo-600" />
                <span>Sugestões de Posts Prontos</span>
              </h2>
              <span className="text-[11px] text-slate-400">Escolhe o modelo que queres publicar</span>
            </div>
            <span className="text-[10px] font-bold uppercase bg-slate-100 text-slate-600 px-2 py-0.5 rounded-full">
              {POST_SUGGESTIONS.length} Ideias
            </span>
          </div>

          <div className="space-y-3">
            {POST_SUGGESTIONS.map((sug) => {
              const isSelected = selectedSuggestionId === sug.id;
              return (
                <div
                  key={sug.id}
                  onClick={() => handleSelectSuggestion(sug)}
                  className={`p-3.5 rounded-xl border transition-all cursor-pointer space-y-2 ${
                    isSelected
                      ? 'border-indigo-600 bg-indigo-50/40 shadow-xs ring-1 ring-indigo-600'
                      : 'border-slate-200 hover:border-slate-300 hover:bg-slate-50'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded bg-white text-indigo-700 border border-indigo-100 shadow-2xs">
                      {sug.category}
                    </span>
                    <span className="text-[10px] text-slate-400 font-medium">{sug.formatLabel}</span>
                  </div>
                  <h3 className="text-xs font-bold text-slate-900 leading-snug">{sug.title}</h3>
                  <p className="text-[11px] text-slate-500 line-clamp-2 italic">"{sug.headline}"</p>
                </div>
              );
            })}
          </div>
        </div>

        {/* ========================================================================= */}
        {/* COLUNA CENTRAL: PRÉ-VISUALIZAÇÃO VISUAL REAL DO POST                     */}
        {/* ========================================================================= */}
        <div className="lg:col-span-5 flex flex-col items-center justify-center space-y-4">
          {/* OS 5 ESTILOS VISUAIS SELECIONÁVEIS SOLICITADOS */}
          <div className="w-full bg-white p-4 rounded-2xl border border-slate-200 shadow-xs space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-extrabold text-slate-800 flex items-center gap-1.5">
                <Palette className="w-3.5 h-3.5 text-indigo-600" />
                <span>Escolhe 1 dos 5 Estilos Visuais:</span>
              </span>
              <span className="text-[10px] font-bold text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded-full">
                5 Estilos
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
              {VISUAL_THEMES.map((th) => {
                const Icon = th.icon;
                const isSelected = currentTheme === th.id;
                return (
                  <button
                    key={th.id}
                    onClick={() => setCurrentTheme(th.id)}
                    className={`p-2.5 rounded-xl border flex flex-col items-center text-center transition-all cursor-pointer ${
                      isSelected
                        ? 'border-indigo-600 bg-indigo-50/60 shadow-xs ring-2 ring-indigo-600'
                        : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50'
                    }`}
                  >
                    <div
                      className="w-7 h-7 rounded-lg flex items-center justify-center mb-1.5 shadow-2xs"
                      style={{ backgroundColor: th.accentColor, color: '#FFFFFF' }}
                    >
                      <Icon className="w-3.5 h-3.5" />
                    </div>
                    <span className="text-[10px] font-bold text-slate-800 leading-tight">
                      {th.name.replace(/^\d+\.\s*/, '')}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* O CARTÃO DE POST VISUAL COM O ESTILO APLICADO */}
          <div
            className={`w-full transition-all duration-300 overflow-hidden shadow-2xl relative select-none ${
              format === '1:1'
                ? 'aspect-square max-w-[500px]'
                : format === '9:16'
                ? 'aspect-[9/16] max-w-[360px]'
                : 'aspect-[16/9] max-w-[540px]'
            }`}
          >
            {/* 1. DARK NEON & FUTURISTA */}
            {currentTheme === 'dark-neon' && (
              <div className="w-full h-full bg-gradient-to-br from-slate-950 via-[#0B0F19] to-indigo-950 text-white p-6 sm:p-8 flex flex-col justify-between border-4 border-cyan-400/80 shadow-[0_0_30px_rgba(6,182,212,0.3)] relative">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="px-3 py-1 rounded-full bg-indigo-600 text-cyan-200 font-black text-[10px] uppercase tracking-wider border border-cyan-400/40 shadow-[0_0_12px_rgba(6,182,212,0.4)]">
                      {badge}
                    </span>
                    {profile.brand?.uploadedLogoUrl ? (
                      <div className="flex items-center gap-1.5">
                        <img src={profile.brand.uploadedLogoUrl} alt={companyName} className="h-5 w-auto max-w-[60px] object-contain rounded-xs" />
                        <span className="text-xs font-black text-white">{companyName}</span>
                      </div>
                    ) : (
                      <StartBizLogo size="sm" theme="dark" showTagline={false} />
                    )}
                  </div>

                  <h2 className="text-xl sm:text-2xl font-black tracking-tight text-white leading-tight drop-shadow-md">
                    {headline}
                  </h2>

                  <p className="text-xs sm:text-sm text-cyan-200/90 font-medium">
                    {subheadline}
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-white/5 backdrop-blur-md border border-white/10 text-xs sm:text-sm text-slate-300 whitespace-pre-line leading-relaxed my-auto">
                  {bodyText}
                </div>

                <div className="pt-2 border-t border-cyan-500/30 flex items-center justify-between">
                  <div>
                    <span className="text-xs font-black text-cyan-300 block">{companyName}</span>
                    <span className="text-[10px] text-slate-400">{location}</span>
                  </div>
                  <span className="px-3 py-1.5 rounded-lg bg-gradient-to-r from-cyan-400 to-indigo-500 text-slate-950 font-black text-xs shadow-md">
                    {ctaText}
                  </span>
                </div>
              </div>
            )}

            {/* 2. EDITORIAL CLEAN & SUÍÇO */}
            {currentTheme === 'editorial-clean' && (
              <div className="w-full h-full bg-white text-slate-900 p-6 sm:p-8 flex flex-col justify-between border border-slate-200 relative">
                <div className="space-y-4">
                  <div className="flex items-center justify-between border-b border-slate-200 pb-3">
                    <span className="font-mono text-[10px] font-bold tracking-widest uppercase text-slate-500">
                      {badge}
                    </span>
                    <span className="text-xs font-bold text-slate-800">{companyName}</span>
                  </div>

                  <h2 className="text-xl sm:text-2xl font-black tracking-tight text-slate-950 leading-tight">
                    {headline}
                  </h2>

                  <p className="text-xs sm:text-sm text-slate-600 font-normal">
                    {subheadline}
                  </p>
                </div>

                <div className="p-4 bg-slate-50 border-l-2 border-slate-900 text-xs sm:text-sm text-slate-700 whitespace-pre-line leading-relaxed my-auto">
                  {bodyText}
                </div>

                <div className="pt-3 border-t border-slate-200 flex items-center justify-between">
                  <span className="text-[10px] font-mono text-slate-400 uppercase tracking-widest">{location}</span>
                  <span className="text-xs font-bold text-slate-900 flex items-center gap-1">
                    <span>{ctaText}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>
            )}

            {/* 3. OURO & LUXO INTEMPORAL */}
            {currentTheme === 'gold-luxury' && (
              <div className="w-full h-full bg-gradient-to-b from-[#111113] via-[#18181B] to-[#0A0A0C] text-amber-100 p-6 sm:p-8 flex flex-col justify-between border-2 border-amber-500/70 shadow-2xl relative font-serif">
                <div className="space-y-4">
                  <div className="flex items-center justify-between border-b border-amber-500/30 pb-3">
                    <span className="text-[10px] font-bold tracking-widest uppercase text-amber-400">
                      ◆ {badge} ◆
                    </span>
                    <span className="text-xs font-bold text-amber-300 font-sans tracking-wide">{companyName}</span>
                  </div>

                  <h2 className="text-xl sm:text-2xl italic font-normal text-amber-100 leading-tight">
                    {headline}
                  </h2>

                  <p className="text-xs sm:text-sm text-amber-200/70 italic">
                    {subheadline}
                  </p>
                </div>

                <div className="p-4 bg-amber-950/20 border border-amber-500/20 rounded-xl text-xs sm:text-sm text-stone-300 whitespace-pre-line leading-relaxed my-auto font-sans">
                  {bodyText}
                </div>

                <div className="pt-3 border-t border-amber-500/30 flex items-center justify-between font-sans">
                  <span className="text-[10px] text-amber-400/80 uppercase">{companySlogan}</span>
                  <span className="px-3 py-1.5 rounded-lg border border-amber-400 bg-amber-400/10 text-amber-300 font-bold text-xs">
                    {ctaText}
                  </span>
                </div>
              </div>
            )}

            {/* 4. NEO-BRUTALIST & POP URBANO */}
            {currentTheme === 'neo-brutalist' && (
              <div className="w-full h-full bg-amber-300 text-slate-950 p-6 sm:p-8 flex flex-col justify-between border-4 border-black shadow-[8px_8px_0px_0px_#000000] relative font-sans">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="px-3 py-1 bg-black text-amber-300 font-black text-[10px] uppercase shadow-[2px_2px_0px_0px_#FFFFFF]">
                      {badge}
                    </span>
                    <span className="font-black text-xs uppercase bg-white px-2 py-0.5 border-2 border-black">
                      {companyName}
                    </span>
                  </div>

                  <h2 className="text-xl sm:text-2xl font-black uppercase text-black leading-none tracking-tight">
                    {headline}
                  </h2>

                  <p className="text-xs sm:text-sm font-bold text-slate-800">
                    {subheadline}
                  </p>
                </div>

                <div className="p-4 bg-white border-3 border-black shadow-[4px_4px_0px_0px_#000] text-xs sm:text-sm font-bold text-black whitespace-pre-line leading-snug my-auto">
                  {bodyText}
                </div>

                <div className="pt-2 flex items-center justify-between">
                  <span className="text-[10px] font-black uppercase bg-black text-white px-2 py-1">{location}</span>
                  <span className="px-4 py-2 bg-black text-amber-300 font-black text-xs uppercase shadow-[3px_3px_0px_0px_#FFF]">
                    {ctaText}
                  </span>
                </div>
              </div>
            )}

            {/* 5. CÁLIDO ARTESANAL & ORGÂNICO */}
            {currentTheme === 'warm-pastel' && (
              <div className="w-full h-full bg-gradient-to-br from-amber-50 via-emerald-50/40 to-stone-100 text-stone-900 p-6 sm:p-8 flex flex-col justify-between border-2 border-emerald-200 rounded-3xl relative">
                <div className="space-y-4">
                  <div className="flex items-center justify-between border-b border-emerald-200/60 pb-3">
                    <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 font-bold text-[10px] uppercase tracking-wider">
                      🌿 {badge}
                    </span>
                    <span className="text-xs font-bold text-emerald-900">{companyName}</span>
                  </div>

                  <h2 className="text-xl sm:text-2xl font-black tracking-tight text-emerald-950 leading-tight">
                    {headline}
                  </h2>

                  <p className="text-xs sm:text-sm text-stone-600 font-medium">
                    {subheadline}
                  </p>
                </div>

                <div className="p-4 bg-white/70 backdrop-blur-xs rounded-2xl border border-emerald-100 text-xs sm:text-sm text-stone-700 whitespace-pre-line leading-relaxed my-auto">
                  {bodyText}
                </div>

                <div className="pt-3 border-t border-emerald-200/60 flex items-center justify-between">
                  <span className="text-[11px] text-stone-500 font-medium">{companySlogan}</span>
                  <span className="px-3.5 py-1.5 rounded-full bg-emerald-600 text-white font-bold text-xs shadow-xs">
                    {ctaText}
                  </span>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* ========================================================================= */}
        {/* COLUNA DIREITA: PERSONALIZADOR TOTAL DE TEXTOS E ELEMENTOS               */}
        {/* ========================================================================= */}
        <div className="lg:col-span-3 bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-4 sticky top-24 max-h-[85vh] overflow-y-auto">
          <div className="flex items-center justify-between pb-2 border-b border-slate-100">
            <h2 className="text-sm font-extrabold text-slate-900 flex items-center gap-2">
              <Sliders className="w-4 h-4 text-indigo-600" />
              <span>Personalizar Post</span>
            </h2>
            <span className="text-[10px] font-bold text-slate-500">Edição Ao Vivo</span>
          </div>

          <div className="space-y-3 text-xs">
            <div>
              <label className="text-[11px] font-bold text-slate-700 block mb-1">Badge Superior</label>
              <input
                type="text"
                value={badge}
                onChange={(e) => setBadge(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-slate-300 font-bold"
              />
            </div>

            <div>
              <label className="text-[11px] font-bold text-slate-700 block mb-1">Título / Headline</label>
              <textarea
                rows={3}
                value={headline}
                onChange={(e) => setHeadline(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-slate-300 font-bold text-slate-900"
              />
            </div>

            <div>
              <label className="text-[11px] font-bold text-slate-700 block mb-1">Subtítulo</label>
              <input
                type="text"
                value={subheadline}
                onChange={(e) => setSubheadline(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-slate-300"
              />
            </div>

            <div>
              <label className="text-[11px] font-bold text-slate-700 block mb-1">Texto Principal do Post</label>
              <textarea
                rows={5}
                value={bodyText}
                onChange={(e) => setBodyText(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-slate-300 font-medium"
              />
            </div>

            <div>
              <label className="text-[11px] font-bold text-slate-700 block mb-1">Botão CTA / Chamada</label>
              <input
                type="text"
                value={ctaText}
                onChange={(e) => setCtaText(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-slate-300 font-bold"
              />
            </div>

            <div>
              <label className="text-[11px] font-bold text-slate-700 block mb-1">Hashtags</label>
              <input
                type="text"
                value={hashtags}
                onChange={(e) => setHashtags(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-slate-300 font-mono text-[10px]"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
