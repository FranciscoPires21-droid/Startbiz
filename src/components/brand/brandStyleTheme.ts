import { BrandStyle } from '../../types';

export interface BrandStyleTheme {
  heroCard: string;
  heroTag: string;
  nameFont: string;
  sloganFont: string;
  iconContainer: string;
  iconColor: string;
  iconStroke: number;
  cardBadge: string;
  altLogoFont: string;
  appIconShape: string;
  socialHeadline: string;
  socialHeadlineFont: string;
  productStyle: string;
  suggestedFont: string;
  suggestedFontDesc: string;
}

export function getBrandStyleTheme(
  style: BrandStyle,
  currentPalette: string[]
): BrandStyleTheme {
  switch (style) {
    case 'Minimalista':
      return {
        heroCard: 'rounded-none border border-zinc-300 bg-white shadow-none p-8 sm:p-10',
        heroTag: 'Minimal Design · Pureza & Espaço',
        nameFont:
          'font-sans font-light tracking-[0.26em] uppercase text-2xl sm:text-3xl text-zinc-900',
        sloganFont:
          'text-[11px] font-normal tracking-[0.2em] uppercase text-zinc-500 mt-2.5',
        iconContainer:
          'w-14 h-14 rounded-full border border-zinc-300 bg-white flex items-center justify-center mb-4',
        iconColor: currentPalette[0] || '#0F172A',
        iconStroke: 2.0,
        cardBadge:
          'border border-zinc-300 text-zinc-600 bg-transparent text-[10px] tracking-widest uppercase px-2.5 py-0.5',
        altLogoFont:
          'font-sans font-light tracking-[0.25em] uppercase text-sm text-zinc-900',
        appIconShape: 'rounded-none border border-zinc-300',
        socialHeadline: 'Menos ruído. Mais sustentabilidade e verdade.',
        socialHeadlineFont:
          'font-sans font-light tracking-wider text-sm sm:text-base text-white',
        productStyle: 'border border-zinc-300 bg-white shadow-none',
        suggestedFont: 'Plus Jakarta Sans / Helvetica (Light 300)',
        suggestedFontDesc:
          'Ultra-limpa, geométrica, com espaçamento alargado e foco essencial.',
      };
    case 'Elegante':
      return {
        heroCard:
          'rounded-xl border border-amber-300/70 bg-gradient-to-b from-stone-50 via-amber-50/25 to-stone-100/60 shadow-sm p-8 sm:p-10',
        heroTag: 'Haute Qualité · Clássico & Editorial',
        nameFont:
          'font-serif italic font-normal text-3xl sm:text-4xl text-amber-950 tracking-wide',
        sloganFont:
          'font-serif italic text-xs tracking-wider text-amber-900/80 mt-2',
        iconContainer:
          'w-14 h-14 rounded-xl border border-amber-300/90 bg-amber-100/40 text-amber-900 flex items-center justify-center mb-4 rotate-45',
        iconColor: '#78350F',
        iconStroke: 2.2,
        cardBadge:
          'border border-amber-300 text-amber-900 bg-amber-50 font-serif italic text-xs px-3 py-0.5',
        altLogoFont:
          'font-serif italic font-medium tracking-wide text-base text-amber-950',
        appIconShape: 'rounded-xl border-2 border-amber-300 rotate-3',
        socialHeadline:
          'A distinção de escolher qualidade consciente e intemporal.',
        socialHeadlineFont:
          'font-serif italic font-medium text-base text-white leading-relaxed',
        productStyle: 'border border-amber-200/70 bg-[#FBF7F0] shadow-sm',
        suggestedFont: 'Playfair Display / Cormorant Garamond (Serif)',
        suggestedFontDesc:
          'Nobre, clássica, com serifas requintadas e alto prestígio visual.',
      };
    case 'Jovem':
      return {
        heroCard:
          'rounded-2xl border-2 border-zinc-950 bg-amber-50/70 shadow-[5px_5px_0px_0px_rgba(9,9,11,1)] p-8 sm:p-10',
        heroTag: 'Pop Urbano & Energia Criativa',
        nameFont:
          'font-sans font-black tracking-tighter uppercase text-3xl sm:text-4xl text-zinc-950 -rotate-1',
        sloganFont:
          'inline-block bg-zinc-950 text-white font-black text-xs px-3 py-1 rounded-full uppercase tracking-wider mt-3',
        iconContainer:
          'w-16 h-16 rounded-2xl border-2 border-zinc-950 bg-amber-300 text-zinc-950 flex items-center justify-center mb-4 -rotate-3',
        iconColor: '#09090B',
        iconStroke: 2.6,
        cardBadge:
          'border-2 border-zinc-950 text-zinc-950 bg-amber-400 font-black text-[10px] uppercase px-2 py-0.5',
        altLogoFont:
          'font-sans font-black tracking-tight uppercase text-base text-zinc-950',
        appIconShape: 'rounded-2xl border-2 border-zinc-950 -rotate-3',
        socialHeadline: 'O futuro é agora. Cria com atitude.',
        socialHeadlineFont:
          'font-sans font-black tracking-tight text-base sm:text-lg text-white uppercase',
        productStyle: 'border-2 border-zinc-950 bg-white',
        suggestedFont: 'Bricolage Grotesque / Outfit (Black 900)',
        suggestedFontDesc:
          'Impacto máximo, estética expressiva, moderna e vibrante.',
      };
    case 'Profissional':
      return {
        heroCard:
          'rounded-xl border border-zinc-300 bg-zinc-50/90 shadow-xs p-8 sm:p-10',
        heroTag: 'Corporativo & Confiança',
        nameFont:
          'font-sans font-bold tracking-normal text-2xl sm:text-3xl text-zinc-900',
        sloganFont:
          'text-xs font-semibold tracking-wider uppercase text-zinc-500 border-t border-zinc-200 pt-2.5 mt-2.5 max-w-xs',
        iconContainer:
          'w-14 h-14 rounded-lg border border-zinc-300 bg-white text-zinc-800 flex items-center justify-center mb-4',
        iconColor: currentPalette[0] || '#1E293B',
        iconStroke: 2.4,
        cardBadge:
          'border border-zinc-300 text-zinc-700 bg-white text-[10px] font-bold tracking-wider uppercase px-2.5 py-0.5',
        altLogoFont:
          'font-sans font-bold tracking-normal text-sm text-zinc-800 uppercase',
        appIconShape: 'rounded-md border border-zinc-300',
        socialHeadline:
          'Compromisso comprovado com qualidade, transparência e rigor.',
        socialHeadlineFont: 'font-sans font-bold text-sm text-white',
        productStyle: 'border border-zinc-300 bg-zinc-50 shadow-xs',
        suggestedFont: 'Plus Jakarta Sans / Manrope (SemiBold 600)',
        suggestedFontDesc:
          'Corporativa, rigorosa, excelente para apresentações e clientes B2B.',
      };
    case 'Divertido':
      return {
        heroCard:
          'rounded-2xl border-2 border-dashed border-amber-400 bg-amber-50/60 shadow-xs p-8 sm:p-10',
        heroTag: 'Amigável, Alegre & Colorido',
        nameFont:
          'font-sans font-extrabold tracking-tight text-3xl sm:text-4xl text-amber-950',
        sloganFont:
          'bg-amber-200/80 text-amber-950 font-bold text-xs px-3.5 py-1 rounded-xl inline-block mt-3',
        iconContainer:
          'w-14 h-14 rounded-full border-2 border-amber-400 bg-amber-100 text-amber-900 flex items-center justify-center mb-4',
        iconColor: '#92400E',
        iconStroke: 2.5,
        cardBadge:
          'border border-amber-400 text-amber-900 bg-amber-100 font-bold text-[10px] rounded-lg px-2.5 py-0.5',
        altLogoFont:
          'font-sans font-extrabold tracking-tight text-base text-amber-900',
        appIconShape: 'rounded-full border-2 border-amber-400',
        socialHeadline: 'Sente-te incrível, escolhe com um sorriso!',
        socialHeadlineFont: 'font-sans font-extrabold text-base text-white',
        productStyle:
          'border-2 border-dashed border-amber-300 bg-amber-50/40 rounded-2xl',
        suggestedFont: 'Outfit / Plus Jakarta Sans (ExtraBold 800)',
        suggestedFontDesc:
          'Acolhedora, alegre, curvilínea e cheia de energia positiva.',
      };
    default:
      return {
        heroCard:
          'rounded-2xl border border-zinc-200 bg-white shadow-xs p-8 sm:p-10',
        heroTag: 'Moderno & Versátil',
        nameFont:
          'font-sans font-bold tracking-tight text-3xl sm:text-4xl text-zinc-900',
        sloganFont: 'text-xs sm:text-sm font-medium text-zinc-600 mt-2 max-w-sm',
        iconContainer:
          'w-14 h-14 rounded-2xl bg-emerald-50 text-[#047857] flex items-center justify-center mb-4',
        iconColor: currentPalette[0] || '#047857',
        iconStroke: 2.2,
        cardBadge:
          'border border-emerald-200 text-[#047857] bg-emerald-50 font-semibold text-[10px] px-2.5 py-0.5 rounded-md',
        altLogoFont: 'font-sans font-bold tracking-tight text-base text-zinc-900',
        appIconShape: 'rounded-2xl shadow-sm',
        socialHeadline: 'Inovação prática para o dia a dia do teu cliente.',
        socialHeadlineFont:
          'font-sans font-bold text-sm sm:text-base text-white',
        productStyle: 'border border-zinc-200 bg-zinc-50 rounded-xl shadow-xs',
        suggestedFont: 'Plus Jakarta Sans / Outfit (Bold 700)',
        suggestedFontDesc:
          'Moderna, versátil, harmoniosa e com ótima legibilidade digital.',
      };
  }
}
