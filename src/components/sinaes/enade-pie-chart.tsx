'use client';

import { useMemo } from 'react';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from 'recharts';
import { processCourseData } from '@/lib/sinaes/use-course-data';
import { convertToRange } from '@/lib/sinaes/converters';
import { statusColors, statusLabels, statusRanges } from '@/lib/sinaes/status-config';
import { ink } from '@/lib/sinaes/format';
import { usePrefersReducedMotion } from '@/lib/sinaes/use-reduced-motion';
import s from './ciclo-tab.module.css';

interface EnadePieChartProps {
  maxYear?: number;
}

const CONCEITOS = [1, 2, 3, 4, 5];

export function EnadePieChart({ maxYear = 2025 }: EnadePieChartProps) {
  const reduce = usePrefersReducedMotion();
  const { counts, total } = useMemo(() => {
    const c: Record<number, number> = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };
    let t = 0;
    processCourseData(maxYear, true).forEach((r) => {
      if (r.area.includes('extinto') || r.area.includes('extinção')) return;
      const g = convertToRange(r.en);
      if (g) {
        c[g]++;
        t++;
      }
    });
    return { counts: c, total: t };
  }, [maxYear]);

  const chartData = CONCEITOS.map((i) => ({ name: statusLabels[i], value: counts[i], concept: i }));
  const pct = (n: number) => (total > 0 ? Math.round((n / total) * 100) : 0);

  return (
    <div className={`${s.card} ${s.enade}`}>
      <div>
        <p className={s.desc}>Distribuição percentual dos conceitos oficiais obtidos pelos cursos na prova do ENADE.</p>
        <div className={s.dist}>
          {[5, 4, 3, 2, 1].map((i) => (
            <div key={i}>
              <span className={s.l}>
                <b style={{ background: statusColors[i], color: ink(i) }}>{i}</b>
                <span>
                  {statusLabels[i]}
                  <small>{statusRanges[i]}</small>
                </span>
              </span>
              <span className={s.r}>
                {pct(counts[i])}%<small>{counts[i]} cursos</small>
              </span>
            </div>
          ))}
        </div>
      </div>
      <div className={s.chart} role="img" aria-label="Gráfico de pizza dos conceitos ENADE; os valores estão na lista ao lado">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={chartData}
              dataKey="value"
              nameKey="name"
              cx="50%"
              cy="50%"
              outerRadius="85%"
              stroke="#fff"
              strokeWidth={3}
              isAnimationActive={!reduce}
            >
              {chartData.map((d) => (
                <Cell key={d.concept} fill={statusColors[d.concept]} />
              ))}
            </Pie>
            <Tooltip
              formatter={(v, n) => [`${pct(Number(v))}% dos cursos (${v})`, String(n)]}
              separator=": "
            />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
