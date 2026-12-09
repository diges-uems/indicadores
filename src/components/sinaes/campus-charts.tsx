'use client';

import { useMemo } from 'react';
import { processCourseData } from '@/lib/sinaes/use-course-data';
import { convertToRange } from '@/lib/sinaes/converters';
import { fmt } from '@/lib/sinaes/format';
import { ExpandIcon } from './expand-icon';
import s from './ciclo-tab.module.css';

interface CampusChartsProps {
  onExpand?: () => void;
  maxYear?: number;
}

/** Barras horizontais (média 1–5 por unidade); usada no card e no modal. */
export function CampusBars({ maxYear = 2025 }: { maxYear?: number }) {
  const data = useMemo(() => {
    const m = new Map<string, { sum: number; n: number }>();
    processCourseData(maxYear, true).forEach((r) => {
      if (r.area.includes('extinto') || r.area.includes('extinção') || r.municipio === 'Amambai') return;
      const g = convertToRange(r.en);
      if (!g) return;
      const e = m.get(r.municipio) ?? { sum: 0, n: 0 };
      e.sum += g;
      e.n++;
      m.set(r.municipio, e);
    });
    return [...m].map(([k, v]) => ({ k, v: v.sum / v.n, n: v.n })).sort((a, b) => b.v - a.v);
  }, [maxYear]);

  return (
    <div>
      {data.map((o) => (
        <div className={s.hb} key={o.k}>
          <div className={s.n}>
            {o.k}
            <small>{o.n} cursos</small>
          </div>
          <div className={s.t}>
            <div style={{ width: `${(o.v / 5) * 100}%` }}>{fmt(o.v)}</div>
          </div>
        </div>
      ))}
    </div>
  );
}

export function CampusCharts({ onExpand, maxYear = 2025 }: CampusChartsProps) {
  return (
    <div className={`${s.card} ${onExpand ? s.comExp : ''}`}>
      {onExpand && (
        <button type="button" className={s.exp} onClick={onExpand} title="Ampliar seção" aria-label="Ampliar Qualidade por Unidade Universitária">
          <ExpandIcon />
        </button>
      )}
      <h3 className={s.cardH}>Qualidade por Unidade Universitária</h3>
      <div className={s.nota} style={{ margin: '-4px 0 8px' }}>
        Média institucional (1 a 5)
      </div>
      <CampusBars maxYear={maxYear} />
    </div>
  );
}
