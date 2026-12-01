import React, { useState, useEffect } from 'react';
import {
  Layout,
  Type,
  Heading,
  AlignLeft,
  Sliders,
  ChevronLeft,
  ChevronRight,
  Plus,
  Trash2,
  MoveUp,
  MoveDown,
  Copy,
  Eye,
  Download,
  Smartphone,
  Tablet,
  Monitor,
  Sparkles,
  ShoppingBag,
  Layers,
  Palette,
  ExternalLink,
  Check,
  RotateCcw,
  Star,
  Mail,
  Phone,
  ArrowRight,
  HelpCircle,
  Menu,
} from 'lucide-react';
import {
  CompanyProfile,
  WebsiteBlock,
  WebsiteFeatureItem,
  WebsiteProductItem,
  WebsiteTestimonialItem,
} from '../types';
import {
  generateWebsiteHtml,
  renderWebsiteBlocksBodyHtml,
} from '../utils/websiteHtmlGenerator';
import { DynamicIcon } from './DynamicIcon';
import { ConfirmDialog } from './ConfirmDialog';

export type { WebsiteBlock };

interface WebsiteBuilderProps {
  profile: CompanyProfile;
}

export const WebsiteBuilder: React.FC<WebsiteBuilderProps> = ({ profile }) => {
  const companyName = profile.name || 'A Minha Empresa';
  const companySlogan = profile.brand.slogan || 'Qualidade, inovação e confiança.';
  const businessArea = profile.businessArea || 'Serviços & Produtos';
  const primaryColor = profile.brand.customPalette?.[0] || '#4F46E5';

  const storageKey = `startbiz_website_${companyName.replace(/\s+/g, '_').toLowerCase()}`;

  // Start with an empty canvas by default as requested: "meu site que comeca em branco"
  const [blocks, setBlocks] = useState<WebsiteBlock[]>(() => {
    try {
      const saved = localStorage.getItem(storageKey);
      if (saved) return JSON.parse(saved);
    } catch (e) {
      console.error(e);
    }
    return [];
  });

  const [selectedBlockId, setSelectedBlockId] = useState<string | null>(null);
  const [viewMode, setViewMode] = useState<'desktop' | 'tablet' | 'mobile'>('desktop');
  const [showLivePreview, setShowLivePreview] = useState(false);
  const [activeCarouselIndex, setActiveCarouselIndex] = useState<Record<string, number>>({});
  const [copySuccess, setCopySuccess] = useState(false);
  const [dragOverIndex, setDragOverIndex] = useState<number | null>(null);
  const [showClearConfirm, setShowClearConfirm] = useState(false);

  // Auto-save to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(storageKey, JSON.stringify(blocks));
    } catch (e) {
      console.error(e);
    }
  }, [blocks, storageKey]);

  // Available components in the sidebar palette
  const AVAILABLE_PALETTE_ITEMS = [
    {
      type: 'title' as const,
      label: 'Título Principal (H1)',
      desc: 'Cabeçalho de grande impacto',
      icon: Heading,
      badge: 'Básico',
      defaultContent: {
        text: `Bem-vindo à ${companyName}`,
        tag: 'h1',
        size: 'text-3xl sm:text-5xl font-black tracking-tight',
      },
      defaultStyles: { bg: 'bg-white', textColor: 'text-slate-900', align: 'center' as const, paddingY: 'md' as const },
    },
    {
      type: 'subtitle' as const,
      label: 'Subtítulo (H2 / H3)',
      desc: 'Linha de apoio ou slogan',
      icon: Type,
      badge: 'Básico',
      defaultContent: {
        text: companySlogan,
        size: 'text-lg sm:text-xl font-medium',
      },
      defaultStyles: { bg: 'bg-white', textColor: 'text-slate-600', align: 'center' as const, paddingY: 'sm' as const },
    },
    {
      type: 'text' as const,
      label: 'Texto / Parágrafo',
      desc: 'Bloco de texto descritivo',
      icon: AlignLeft,
      badge: 'Texto',
      defaultContent: {
        text: `Na ${companyName}, dedicamo-nos a entregar soluções de referência em ${businessArea}. O nosso compromisso é oferecer excelência, rapidez e atendimento personalizado a cada cliente. Descubra como podemos transformar a sua experiência hoje mesmo.`,
      },
      defaultStyles: { bg: 'bg-white', textColor: 'text-slate-700', align: 'left' as const, paddingY: 'md' as const },
    },
    {
      type: 'carousel' as const,
      label: 'Carrossel de Produtos',
      desc: 'Mostruário interativo deslizante',
      icon: Sliders,
      badge: 'Destaque',
      defaultContent: {
        heading: 'Os Nossos Produtos & Serviços',
        subheading: 'Arraste ou navegue pelas nossas melhores ofertas',
        items: [
          {
            id: 'prod-1',
            title: `${profile.productService || 'Solução Premium'}`,
            price: '€ 49,90',
            badge: 'MAIS VENDIDO',
            desc: 'A nossa opção mais recomendada para clientes que procuram qualidade máxima.',
            image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&auto=format&fit=crop&q=80',
          },
          {
            id: 'prod-2',
            title: 'Pacote Essencial Start',
            price: '€ 29,90',
            badge: 'POPULAR',
            desc: 'Ideal para quem está a começar e quer simplicidade e eficácia imediata.',
            image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&auto=format&fit=crop&q=80',
          },
          {
            id: 'prod-3',
            title: 'Plano Pro Custom',
            price: '€ 89,90',
            badge: 'EXCLUSIVO',
            desc: 'Acompanhamento total e acabamentos personalizados sob medida.',
            image: 'https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=600&auto=format&fit=crop&q=80',
          },
        ] as WebsiteProductItem[],
      },
      defaultStyles: { bg: 'bg-slate-50', textColor: 'text-slate-900', align: 'center' as const, paddingY: 'lg' as const },
    },
    {
      type: 'navbar' as const,
      label: 'Barra de Navegação',
      desc: 'Menu superior com logotipo e links',
      icon: Layout,
      badge: 'Topo',
      defaultContent: {
        brandText: companyName,
        links: ['Início', 'Produtos', 'Sobre Nós', 'Contacto'],
        ctaText: 'Pedir Orçamento',
      },
      defaultStyles: { bg: 'bg-white', textColor: 'text-slate-900', align: 'left' as const, paddingY: 'sm' as const },
    },
    {
      type: 'hero' as const,
      label: 'Hero Banner de Entrada',
      desc: 'Secção de apresentação com botão CTA',
      icon: Sparkles,
      badge: 'Abertura',
      defaultContent: {
        badgeText: `LÍDER EM ${businessArea.toUpperCase()}`,
        headline: `A Escolha Confiável para ${companyName}`,
        description: `Transformamos a sua rotina com qualidade superior, preços transparentes e atendimento dedicado em ${profile.location || 'Portugal'}.`,
        ctaPrimary: 'Explorar Catálogo',
        ctaSecondary: 'Contactar Equipa',
      },
      defaultStyles: { bg: 'bg-indigo-900', textColor: 'text-white', align: 'center' as const, paddingY: 'lg' as const },
    },
    {
      type: 'features' as const,
      label: 'Grelha de 3 Vantagens',
      desc: 'Destaques com ícones e benefícios',
      icon: ShoppingBag,
      badge: 'Secção',
      defaultContent: {
        sectionTitle: 'Porquê Escolher a Nossa Empresa?',
        items: [
          { title: 'Qualidade Garantida', desc: 'Processos rigorosos e atenção meticulosa a cada detalhe.', icon: 'ShieldCheck' },
          { title: 'Rapidez na Entrega', desc: 'Cumprimento estrito de prazos sem comprometer o resultado.', icon: 'Zap' },
          { title: 'Suporte Personalizado', desc: 'Estamos sempre disponíveis para esclarecer dúvidas e apoiar.', icon: 'Users' },
        ],
      },
      defaultStyles: { bg: 'bg-white', textColor: 'text-slate-900', align: 'center' as const, paddingY: 'lg' as const },
    },
    {
      type: 'testimonials' as const,
      label: 'Depoimentos (Prova Social)',
      desc: 'Avaliações de clientes satisfeitos',
      icon: Star,
      badge: 'Confiança',
      defaultContent: {
        sectionTitle: 'O que dizem os nossos clientes',
        items: [
          { name: 'Ana Silva', role: 'Cliente Verificada', text: `Excelente serviço! A equipa da ${companyName} superou todas as minhas expectativas. Recomendo a 100%!`, stars: 5 },
          { name: 'Miguel Costa', role: 'Empresário', text: 'Profissionalismo exemplar e entrega muito rápida. O resultado final ficou perfeito.', stars: 5 },
        ],
      },
      defaultStyles: { bg: 'bg-slate-50', textColor: 'text-slate-900', align: 'center' as const, paddingY: 'md' as const },
    },
    {
      type: 'contact' as const,
      label: 'Formulário de Contacto',
      desc: 'Campos para captar novos clientes',
      icon: Mail,
      badge: 'Conversão',
      defaultContent: {
        title: 'Fale Connosco',
        subtitle: 'Envie-nos uma mensagem e responderemos em menos de 24 horas.',
        phone: profile.contactPhone || '+351 912 345 678',
        email: profile.contactEmail || `contacto@${companyName.toLowerCase().replace(/\s+/g, '')}.pt`,
        btnText: 'Enviar Pedido',
      },
      defaultStyles: { bg: 'bg-white', textColor: 'text-slate-900', align: 'left' as const, paddingY: 'lg' as const },
    },
    {
      type: 'footer' as const,
      label: 'Rodapé Completo (Footer)',
      desc: 'Direitos, contactos e redes sociais',
      icon: Layers,
      badge: 'Fundo',
      defaultContent: {
        brandText: companyName,
        tagline: companySlogan,
        year: new Date().getFullYear().toString(),
        location: profile.location || 'Portugal',
      },
      defaultStyles: { bg: 'bg-slate-950', textColor: 'text-slate-300', align: 'center' as const, paddingY: 'md' as const },
    },
  ];

  // Helper to add a block to the canvas
  const handleAddBlock = (paletteItem: (typeof AVAILABLE_PALETTE_ITEMS)[0], targetIndex?: number) => {
    const newBlock: WebsiteBlock = {
      id: `block-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`,
      type: paletteItem.type,
      content: JSON.parse(JSON.stringify(paletteItem.defaultContent)),
      styles: JSON.parse(JSON.stringify(paletteItem.defaultStyles)),
    };

    if (typeof targetIndex === 'number' && targetIndex >= 0) {
      const updated = [...blocks];
      updated.splice(targetIndex, 0, newBlock);
      setBlocks(updated);
    } else {
      setBlocks((prev) => [...prev, newBlock]);
    }
    setSelectedBlockId(newBlock.id);
  };

  // Drag and Drop from palette
  const handleDragStartFromPalette = (e: React.DragEvent, item: (typeof AVAILABLE_PALETTE_ITEMS)[0]) => {
    e.dataTransfer.setData('text/plain', JSON.stringify({ source: 'palette', itemType: item.type }));
  };

  const handleDropOnCanvas = (e: React.DragEvent, dropIndex?: number) => {
    e.preventDefault();
    setDragOverIndex(null);
    try {
      const rawData = e.dataTransfer.getData('text/plain');
      if (!rawData) return;
      const data = JSON.parse(rawData);

      if (data.source === 'palette') {
        const found = AVAILABLE_PALETTE_ITEMS.find((it) => it.type === data.itemType);
        if (found) {
          handleAddBlock(found, dropIndex);
        }
      } else if (data.source === 'reorder') {
        // Reordering existing blocks
        const fromIndex = data.fromIndex;
        if (typeof fromIndex === 'number' && typeof dropIndex === 'number' && fromIndex !== dropIndex) {
          const updated = [...blocks];
          const [moved] = updated.splice(fromIndex, 1);
          const destination = dropIndex > fromIndex ? dropIndex - 1 : dropIndex;
          updated.splice(destination, 0, moved);
          setBlocks(updated);
        }
      }
    } catch (err) {
      console.error(err);
    }
  };

  // Reorder actions
  const moveBlock = (index: number, direction: 'up' | 'down') => {
    if (direction === 'up' && index === 0) return;
    if (direction === 'down' && index === blocks.length - 1) return;
    const target = direction === 'up' ? index - 1 : index + 1;
    const updated = [...blocks];
    const temp = updated[index];
    updated[index] = updated[target];
    updated[target] = temp;
    setBlocks(updated);
  };

  const duplicateBlock = (index: number) => {
    const original = blocks[index];
    const copy: WebsiteBlock = {
      ...JSON.parse(JSON.stringify(original)),
      id: `block-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`,
    };
    const updated = [...blocks];
    updated.splice(index + 1, 0, copy);
    setBlocks(updated);
    setSelectedBlockId(copy.id);
  };

  const deleteBlock = (id: string) => {
    setBlocks((prev) => prev.filter((b) => b.id !== id));
    if (selectedBlockId === id) setSelectedBlockId(null);
  };

  const clearCanvas = () => {
    setShowClearConfirm(true);
  };

  // Quick preset template
  const loadPresetTemplate = () => {
    const navbarItem = AVAILABLE_PALETTE_ITEMS.find((it) => it.type === 'navbar')!;
    const heroItem = AVAILABLE_PALETTE_ITEMS.find((it) => it.type === 'hero')!;
    const titleItem = AVAILABLE_PALETTE_ITEMS.find((it) => it.type === 'title')!;
    const carouselItem = AVAILABLE_PALETTE_ITEMS.find((it) => it.type === 'carousel')!;
    const featuresItem = AVAILABLE_PALETTE_ITEMS.find((it) => it.type === 'features')!;
    const contactItem = AVAILABLE_PALETTE_ITEMS.find((it) => it.type === 'contact')!;
    const footerItem = AVAILABLE_PALETTE_ITEMS.find((it) => it.type === 'footer')!;

    setBlocks([
      { id: 'b-nav', type: 'navbar', content: navbarItem.defaultContent, styles: navbarItem.defaultStyles },
      { id: 'b-hero', type: 'hero', content: heroItem.defaultContent, styles: heroItem.defaultStyles },
      { id: 'b-carousel', type: 'carousel', content: carouselItem.defaultContent, styles: carouselItem.defaultStyles },
      { id: 'b-features', type: 'features', content: featuresItem.defaultContent, styles: featuresItem.defaultStyles },
      { id: 'b-contact', type: 'contact', content: contactItem.defaultContent, styles: contactItem.defaultStyles },
      { id: 'b-footer', type: 'footer', content: footerItem.defaultContent, styles: footerItem.defaultStyles },
    ]);
  };

  // Selected block reference
  const selectedBlock = blocks.find((b) => b.id === selectedBlockId);

  // Update selected block content or styles
  const updateSelectedBlock = (changes: Partial<WebsiteBlock>) => {
    if (!selectedBlockId) return;
    setBlocks((prev) =>
      prev.map((b) => {
        if (b.id !== selectedBlockId) return b;
        return {
          ...b,
          ...changes,
          content: { ...b.content, ...(changes.content || {}) },
          styles: { ...b.styles, ...(changes.styles || {}) },
        };
      })
    );
  };

  // Carousel slider navigation
  const nextSlide = (blockId: string, total: number) => {
    setActiveCarouselIndex((prev) => ({
      ...prev,
      [blockId]: ((prev[blockId] || 0) + 1) % total,
    }));
  };

  const prevSlide = (blockId: string, total: number) => {
    setActiveCarouselIndex((prev) => ({
      ...prev,
      [blockId]: ((prev[blockId] || 0) - 1 + total) % total,
    }));
  };

  // Export standalone HTML safely via escaped generator
  const generateStandaloneHtml = () => {
    return generateWebsiteHtml(blocks, companyName, companySlogan);
  };

  const handleDownloadHtml = () => {
    const html = generateStandaloneHtml();
    const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    const safeSlug = companyName
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '_')
      .replace(/^_+|_+$/g, '');
    a.download = `site_${safeSlug || 'empresa'}.html`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleCopyCode = () => {
    const html = generateStandaloneHtml();
    navigator.clipboard.writeText(html);
    setCopySuccess(true);
    setTimeout(() => setCopySuccess(false), 2000);
  };

  return (
    <div className="w-full bg-[#F8FAFC] min-h-screen space-y-6 overflow-x-hidden">
      {/* Top Banner do Criador de Sites */}
      <div className="bg-white border-b border-slate-200 px-4 sm:px-6 py-4 flex flex-col md:flex-row md:items-center justify-between gap-4 md:sticky md:top-0 z-20">
        <div>
          <div className="inline-flex items-center gap-2 px-2.5 py-0.5 rounded-full bg-indigo-50 border border-indigo-200 text-indigo-800 text-[11px] font-bold mb-1">
            <Layout className="w-3.5 h-3.5 text-indigo-600" />
            <span>Construtor Drag &amp; Drop de Website</span>
          </div>
          <h1 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
            Criador de Website da {companyName}
          </h1>
          <p className="text-xs text-slate-500">
            Começa em branco. Arrasta da lista ao lado para a tua página e personaliza tudo em tempo real.
          </p>
        </div>

        {/* Controlos de Visualização e Ações */}
        <div className="flex flex-wrap items-center gap-2.5">
          {/* Seletor de Resolução / Viewport */}
          <div className="flex items-center bg-slate-100 p-1 rounded-xl border border-slate-200">
            <button
              onClick={() => setViewMode('desktop')}
              className={`p-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                viewMode === 'desktop' ? 'bg-white text-indigo-700 shadow-2xs' : 'text-slate-500 hover:text-slate-800'
              }`}
              title="Vista de Computador (100%)"
            >
              <Monitor className="w-4 h-4" />
            </button>
            <button
              onClick={() => setViewMode('tablet')}
              className={`p-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                viewMode === 'tablet' ? 'bg-white text-indigo-700 shadow-2xs' : 'text-slate-500 hover:text-slate-800'
              }`}
              title="Vista de Tablet (768px)"
            >
              <Tablet className="w-4 h-4" />
            </button>
            <button
              onClick={() => setViewMode('mobile')}
              className={`p-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                viewMode === 'mobile' ? 'bg-white text-indigo-700 shadow-2xs' : 'text-slate-500 hover:text-slate-800'
              }`}
              title="Vista de Telemóvel (375px)"
            >
              <Smartphone className="w-4 h-4" />
            </button>
          </div>

          {/* Botão de Ver ao Vivo */}
          <button
            onClick={() => setShowLivePreview(true)}
            className="px-3.5 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs rounded-xl flex items-center gap-1.5 cursor-pointer transition-colors"
          >
            <Eye className="w-3.5 h-3.5" />
            <span>Ver Ao Vivo</span>
          </button>

          {/* Botão de Descarregar HTML */}
          <button
            onClick={handleDownloadHtml}
            className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs rounded-xl shadow-xs flex items-center gap-1.5 cursor-pointer transition-all active:scale-95"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Descarregar Site (.html)</span>
          </button>

          {/* Copiar Código */}
          <button
            onClick={handleCopyCode}
            className="px-3 py-2 bg-white hover:bg-slate-50 border border-slate-200 text-slate-700 font-bold text-xs rounded-xl flex items-center gap-1 cursor-pointer transition-colors"
          >
            {copySuccess ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copySuccess ? 'Copiado!' : 'Copiar HTML'}</span>
          </button>
        </div>
      </div>

      {/* ÁREA PRINCIPAL: LISTA LATERAL À ESQUERDA + CANVAS CENTRAL + PAINEL DE EDIÇÃO À DIREITA */}
      <div className="max-w-[1600px] mx-auto px-4 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* ========================================================================= */}
        {/* COLUNA ESQUERDA: PALETA DE BLOCOS ARRASTÁVEIS (Lista Solicitada)         */}
        {/* ========================================================================= */}
        <div className="lg:col-span-3 bg-white p-4 sm:p-5 rounded-2xl border border-slate-200 shadow-xs space-y-4 lg:sticky lg:top-24 lg:max-h-[85vh] lg:overflow-y-auto">
          <div className="flex items-center justify-between pb-2 border-b border-slate-100">
            <div>
              <h2 className="text-sm font-extrabold text-slate-900 flex items-center gap-2">
                <Layers className="w-4 h-4 text-indigo-600" />
                <span>Elementos do Site</span>
              </h2>
              <span className="text-[11px] text-slate-400">Arrasta para o teu site</span>
            </div>
            <span className="text-[10px] font-bold uppercase bg-indigo-50 text-indigo-700 px-2 py-0.5 rounded-full">
              {AVAILABLE_PALETTE_ITEMS.length} Blocos
            </span>
          </div>

          <div className="space-y-2.5">
            {AVAILABLE_PALETTE_ITEMS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.type}
                  draggable
                  onDragStart={(e) => handleDragStartFromPalette(e, item)}
                  className="p-3 bg-slate-50 hover:bg-indigo-50/50 border border-slate-200 hover:border-indigo-300 rounded-xl cursor-grab active:cursor-grabbing transition-all flex items-center justify-between group shadow-2xs select-none"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-white border border-slate-200 flex items-center justify-center text-slate-700 group-hover:text-indigo-600 group-hover:scale-105 transition-all shadow-2xs shrink-0">
                      <Icon className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="flex items-center gap-1.5">
                        <span className="text-xs font-bold text-slate-800 group-hover:text-indigo-900">
                          {item.label}
                        </span>
                      </div>
                      <span className="text-[10px] text-slate-500 block leading-tight">{item.desc}</span>
                    </div>
                  </div>

                  <button
                    onClick={() => handleAddBlock(item)}
                    className="p-1.5 rounded-lg bg-white hover:bg-indigo-600 hover:text-white text-slate-500 border border-slate-200 transition-colors cursor-pointer shrink-0"
                    title="Adicionar à página"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>
              );
            })}
          </div>

          {/* Ações Rápidas de Inicialização */}
          <div className="pt-3 border-t border-slate-100 space-y-2">
            <button
              onClick={loadPresetTemplate}
              className="w-full py-2 px-3 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 font-bold text-xs rounded-xl transition flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Carregar Modelo Completo</span>
            </button>

            <button
              onClick={clearCanvas}
              className="w-full py-2 px-3 bg-slate-100 hover:bg-rose-50 hover:text-rose-700 text-slate-600 font-bold text-xs rounded-xl transition flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Limpar e Começar em Branco</span>
            </button>
          </div>
        </div>

        {/* ========================================================================= */}
        {/* COLUNA CENTRAL: O SITE DO UTILIZADOR (Começa em Branco)                   */}
        {/* ========================================================================= */}
        <div
          className={`transition-all duration-300 mx-auto ${
            viewMode === 'mobile'
              ? 'lg:col-span-6 max-w-[390px]'
              : viewMode === 'tablet'
              ? 'lg:col-span-6 max-w-[768px]'
              : 'lg:col-span-6 w-full'
          }`}
        >
          {/* Moldura da Página Web */}
          <div className="bg-white rounded-2xl border-2 border-slate-200 shadow-md overflow-hidden min-h-[700px] flex flex-col">
            {/* Barra de Navegador Fictícia */}
            <div className="bg-slate-100 border-b border-slate-200 px-4 py-2 flex items-center justify-between text-xs text-slate-400 select-none">
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-rose-400"></span>
                <span className="w-2.5 h-2.5 rounded-full bg-amber-400"></span>
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400"></span>
              </div>
              <div className="bg-white px-6 py-1 rounded-md border border-slate-200 text-[11px] font-mono text-slate-600 truncate max-w-xs">
                https://{companyName.toLowerCase().replace(/\s+/g, '')}.pt
              </div>
              <span className="text-[10px] font-bold text-slate-400">
                {viewMode.toUpperCase()}
              </span>
            </div>

            {/* CANVAS INTERATIVO DE DROP */}
            <div
              onDragOver={(e) => {
                e.preventDefault();
                setDragOverIndex(blocks.length);
              }}
              onDrop={(e) => handleDropOnCanvas(e, blocks.length)}
              className="flex-1 flex flex-col min-h-[600px] bg-white transition-colors"
            >
              {/* ESTADO VAZIO: "O teu site que começa em branco" */}
              {blocks.length === 0 ? (
                <div className="flex-1 flex flex-col items-center justify-center p-12 text-center border-2 border-dashed border-slate-200 m-6 rounded-2xl bg-slate-50/50">
                  <div className="w-16 h-16 rounded-2xl bg-indigo-100 text-indigo-600 flex items-center justify-center mb-4 shadow-sm animate-bounce">
                    <Layout className="w-8 h-8" />
                  </div>
                  <h3 className="text-lg font-black text-slate-900 tracking-tight">
                    O teu site começa aqui em branco!
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-500 max-w-md mt-1 leading-relaxed">
                    Arrasta qualquer elemento da lista ao lado (como <strong>Título</strong>,{' '}
                    <strong>Subtítulo</strong>, <strong>Texto</strong> ou{' '}
                    <strong>Carrossel de Produtos</strong>) para esta área para começares a construir a tua página.
                  </p>
                  <div className="mt-6 flex flex-wrap gap-2 justify-center">
                    <button
                      onClick={() => handleAddBlock(AVAILABLE_PALETTE_ITEMS[4])} // Navbar
                      className="px-3.5 py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs rounded-xl shadow-xs cursor-pointer flex items-center gap-1.5"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>Inserir Barra de Navegação</span>
                    </button>
                    <button
                      onClick={() => handleAddBlock(AVAILABLE_PALETTE_ITEMS[3])} // Carrossel
                      className="px-3.5 py-2 bg-white hover:bg-slate-100 text-slate-700 border border-slate-300 font-bold text-xs rounded-xl cursor-pointer flex items-center gap-1.5"
                    >
                      <Sliders className="w-3.5 h-3.5" />
                      <span>Inserir Carrossel de Produtos</span>
                    </button>
                  </div>
                </div>
              ) : (
                /* RENDERIZAÇÃO DOS BLOCOS ADICIONADOS */
                <div className="divide-y divide-slate-100">
                  {blocks.map((block, idx) => {
                    const isSelected = selectedBlockId === block.id;

                    return (
                      <div
                        key={block.id}
                        onClick={() => setSelectedBlockId(block.id)}
                        className={`relative group transition-all cursor-pointer ${
                          isSelected
                            ? 'ring-2 ring-indigo-600 ring-offset-2 z-10'
                            : 'hover:ring-1 hover:ring-indigo-300'
                        }`}
                      >
                        {/* Controlos flutuantes ao passar o rato */}
                        <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity bg-slate-900/90 text-white rounded-lg p-1 flex items-center gap-1 shadow-md z-20">
                          <span className="text-[10px] font-bold px-1.5 uppercase text-slate-300">
                            {block.type}
                          </span>
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              moveBlock(idx, 'up');
                            }}
                            disabled={idx === 0}
                            className="p-1 hover:bg-white/20 rounded disabled:opacity-30 cursor-pointer"
                            title="Mover para cima"
                          >
                            <MoveUp className="w-3 h-3" />
                          </button>
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              moveBlock(idx, 'down');
                            }}
                            disabled={idx === blocks.length - 1}
                            className="p-1 hover:bg-white/20 rounded disabled:opacity-30 cursor-pointer"
                            title="Mover para baixo"
                          >
                            <MoveDown className="w-3 h-3" />
                          </button>
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              duplicateBlock(idx);
                            }}
                            className="p-1 hover:bg-white/20 rounded cursor-pointer"
                            title="Duplicar"
                          >
                            <Copy className="w-3 h-3" />
                          </button>
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              deleteBlock(block.id);
                            }}
                            className="p-1 hover:bg-rose-600 rounded text-rose-300 hover:text-white cursor-pointer"
                            title="Remover"
                          >
                            <Trash2 className="w-3 h-3" />
                          </button>
                        </div>

                        {/* RENDER DO CONTEÚDO DO BLOCO */}
                        <div
                          className={`p-4 sm:p-6 text-${block.styles.align} ${block.styles.bg} ${
                            block.styles.paddingY === 'sm' ? 'py-4' : block.styles.paddingY === 'lg' ? 'py-12' : 'py-8'
                          }`}
                        >
                          {/* NAVBAR */}
                          {block.type === 'navbar' && (
                            <div className="flex items-center justify-between">
                              <div className="flex items-center gap-2">
                                {profile.brand?.uploadedLogoUrl ? (
                                  <img
                                    src={profile.brand.uploadedLogoUrl}
                                    alt={block.content.brandText}
                                    className="w-7 h-7 object-contain rounded-lg border border-slate-200"
                                  />
                                ) : (
                                  <div className="w-7 h-7 rounded-lg bg-indigo-600 flex items-center justify-center text-white font-black text-xs">
                                    {block.content.brandText?.charAt(0) || 'S'}
                                  </div>
                                )}
                                <span className="font-extrabold text-base text-slate-900">
                                  {block.content.brandText}
                                </span>
                              </div>
                              <div className="hidden sm:flex items-center gap-4 text-xs font-semibold text-slate-600">
                                {(block.content.links || []).map((l: string, i: number) => (
                                  <span key={i} className="hover:text-indigo-600">
                                    {l}
                                  </span>
                                ))}
                              </div>
                              <button className="px-3.5 py-1.5 bg-indigo-600 text-white font-bold text-xs rounded-xl shadow-xs">
                                {block.content.ctaText}
                              </button>
                            </div>
                          )}

                          {/* HERO */}
                          {block.type === 'hero' && (
                            <div className="space-y-4 max-w-2xl mx-auto text-center">
                              <span className="inline-block px-2.5 py-1 rounded-full bg-white/10 text-cyan-300 font-bold text-[10px] tracking-wider uppercase border border-white/20">
                                {block.content.badgeText}
                              </span>
                              <h1 className="text-2xl sm:text-4xl font-black tracking-tight text-white leading-tight">
                                {block.content.headline}
                              </h1>
                              <p className="text-xs sm:text-sm text-indigo-100 max-w-lg mx-auto">
                                {block.content.description}
                              </p>
                              <div className="pt-2 flex items-center justify-center gap-2.5">
                                <span className="px-4 py-2 bg-cyan-400 text-slate-950 font-black text-xs rounded-xl shadow-sm">
                                  {block.content.ctaPrimary}
                                </span>
                                <span className="px-4 py-2 bg-white/10 text-white font-bold text-xs rounded-xl border border-white/20">
                                  {block.content.ctaSecondary}
                                </span>
                              </div>
                            </div>
                          )}

                          {/* TITLE */}
                          {block.type === 'title' && (
                            <h1 className={`${block.content.size || 'text-3xl font-black'} ${block.styles.textColor}`}>
                              {block.content.text}
                            </h1>
                          )}

                          {/* SUBTITLE */}
                          {block.type === 'subtitle' && (
                            <p className={`${block.content.size || 'text-lg font-medium'} ${block.styles.textColor}`}>
                              {block.content.text}
                            </p>
                          )}

                          {/* TEXT */}
                          {block.type === 'text' && (
                            <p className={`text-sm sm:text-base leading-relaxed ${block.styles.textColor}`}>
                              {block.content.text}
                            </p>
                          )}

                          {/* CARROSSEL DE PRODUTOS */}
                          {block.type === 'carousel' && (
                            <div className="space-y-6">
                              <div className="text-center space-y-1">
                                <h3 className="text-xl sm:text-2xl font-black text-slate-900">
                                  {block.content.heading}
                                </h3>
                                <p className="text-xs text-slate-500">{block.content.subheading}</p>
                              </div>

                              {/* SLIDER INTERATIVO DO CARROSSEL */}
                              <div className="relative">
                                {(() => {
                                  const items = (block.content.items || []) as WebsiteProductItem[];
                                  if (items.length === 0) return <p className="text-xs text-slate-400">Nenhum produto no carrossel.</p>;

                                  return (
                                    <div className="space-y-4">
                                      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                                        {items.map((prod, pIdx) => (
                                          <div
                                            key={prod.id || pIdx}
                                            className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs hover:shadow-md transition-all flex flex-col justify-between"
                                          >
                                            <div className="h-36 overflow-hidden bg-slate-100 relative">
                                              <img
                                                src={prod.image}
                                                alt={prod.title}
                                                className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                                              />
                                              {prod.badge && (
                                                <span className="absolute top-2 left-2 px-2 py-0.5 rounded-md bg-indigo-600 text-white font-bold text-[9px] uppercase tracking-wider shadow-xs">
                                                  {prod.badge}
                                                </span>
                                              )}
                                            </div>
                                            <div className="p-4 space-y-2 flex-1 flex flex-col justify-between text-left">
                                              <div>
                                                <div className="flex items-center justify-between">
                                                  <h4 className="text-sm font-extrabold text-slate-900 truncate">
                                                    {prod.title}
                                                  </h4>
                                                  <span className="text-sm font-black text-indigo-600">
                                                    {prod.price}
                                                  </span>
                                                </div>
                                                <p className="text-[11px] text-slate-500 mt-1 line-clamp-2">
                                                  {prod.desc}
                                                </p>
                                              </div>
                                              <button className="w-full py-2 bg-slate-900 text-white font-bold text-xs rounded-xl shadow-xs mt-2 flex items-center justify-center gap-1">
                                                <ShoppingBag className="w-3 h-3" />
                                                <span>Encomendar / Comprar</span>
                                              </button>
                                            </div>
                                          </div>
                                        ))}
                                      </div>

                                      {/* Controlos do carrossel */}
                                      <div className="flex items-center justify-center gap-2 pt-2">
                                        <button
                                          onClick={(e) => {
                                            e.stopPropagation();
                                            prevSlide(block.id, items.length);
                                          }}
                                          className="p-1.5 rounded-full bg-white border border-slate-200 text-slate-600 hover:bg-slate-100 shadow-2xs"
                                        >
                                          <ChevronLeft className="w-4 h-4" />
                                        </button>
                                        <span className="text-[11px] font-bold text-slate-500">
                                          {items.length} Produtos disponíveis
                                        </span>
                                        <button
                                          onClick={(e) => {
                                            e.stopPropagation();
                                            nextSlide(block.id, items.length);
                                          }}
                                          className="p-1.5 rounded-full bg-white border border-slate-200 text-slate-600 hover:bg-slate-100 shadow-2xs"
                                        >
                                          <ChevronRight className="w-4 h-4" />
                                        </button>
                                      </div>
                                    </div>
                                  );
                                })()}
                              </div>
                            </div>
                          )}

                          {/* FEATURES */}
                          {block.type === 'features' && (
                            <div className="space-y-6">
                              <h3 className="text-xl font-black text-slate-900 text-center">
                                {block.content.sectionTitle}
                              </h3>
                              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                                {((block.content.items || []) as WebsiteFeatureItem[]).map((it, i) => (
                                  <div
                                    key={i}
                                    className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2 text-center"
                                  >
                                    <div className="w-9 h-9 rounded-xl bg-indigo-50 text-indigo-700 flex items-center justify-center mx-auto">
                                      <Sparkles className="w-4 h-4" />
                                    </div>
                                    <h4 className="text-xs font-bold text-slate-900">{it.title}</h4>
                                    <p className="text-[11px] text-slate-600">{it.desc}</p>
                                  </div>
                                ))}
                              </div>
                            </div>
                          )}

                          {/* TESTIMONIALS */}
                          {block.type === 'testimonials' && (
                            <div className="space-y-4">
                              <h3 className="text-lg font-black text-slate-900 text-center">
                                {block.content.sectionTitle}
                              </h3>
                              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                {((block.content.items || []) as WebsiteTestimonialItem[]).map((t, i) => (
                                  <div
                                    key={i}
                                    className="bg-white p-4 rounded-xl border border-slate-200 space-y-2 text-left"
                                  >
                                    <div className="flex text-amber-400">
                                      {[...Array(5)].map((_, s) => (
                                        <Star key={s} className="w-3 h-3 fill-amber-400" />
                                      ))}
                                    </div>
                                    <p className="text-xs text-slate-700 italic">"{t.text}"</p>
                                    <div>
                                      <strong className="text-xs font-bold text-slate-900 block">{t.name}</strong>
                                      <span className="text-[10px] text-slate-400">{t.role}</span>
                                    </div>
                                  </div>
                                ))}
                              </div>
                            </div>
                          )}

                          {/* CONTACT */}
                          {block.type === 'contact' && (
                            <div className="max-w-md mx-auto space-y-4 text-center">
                              <h3 className="text-xl font-black text-slate-900">{block.content.title}</h3>
                              <p className="text-xs text-slate-500">{block.content.subtitle}</p>
                              <div className="space-y-2 text-left bg-slate-50 p-4 rounded-xl border border-slate-200">
                                <input
                                  type="text"
                                  disabled
                                  placeholder="O seu nome..."
                                  className="w-full px-3 py-2 rounded-lg border border-slate-300 text-xs bg-white"
                                />
                                <input
                                  type="text"
                                  disabled
                                  placeholder="O seu email ou telemóvel..."
                                  className="w-full px-3 py-2 rounded-lg border border-slate-300 text-xs bg-white"
                                />
                                <button className="w-full py-2 bg-indigo-600 text-white font-bold text-xs rounded-lg">
                                  {block.content.btnText}
                                </button>
                              </div>
                            </div>
                          )}

                          {/* FOOTER */}
                          {block.type === 'footer' && (
                            <div className="text-center space-y-2 text-xs">
                              <p className="font-extrabold text-sm text-slate-100">{block.content.brandText}</p>
                              <p className="text-slate-400">{block.content.tagline}</p>
                              <p className="text-[11px] text-slate-500">
                                © {block.content.year} {block.content.brandText}. {block.content.location}.
                              </p>
                            </div>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* ========================================================================= */}
        {/* COLUNA DIREITA: EDITOR & PERSONALIZADOR DO BLOCO ("Tudo personalizável")  */}
        {/* ========================================================================= */}
        <div className="lg:col-span-3 bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-4 sticky top-24 max-h-[85vh] overflow-y-auto">
          <div className="flex items-center justify-between pb-2 border-b border-slate-100">
            <h2 className="text-sm font-extrabold text-slate-900 flex items-center gap-2">
              <Palette className="w-4 h-4 text-indigo-600" />
              <span>Personalizar Elemento</span>
            </h2>
            {selectedBlock && (
              <span className="text-[10px] font-mono font-bold uppercase bg-slate-100 px-2 py-0.5 rounded text-slate-600">
                {selectedBlock.type}
              </span>
            )}
          </div>

          {!selectedBlock ? (
            <div className="p-6 text-center text-slate-400 text-xs space-y-2">
              <Sparkles className="w-8 h-8 text-slate-300 mx-auto" />
              <p>Clica em qualquer bloco no centro para editar textos, cores, botões e produtos.</p>
            </div>
          ) : (
            <div className="space-y-4 text-xs">
              {/* Opções de Estilo & Layout */}
              <div className="space-y-3 bg-slate-50 p-3.5 rounded-xl border border-slate-200">
                <span className="text-[10px] font-bold uppercase text-slate-500 block">Estilo do Fundo</span>
                <div className="grid grid-cols-4 gap-1.5">
                  {[
                    { label: 'Branco', class: 'bg-white', text: 'text-slate-900' },
                    { label: 'Cinza', class: 'bg-slate-50', text: 'text-slate-900' },
                    { label: 'Azul', class: 'bg-indigo-900', text: 'text-white' },
                    { label: 'Escuro', class: 'bg-slate-950', text: 'text-white' },
                  ].map((bgOpt, i) => (
                    <button
                      key={i}
                      onClick={() =>
                        updateSelectedBlock({
                          styles: { ...selectedBlock.styles, bg: bgOpt.class, textColor: bgOpt.text },
                        })
                      }
                      className={`py-1.5 px-2 rounded-lg text-[10px] font-bold border transition ${
                        selectedBlock.styles.bg === bgOpt.class
                          ? 'border-indigo-600 bg-indigo-50 text-indigo-700'
                          : 'border-slate-200 bg-white text-slate-600'
                      }`}
                    >
                      {bgOpt.label}
                    </button>
                  ))}
                </div>

                <span className="text-[10px] font-bold uppercase text-slate-500 block pt-1">Alinhamento</span>
                <div className="grid grid-cols-3 gap-1.5">
                  {(['left', 'center', 'right'] as const).map((al) => (
                    <button
                      key={al}
                      onClick={() => updateSelectedBlock({ styles: { ...selectedBlock.styles, align: al } })}
                      className={`py-1 rounded-lg text-[10px] font-bold uppercase border transition ${
                        selectedBlock.styles.align === al
                          ? 'border-indigo-600 bg-indigo-50 text-indigo-700'
                          : 'border-slate-200 bg-white text-slate-600'
                      }`}
                    >
                      {al === 'left' ? 'Esquerda' : al === 'center' ? 'Centro' : 'Direita'}
                    </button>
                  ))}
                </div>
              </div>

              {/* CAMPOS ESPECÍFICOS DE CONTEÚDO */}
              {/* TÍTULO OU SUBTÍTULO */}
              {(selectedBlock.type === 'title' || selectedBlock.type === 'subtitle' || selectedBlock.type === 'text') && (
                <div className="space-y-2">
                  <label className="text-[11px] font-bold text-slate-700 block">Texto do Bloco</label>
                  <textarea
                    rows={4}
                    value={selectedBlock.content.text || ''}
                    onChange={(e) => updateSelectedBlock({ content: { ...selectedBlock.content, text: e.target.value } })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs font-medium text-slate-800 focus:outline-indigo-600"
                  />
                </div>
              )}

              {/* PERSONALIZADOR DO CARROSSEL DE PRODUTOS */}
              {selectedBlock.type === 'carousel' && (
                <div className="space-y-4">
                  <div>
                    <label className="text-[11px] font-bold text-slate-700 block">Título do Carrossel</label>
                    <input
                      type="text"
                      value={selectedBlock.content.heading || ''}
                      onChange={(e) =>
                        updateSelectedBlock({ content: { ...selectedBlock.content, heading: e.target.value } })
                      }
                      className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs font-semibold"
                    />
                  </div>

                  <div>
                    <label className="text-[11px] font-bold text-slate-700 block">Subtítulo</label>
                    <input
                      type="text"
                      value={selectedBlock.content.subheading || ''}
                      onChange={(e) =>
                        updateSelectedBlock({ content: { ...selectedBlock.content, subheading: e.target.value } })
                      }
                      className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs"
                    />
                  </div>

                  {/* Lista de Produtos do Carrossel */}
                  <div className="space-y-2 pt-2 border-t border-slate-100">
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] font-bold text-slate-700">Produtos no Carrossel</span>
                      <button
                        onClick={() => {
                          const items = (selectedBlock.content.items || []) as WebsiteProductItem[];
                          const newItem: WebsiteProductItem = {
                            id: `prod-${Date.now()}`,
                            title: 'Novo Produto',
                            price: '€ 39,90',
                            badge: 'NOVO',
                            desc: 'Descrição detalhada do novo artigo.',
                            image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&auto=format&fit=crop&q=80',
                          };
                          updateSelectedBlock({ content: { ...selectedBlock.content, items: [...items, newItem] } });
                        }}
                        className="text-[10px] font-bold text-indigo-600 hover:text-indigo-800 flex items-center gap-1 cursor-pointer"
                      >
                        <Plus className="w-3 h-3" />
                        <span>Adicionar Produto</span>
                      </button>
                    </div>

                    <div className="space-y-3 max-h-60 overflow-y-auto pr-1">
                      {((selectedBlock.content.items || []) as WebsiteProductItem[]).map((prod, pIndex) => (
                        <div key={prod.id || pIndex} className="p-3 bg-slate-50 rounded-xl border border-slate-200 space-y-2">
                          <div className="flex items-center justify-between">
                            <span className="font-bold text-[11px] text-slate-800">Item #{pIndex + 1}</span>
                            <button
                              onClick={() => {
                                const items = [...((selectedBlock.content.items || []) as WebsiteProductItem[])];
                                items.splice(pIndex, 1);
                                updateSelectedBlock({ content: { ...selectedBlock.content, items } });
                              }}
                              className="text-rose-500 hover:text-rose-700 text-[10px] font-bold cursor-pointer"
                            >
                              Remover
                            </button>
                          </div>
                          <input
                            type="text"
                            value={prod.title}
                            placeholder="Nome do produto"
                            onChange={(e) => {
                              const items = [...((selectedBlock.content.items || []) as WebsiteProductItem[])];
                              items[pIndex] = { ...items[pIndex], title: e.target.value };
                              updateSelectedBlock({ content: { ...selectedBlock.content, items } });
                            }}
                            className="w-full px-2 py-1 bg-white rounded border border-slate-300 text-xs font-semibold"
                          />
                          <div className="grid grid-cols-2 gap-2">
                            <input
                              type="text"
                              value={prod.price}
                              placeholder="Preço (ex: € 49,90)"
                              onChange={(e) => {
                                const items = [...((selectedBlock.content.items || []) as WebsiteProductItem[])];
                                items[pIndex] = { ...items[pIndex], price: e.target.value };
                                updateSelectedBlock({ content: { ...selectedBlock.content, items } });
                              }}
                              className="w-full px-2 py-1 bg-white rounded border border-slate-300 text-xs"
                            />
                            <input
                              type="text"
                              value={prod.badge}
                              placeholder="Badge (ex: NOVO)"
                              onChange={(e) => {
                                const items = [...((selectedBlock.content.items || []) as WebsiteProductItem[])];
                                items[pIndex] = { ...items[pIndex], badge: e.target.value };
                                updateSelectedBlock({ content: { ...selectedBlock.content, items } });
                              }}
                              className="w-full px-2 py-1 bg-white rounded border border-slate-300 text-xs"
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* PERSONALIZADOR HERO */}
              {selectedBlock.type === 'hero' && (
                <div className="space-y-3">
                  <div>
                    <label className="text-[11px] font-bold text-slate-700 block">Badge Superior</label>
                    <input
                      type="text"
                      value={selectedBlock.content.badgeText || ''}
                      onChange={(e) =>
                        updateSelectedBlock({ content: { ...selectedBlock.content, badgeText: e.target.value } })
                      }
                      className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs"
                    />
                  </div>
                  <div>
                    <label className="text-[11px] font-bold text-slate-700 block">Título Principal</label>
                    <input
                      type="text"
                      value={selectedBlock.content.headline || ''}
                      onChange={(e) =>
                        updateSelectedBlock({ content: { ...selectedBlock.content, headline: e.target.value } })
                      }
                      className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs font-bold"
                    />
                  </div>
                  <div>
                    <label className="text-[11px] font-bold text-slate-700 block">Texto Descritivo</label>
                    <textarea
                      rows={3}
                      value={selectedBlock.content.description || ''}
                      onChange={(e) =>
                        updateSelectedBlock({ content: { ...selectedBlock.content, description: e.target.value } })
                      }
                      className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="text-[10px] font-bold text-slate-500 block">Botão 1 (CTA)</label>
                      <input
                        type="text"
                        value={selectedBlock.content.ctaPrimary || ''}
                        onChange={(e) =>
                          updateSelectedBlock({ content: { ...selectedBlock.content, ctaPrimary: e.target.value } })
                        }
                        className="w-full px-2 py-1.5 rounded-lg border border-slate-300 text-xs"
                      />
                    </div>
                    <div>
                      <label className="text-[10px] font-bold text-slate-500 block">Botão 2</label>
                      <input
                        type="text"
                        value={selectedBlock.content.ctaSecondary || ''}
                        onChange={(e) =>
                          updateSelectedBlock({ content: { ...selectedBlock.content, ctaSecondary: e.target.value } })
                        }
                        className="w-full px-2 py-1.5 rounded-lg border border-slate-300 text-xs"
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* PERSONALIZADOR NAVBAR */}
              {selectedBlock.type === 'navbar' && (
                <div className="space-y-3">
                  <div>
                    <label className="text-[11px] font-bold text-slate-700 block">Nome da Marca</label>
                    <input
                      type="text"
                      value={selectedBlock.content.brandText || ''}
                      onChange={(e) =>
                        updateSelectedBlock({ content: { ...selectedBlock.content, brandText: e.target.value } })
                      }
                      className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs font-bold"
                    />
                  </div>
                  <div>
                    <label className="text-[11px] font-bold text-slate-700 block">Botão de Ação (CTA)</label>
                    <input
                      type="text"
                      value={selectedBlock.content.ctaText || ''}
                      onChange={(e) =>
                        updateSelectedBlock({ content: { ...selectedBlock.content, ctaText: e.target.value } })
                      }
                      className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs"
                    />
                  </div>
                </div>
              )}

              {/* Botão de Excluir Bloco */}
              <div className="pt-3 border-t border-slate-100">
                <button
                  onClick={() => deleteBlock(selectedBlock.id)}
                  className="w-full py-2 bg-rose-50 hover:bg-rose-100 text-rose-700 font-bold text-xs rounded-xl flex items-center justify-center gap-1.5 transition cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>Eliminar Este Bloco</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* MODAL DE PRÉ-VISUALIZAÇÃO AO VIVO EM TELA CHEIA */}
      {showLivePreview && (
        <div className="fixed inset-0 z-50 bg-slate-900/80 backdrop-blur-sm flex flex-col p-4 sm:p-8 overflow-y-auto">
          <div className="max-w-6xl w-full mx-auto bg-white rounded-2xl shadow-2xl overflow-hidden flex flex-col my-auto border border-slate-200">
            <div className="bg-slate-900 text-white px-6 py-3 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400"></span>
                <span className="text-xs font-bold">Pré-visualização Oficial do Site • {companyName}</span>
              </div>
              <button
                onClick={() => setShowLivePreview(false)}
                className="px-3 py-1 bg-white/10 hover:bg-white/20 rounded-lg text-xs font-bold text-white transition cursor-pointer"
              >
                Fechar Pré-visualização ✕
              </button>
            </div>
            <div
              className="p-0 overflow-y-auto max-h-[80vh]"
              dangerouslySetInnerHTML={{ __html: renderWebsiteBlocksBodyHtml(blocks) }}
            />
          </div>
        </div>
      )}
      <ConfirmDialog
        isOpen={showClearConfirm}
        title="Limpar site"
        message="Tens a certeza que queres limpar todos os blocos e começar novamente em branco?"
        confirmLabel="Limpar Tudo"
        tone="danger"
        onCancel={() => setShowClearConfirm(false)}
        onConfirm={() => {
          setBlocks([]);
          setSelectedBlockId(null);
          setShowClearConfirm(false);
        }}
      />
    </div>
  );
};
