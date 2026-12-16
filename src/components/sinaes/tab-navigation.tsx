'use client';

export type TabType = 'results' | 'enade2025' | 'evolution' | 'forecast';

interface TabNavigationProps {
  activeTab: TabType;
  onTabChange: (tab: TabType) => void;
}

const TABS: { id: TabType; label: string }[] = [
  { id: 'enade2025', label: 'ENADE 2025 - 2026' },
  { id: 'results', label: 'Ciclo 2021-2023' },
  { id: 'forecast', label: 'Previsão ENADE (2026-2028)' },
  { id: 'evolution', label: 'Evolução dos Conceitos' },
];

export function TabNavigation({ activeTab, onTabChange }: TabNavigationProps) {
  return (
    <nav className="abas no-scrollbar" aria-label="Seções do portal">
      {TABS.map((t) => (
        <button
          key={t.id}
          type="button"
          className={activeTab === t.id ? 'ativa' : undefined}
          aria-current={activeTab === t.id ? 'page' : undefined}
          onClick={() => onTabChange(t.id)}
        >
          {t.label}
        </button>
      ))}
    </nav>
  );
}
