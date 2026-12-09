'use client';

import { useState } from 'react';
import { Header } from '@/components/sinaes/header';
import { TabNavigation, type TabType } from '@/components/sinaes/tab-navigation';
import { CicloTab } from '@/components/sinaes/ciclo-tab';
import { Enade2025Tab } from '@/components/sinaes/enade-2025-tab';
import { ForecastTab } from '@/components/sinaes/forecast-tab';
import { EnadeEvolutionTab } from '@/components/sinaes/enade-evolution-tab';

export default function Home() {
  const [activeTab, setActiveTab] = useState<TabType>('enade2025');

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      {/* Background texture */}
      <div className="fixed-bg-texture" />

      <div id="main-wrapper" className="min-h-full w-full transition-all duration-500 flex-1">
        <Header />
        <TabNavigation activeTab={activeTab} onTabChange={setActiveTab} />

        <main className="max-w-[1180px] mx-auto px-4 pt-5 pb-10" role="tabpanel" key={activeTab}>
          {activeTab === 'results' && <CicloTab />}

          {/* ENADE 2025 Tab */}
          {activeTab === 'enade2025' && <Enade2025Tab />}

          {/* ENADE Evolution Tab */}
          {activeTab === 'evolution' && <EnadeEvolutionTab />}

          {/* Forecast Tab */}
          {activeTab === 'forecast' && <ForecastTab />}
        </main>

        {/* Footer */}
        <footer className="max-w-[1180px] mx-auto px-4 py-8 mt-10 border-t border-gray-200">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-[#00338C] flex items-center justify-center text-white font-black text-sm">
                U
              </div>
              <p className="text-sm text-slate-500 font-medium">
                Portal de Indicadores de Ensino — UEMS
              </p>
            </div>
            <p className="text-xs text-slate-400">
              Dados oficiais INEP/MEC • Última atualização: 2025
            </p>
          </div>
        </footer>
      </div>

    </div>
  );
}
