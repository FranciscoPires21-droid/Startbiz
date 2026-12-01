import {
  WebsiteBlock,
  WebsiteFeatureItem,
  WebsiteProductItem,
  WebsiteTestimonialItem,
} from '../types';

export function escapeHtml(value: unknown): string {
  const str = value === null || value === undefined ? '' : String(value);
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function sanitizeHrefAnchor(value: unknown): string {
  const raw = value === null || value === undefined ? '' : String(value).trim();
  return raw
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9_-]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

export function sanitizeImageUrl(value: unknown): string {
  const raw = value === null || value === undefined ? '' : String(value).trim();
  if (
    raw.startsWith('https://') ||
    raw.startsWith('http://') ||
    raw.startsWith('data:image/')
  ) {
    return escapeHtml(raw);
  }
  return '';
}

const ALLOWED_BG_CLASSES = new Set([
  'bg-white',
  'bg-slate-50',
  'bg-indigo-900',
  'bg-slate-950',
]);
const ALLOWED_TEXT_CLASSES = new Set([
  'text-slate-900',
  'text-slate-600',
  'text-slate-700',
  'text-slate-300',
  'text-white',
]);
const ALLOWED_ALIGNS = new Set(['left', 'center', 'right']);

export function renderWebsiteBlocksBodyHtml(blocks: WebsiteBlock[]): string {
  return blocks
    .map((block) => {
      const safeAlign = ALLOWED_ALIGNS.has(block.styles.align)
        ? block.styles.align
        : 'left';
      const safeBg = ALLOWED_BG_CLASSES.has(block.styles.bg)
        ? block.styles.bg
        : 'bg-white';
      const safeText = ALLOWED_TEXT_CLASSES.has(block.styles.textColor)
        ? block.styles.textColor
        : 'text-slate-900';

      switch (block.type) {
        case 'navbar':
          return `
            <header class="py-4 px-6 border-b border-gray-200 bg-white sticky top-0 z-50 flex items-center justify-between">
              <div class="flex items-center gap-2 font-black text-xl text-gray-900">
                <span>${escapeHtml(block.content.brandText)}</span>
              </div>
              <nav class="hidden md:flex items-center gap-6 text-sm font-semibold text-gray-600">
                ${(block.content.links || [])
                  .map(
                    (l) =>
                      `<a href="#${sanitizeHrefAnchor(l)}" class="hover:text-gray-900 transition">${escapeHtml(l)}</a>`
                  )
                  .join('')}
              </nav>
              <button class="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs rounded-xl shadow-sm">
                ${escapeHtml(block.content.ctaText)}
              </button>
            </header>`;
        case 'hero':
          return `
            <section class="py-20 px-6 text-center bg-indigo-900 text-white">
              <div class="max-w-4xl mx-auto space-y-6">
                <span class="inline-block px-3 py-1 rounded-full bg-white/10 text-xs font-bold tracking-wider text-cyan-300 border border-white/10 uppercase">
                  ${escapeHtml(block.content.badgeText)}
                </span>
                <h1 class="text-4xl sm:text-6xl font-black tracking-tight leading-tight">${escapeHtml(block.content.headline)}</h1>
                <p class="text-lg text-indigo-100 max-w-2xl mx-auto">${escapeHtml(block.content.description)}</p>
                <div class="pt-4 flex flex-wrap items-center justify-center gap-4">
                  <a href="#contacto" class="px-8 py-3.5 bg-cyan-400 hover:bg-cyan-300 text-slate-950 font-black rounded-xl shadow-lg transition">
                    ${escapeHtml(block.content.ctaPrimary)}
                  </a>
                  <a href="#produtos" class="px-8 py-3.5 bg-white/10 hover:bg-white/20 text-white font-bold rounded-xl border border-white/20 transition">
                    ${escapeHtml(block.content.ctaSecondary)}
                  </a>
                </div>
              </div>
            </section>`;
        case 'title':
          return `
            <div class="py-8 px-6 text-${safeAlign} ${safeBg}">
              <h1 class="text-3xl sm:text-5xl font-black tracking-tight ${safeText} max-w-5xl mx-auto">
                ${escapeHtml(block.content.text)}
              </h1>
            </div>`;
        case 'subtitle':
          return `
            <div class="py-4 px-6 text-${safeAlign} ${safeBg}">
              <p class="text-lg sm:text-xl font-medium ${safeText} max-w-4xl mx-auto">
                ${escapeHtml(block.content.text)}
              </p>
            </div>`;
        case 'text':
          return `
            <div class="py-6 px-6 text-${safeAlign} ${safeBg}">
              <p class="text-base sm:text-lg leading-relaxed ${safeText} max-w-4xl mx-auto">
                ${escapeHtml(block.content.text)}
              </p>
            </div>`;
        case 'carousel': {
          const items = (block.content.items || []) as WebsiteProductItem[];
          return `
            <section id="produtos" class="py-16 px-6 bg-slate-50">
              <div class="max-w-6xl mx-auto space-y-8">
                <div class="text-center space-y-2">
                  <h2 class="text-3xl font-black text-slate-900">${escapeHtml(block.content.heading)}</h2>
                  <p class="text-slate-600">${escapeHtml(block.content.subheading)}</p>
                </div>
                <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
                  ${items
                    .map(
                      (p) => `
                    <div class="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-md transition">
                      <div class="h-48 overflow-hidden bg-slate-100">
                        <img src="${sanitizeImageUrl(p.image)}" alt="${escapeHtml(p.title)}" class="w-full h-full object-cover" />
                      </div>
                      <div class="p-5 space-y-3">
                        <div class="flex items-center justify-between">
                          <span class="text-[10px] font-bold px-2 py-0.5 rounded bg-indigo-50 text-indigo-700">${escapeHtml(p.badge)}</span>
                          <span class="text-lg font-black text-slate-900">${escapeHtml(p.price)}</span>
                        </div>
                        <h3 class="font-bold text-base text-slate-900">${escapeHtml(p.title)}</h3>
                        <p class="text-xs text-slate-500">${escapeHtml(p.desc)}</p>
                        <button class="w-full py-2.5 bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs rounded-xl transition">
                          Encomendar Agora
                        </button>
                      </div>
                    </div>`
                    )
                    .join('')}
                </div>
              </div>
            </section>`;
        }
        case 'features': {
          const items = (block.content.items || []) as WebsiteFeatureItem[];
          return `
            <section class="py-16 px-6 bg-white">
              <div class="max-w-6xl mx-auto space-y-10">
                <h2 class="text-3xl font-black text-center text-slate-900">${escapeHtml(block.content.sectionTitle)}</h2>
                <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
                  ${items
                    .map(
                      (it) => `
                    <div class="p-6 rounded-2xl bg-slate-50 border border-slate-200 space-y-3 text-center">
                      <h3 class="font-extrabold text-base text-slate-900">${escapeHtml(it.title)}</h3>
                      <p class="text-xs text-slate-600 leading-relaxed">${escapeHtml(it.desc)}</p>
                    </div>`
                    )
                    .join('')}
                </div>
              </div>
            </section>`;
        }
        case 'testimonials': {
          const items = (block.content.items || []) as WebsiteTestimonialItem[];
          return `
            <section class="py-16 px-6 bg-slate-50">
              <div class="max-w-5xl mx-auto space-y-8 text-center">
                <h2 class="text-3xl font-black text-slate-900">${escapeHtml(block.content.sectionTitle)}</h2>
                <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                  ${items
                    .map(
                      (t) => `
                    <div class="bg-white p-6 rounded-2xl border border-slate-200 space-y-3 text-left">
                      <div class="flex text-amber-400">★★★★★</div>
                      <p class="text-sm text-slate-700 italic">"${escapeHtml(t.text)}"</p>
                      <div>
                        <strong class="text-xs font-bold text-slate-900 block">${escapeHtml(t.name)}</strong>
                        <span class="text-[11px] text-slate-400">${escapeHtml(t.role)}</span>
                      </div>
                    </div>`
                    )
                    .join('')}
                </div>
              </div>
            </section>`;
        }
        case 'contact':
          return `
            <section id="contacto" class="py-16 px-6 bg-white border-t border-slate-100">
              <div class="max-w-xl mx-auto space-y-6 text-center">
                <h2 class="text-3xl font-black text-slate-900">${escapeHtml(block.content.title)}</h2>
                <p class="text-sm text-slate-600">${escapeHtml(block.content.subtitle)}</p>
                <form class="space-y-4 text-left" onsubmit="event.preventDefault(); var msg = this.querySelector('[data-sent]'); if (msg) msg.classList.remove('hidden'); this.reset();">
                  <div>
                    <label class="block text-xs font-bold text-slate-700 mb-1">Nome Completo</label>
                    <input type="text" required placeholder="O seu nome..." class="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-indigo-600" />
                  </div>
                  <div>
                    <label class="block text-xs font-bold text-slate-700 mb-1">Email / Telefone</label>
                    <input type="text" required placeholder="contacto@exemplo.pt" class="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-indigo-600" />
                  </div>
                  <div>
                    <label class="block text-xs font-bold text-slate-700 mb-1">Mensagem</label>
                    <textarea rows="3" required placeholder="Como podemos ajudar?" class="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-indigo-600"></textarea>
                  </div>
                  <p data-sent class="hidden text-xs font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 rounded-xl px-3 py-2">Mensagem enviada com sucesso!</p>
                  <button type="submit" class="w-full py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl shadow-md transition">
                    ${escapeHtml(block.content.btnText)}
                  </button>
                </form>
              </div>
            </section>`;
        case 'footer':
          return `
            <footer class="py-10 px-6 bg-slate-950 text-slate-400 text-center text-xs space-y-3">
              <p class="text-slate-200 font-extrabold text-sm">${escapeHtml(block.content.brandText)}</p>
              <p>${escapeHtml(block.content.tagline)}</p>
              <p>© ${escapeHtml(block.content.year)} ${escapeHtml(block.content.brandText)}. ${escapeHtml(block.content.location)}. Todos os direitos reservados.</p>
            </footer>`;
        default:
          return '';
      }
    })
    .join('\n');
}

export function generateWebsiteHtml(
  blocks: WebsiteBlock[],
  companyName: string,
  companySlogan: string
): string {
  const safeName = escapeHtml(companyName || 'A Minha Empresa');
  const safeSlogan = escapeHtml(companySlogan || '');
  const blocksHtml = renderWebsiteBlocksBodyHtml(blocks);

  return `<!DOCTYPE html>
<html lang="pt">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${safeName} - Website Oficial</title>
  <meta name="description" content="${safeSlogan}">
  <script src="https://cdn.tailwindcss.com"></script>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;600;700;800;900&display=swap" rel="stylesheet">
  <style>
    body { font-family: 'Plus Jakarta Sans', sans-serif; }
  </style>
</head>
<body class="bg-white text-slate-800 antialiased selection:bg-indigo-600 selection:text-white">
  ${blocksHtml}
</body>
</html>`;
}
