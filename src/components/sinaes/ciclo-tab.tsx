'use client';

import { useState } from 'react';
import { TopCards } from './top-cards';
import { EnadePieChart } from './enade-pie-chart';
import { CampusCharts, CampusBars } from './campus-charts';
import { StateComparison, StateTable } from './state-comparison';
import { CourseTable } from './course-table';
import { CourseModal } from './course-modal';
import { SectionModal } from './section-modal';
import s from './ciclo-tab.module.css';

const MAX_YEAR = 2023;

type Secao = 'campus' | 'estado' | null;

/** Aba "Ciclo 2021-2023": monta a seção inteira, com seus próprios modais. Sem props. */
export function CicloTab() {
  const [curso, setCurso] = useState<string | null>(null);
  const [cursoAberto, setCursoAberto] = useState(false);
  const [secao, setSecao] = useState<Secao>(null);

  return (
    <div className={s.root}>
      <h2 className={s.h2}>Ciclo 2021-2023</h2>
      <div className={s.ident}>
        <span>
          <b>Fonte:</b> INEP/MEC
        </span>
        <span>
          <b>Ciclos:</b> 2021, 2022 e 2023
        </span>
        <span>
          <b>Escala:</b> conceitos de 1 a 5
        </span>
      </div>

      <h3 className={`${s.sec} ${s.first}`}>Visão institucional</h3>
      <TopCards maxYear={MAX_YEAR} />

      <h3 className={s.sec}>Desempenho ENADE</h3>
      <EnadePieChart maxYear={MAX_YEAR} />

      <h3 className={s.sec}>Unidades e comparativo estadual</h3>
      <div className={`${s.grid} ${s.g2}`}>
        <CampusCharts maxYear={MAX_YEAR} onExpand={() => setSecao('campus')} />
        <StateComparison onExpand={() => setSecao('estado')} />
      </div>

      <h3 className={s.sec}>Monitoramento de cursos</h3>
      <CourseTable
        maxYear={MAX_YEAR}
        onCourseClick={(c) => {
          setCurso(c);
          setCursoAberto(true);
        }}
      />

      <CourseModal codigo={curso} open={cursoAberto} onClose={() => setCursoAberto(false)} />

      <SectionModal
        open={secao === 'campus'}
        onClose={() => setSecao(null)}
        title="Qualidade por Unidade Universitária"
        subtitle="Média institucional (1 a 5)"
        badgeText="CAMPUS"
      >
        <CampusBars maxYear={MAX_YEAR} />
      </SectionModal>
      <SectionModal
        open={secao === 'estado'}
        onClose={() => setSecao(null)}
        title="Comparativo Estadual"
        subtitle="IES públicas de MS"
        badgeText="COMPARATIVO"
      >
        <div className={s.est}>
          <StateTable />
        </div>
      </SectionModal>
    </div>
  );
}
