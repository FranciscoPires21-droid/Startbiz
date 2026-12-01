import React, { useState, useMemo } from 'react';
import { Activity, Search, Calendar, Filter, ChevronDown, ChevronUp } from 'lucide-react';
import {
  ActivityCategory,
  CompanyProfile,
  DeviceMode,
} from '../types';
import { Badge, Button, Card, EmptyState, Input, Select } from './ui';
import { useIsMobileViewport } from '../hooks/useIsMobileViewport';

interface ActivityHistoryViewProps {
  profile: CompanyProfile;
  deviceMode: DeviceMode;
}

const CATEGORY_OPTIONS: { id: 'all' | ActivityCategory; label: string }[] = [
  { id: 'all', label: 'Todas' },
  { id: 'empresa', label: 'Empresa' },
  { id: 'calendario', label: 'Calendário' },
  { id: 'vendas', label: 'Vendas' },
  { id: 'financas', label: 'Finanças' },
  { id: 'produtos', label: 'Stock' },
  { id: 'clientes', label: 'Clientes' },
  { id: 'marca', label: 'Marca' },
  { id: 'marketing', label: 'Marketing' },
  { id: 'equipa', label: 'Equipa' },
  { id: 'objetivos', label: 'Objetivos' },
  { id: 'academia', label: 'Aulas' },
  { id: 'sistema', label: 'Backups' },
];

const INITIAL_VISIBLE_ROWS = 12;

export const ActivityHistoryView: React.FC<ActivityHistoryViewProps> = ({
  profile,
  deviceMode,
}) => {
  const isMobile = useIsMobileViewport(deviceMode);
  const entries = profile.activityHistory || [];

  const [showFilters, setShowFilters] = useState(false);
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({});
  const [visibleLimit, setVisibleLimit] = useState(INITIAL_VISIBLE_ROWS);

  const [categoryFilter, setCategoryFilter] = useState<'all' | ActivityCategory>('all');
  const [dateRange, setDateRange] = useState<'all' | 'today' | '7d' | '30d' | 'exact'>('all');
  const [exactDate, setExactDate] = useState<string>(
    new Date().toISOString().split('T')[0]
  );
  const [searchText, setSearchText] = useState('');

  const filteredEntries = useMemo(() => {
    const now = Date.now();
    const todayStr = new Date().toISOString().split('T')[0];

    return entries.filter((entry) => {
      if (categoryFilter !== 'all' && entry.category !== categoryFilter) {
        return false;
      }

      if (searchText.trim()) {
        const q = searchText.toLowerCase();
        const match =
          entry.title.toLowerCase().includes(q) ||
          (entry.detail && entry.detail.toLowerCase().includes(q));
        if (!match) return false;
      }

      const entryDate = entry.timestamp.split('T')[0];
      const entryMs = new Date(entry.timestamp).getTime();

      if (dateRange === 'today') return entryDate === todayStr;
      if (dateRange === '7d') return now - entryMs <= 7 * 86400000;
      if (dateRange === '30d') return now - entryMs <= 30 * 86400000;
      if (dateRange === 'exact') return entryDate === exactDate;

      return true;
    });
  }, [entries, categoryFilter, dateRange, exactDate, searchText]);

  const visibleEntries = filteredEntries.slice(0, visibleLimit);
  const remainingCount = Math.max(0, filteredEntries.length - visibleEntries.length);

  return (
    <div
      className={`w-full mx-auto px-4 py-6 space-y-4 overflow-x-hidden ${
        isMobile ? 'max-w-md pb-24' : 'max-w-4xl sm:px-6 lg:px-8 py-7'
      }`}
    >
      {/* Cabeçalho compacto */}
      <Card padding="md" className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 rounded-xl bg-emerald-50 dark:bg-emerald-500/15 border border-emerald-200 dark:border-emerald-500/30 text-[#047857] dark:text-[#10B981] flex items-center justify-center shrink-0">
              <Activity className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <span className="text-[11px] font-extrabold uppercase tracking-[0.12em] text-[#047857] dark:text-[#10B981] block">
                Registo Cronológico
              </span>
              <h1 className="text-2xl sm:text-3xl font-black text-zinc-950 dark:text-white tracking-tight">
                Histórico e Atividade
              </h1>
              <p className="text-xs text-zinc-500 dark:text-zinc-400 tabular-nums">
                {filteredEntries.length} registos · {profile.name.trim() || 'esta empresa'}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setShowFilters((prev) => !prev)}
            aria-expanded={showFilters}
            className="min-h-[44px] sm:min-h-[36px] px-3 py-1.5 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-[#18181B] text-xs font-semibold text-zinc-700 dark:text-zinc-200 inline-flex items-center gap-1.5 cursor-pointer"
          >
            <Filter className="w-3.5 h-3.5 text-[#047857] dark:text-[#10B981]" />
            <span>{showFilters ? 'Ocultar filtros' : 'Filtrar / Pesquisar'}</span>
            {showFilters ? (
              <ChevronUp className="w-3.5 h-3.5" />
            ) : (
              <ChevronDown className="w-3.5 h-3.5" />
            )}
          </button>
        </div>

        {/* Filtros ocultos até o utilizador clicar na seta */}
        {showFilters && (
          <div className="pt-3 border-t border-zinc-100 dark:border-zinc-800 space-y-3">
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-2.5">
              <div className="sm:col-span-6">
                <Input
                  type="text"
                  value={searchText}
                  onChange={(e) => setSearchText(e.target.value)}
                  placeholder="Pesquisar atividade..."
                  leftIcon={<Search className="w-4 h-4" />}
                />
              </div>

              <div className="sm:col-span-3 flex items-center gap-1.5">
                <Calendar className="w-4 h-4 text-zinc-400 shrink-0" />
                <Select
                  value={dateRange}
                  onChange={(e) => setDateRange(e.target.value as typeof dateRange)}
                >
                  <option value="all">Todas as datas</option>
                  <option value="today">Hoje</option>
                  <option value="7d">Últimos 7 dias</option>
                  <option value="30d">Últimos 30 dias</option>
                  <option value="exact">Data específica</option>
                </Select>
              </div>

              {dateRange === 'exact' && (
                <div className="sm:col-span-3">
                  <Input
                    type="date"
                    value={exactDate}
                    onChange={(e) => setExactDate(e.target.value)}
                  />
                </div>
              )}
            </div>

            <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
              {CATEGORY_OPTIONS.map((cat) => {
                const active = categoryFilter === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setCategoryFilter(cat.id)}
                    className={`min-h-[32px] px-2.5 py-1 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer border transition-colors ${
                      active
                        ? 'bg-[#047857] dark:bg-[#10B981] text-white dark:text-[#032217] border-transparent'
                        : 'bg-zinc-50 dark:bg-[#18181B] text-zinc-600 dark:text-zinc-300 border-zinc-200 dark:border-zinc-800'
                    }`}
                  >
                    {cat.label}
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </Card>

      {/* Lista Compacta de Registos (cada linha expande ao clicar na seta) */}
      <Card padding="none" className="divide-y divide-zinc-100 dark:divide-zinc-800 overflow-hidden">
        {visibleEntries.length === 0 ? (
          <div className="p-8">
            <EmptyState
              icon={<Activity className="w-5 h-5" />}
              title="Nenhuma atividade registada"
              description="Todas as ações na empresa, tarefas, vendas e stock aparecem aqui automaticamente."
            />
          </div>
        ) : (
          visibleEntries.map((entry) => {
            const isOpen = Boolean(expandedIds[entry.id]);
            const formattedDate = new Date(entry.timestamp).toLocaleString('pt-PT', {
              day: '2-digit',
              month: '2-digit',
              year: 'numeric',
              hour: '2-digit',
              minute: '2-digit',
            });

            return (
              <div key={entry.id} className="transition-colors">
                <button
                  type="button"
                  onClick={() =>
                    setExpandedIds((prev) => ({ ...prev, [entry.id]: !isOpen }))
                  }
                  aria-expanded={isOpen}
                  className="w-full px-4 py-3 flex items-center justify-between gap-3 text-left hover:bg-zinc-50/70 dark:hover:bg-[#141417] cursor-pointer"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <Badge variant="accent">{entry.category}</Badge>
                    <span className="text-xs sm:text-sm font-semibold text-zinc-900 dark:text-zinc-100 truncate">
                      {entry.title}
                    </span>
                  </div>

                  <div className="flex items-center gap-2 shrink-0 text-xs text-zinc-400 tabular-nums">
                    <span className="hidden sm:inline">{formattedDate}</span>
                    {isOpen ? (
                      <ChevronUp className="w-4 h-4 text-zinc-400" />
                    ) : (
                      <ChevronDown className="w-4 h-4 text-zinc-400" />
                    )}
                  </div>
                </button>

                {isOpen && (
                  <div className="px-4 pb-3 pt-1.5 bg-zinc-50/60 dark:bg-[#141417] border-t border-zinc-100 dark:border-zinc-800/70 text-xs text-zinc-600 dark:text-zinc-300 space-y-1">
                    {entry.detail ? (
                      <p className="leading-relaxed">{entry.detail}</p>
                    ) : (
                      <p className="text-zinc-400">Sem notas adicionais para este registo.</p>
                    )}
                    <p className="text-[11px] text-zinc-400 tabular-nums">
                      Data exata: {formattedDate}
                    </p>
                  </div>
                )}
              </div>
            );
          })
        )}
      </Card>

      {remainingCount > 0 && (
        <div className="flex justify-center">
          <Button
            variant="secondary"
            size="sm"
            onClick={() => setVisibleLimit((prev) => prev + 15)}
            rightIcon={<ChevronDown className="w-3.5 h-3.5" />}
          >
            Ver mais registos ({remainingCount} restantes)
          </Button>
        </div>
      )}
    </div>
  );
};
