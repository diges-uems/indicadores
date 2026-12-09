'use client';

import { convertToRange } from '@/lib/sinaes/converters';
import { statusColors, statusLabels } from '@/lib/sinaes/status-config';
import { fmt, ink } from '@/lib/sinaes/format';
import s from './ciclo-tab.module.css';

/** Par "conceito + valor" (caixa colorida com o número e o valor contínuo). */
export function ConceptPair({ faixa, valor, digits = 2 }: { faixa: number | null; valor: number | null; digits?: number }) {
  if (valor == null || faixa == null) return <span className={s.bpNone}>–</span>;
  return (
    <span className={s.bp}>
      <b style={{ background: statusColors[faixa], color: ink(faixa) }}>{faixa}</b>
      <i>{fmt(valor, digits)}</i>
    </span>
  );
}

/** Par com seta ▲ ▼ = em relação à média nacional (valor contínuo, 3 casas). */
export function CreateBadge({ v, nV }: { v: number | null; nV?: number | null }) {
  if (v == null) return <span className={s.bpNone}>–</span>;
  const r = convertToRange(v) ?? 1;
  const d = nV == null ? null : v - nV;
  const arrow =
    d == null ? null : d > 0 ? (
      <em className={s.up} aria-label="acima da média nacional">▲</em>
    ) : d < 0 ? (
      <em className={s.down} aria-label="abaixo da média nacional">▼</em>
    ) : (
      <em aria-label="igual à média nacional">=</em>
    );
  return (
    <span className={s.bp} title={`Média nacional: ${nV == null ? 'sem referência' : fmt(nV)}`}>
      <b style={{ background: statusColors[r], color: ink(r) }}>{r}</b>
      <i>
        {fmt(v, 3)}
        {arrow}
      </i>
    </span>
  );
}

/** Marcador de bolinha colorida + nome do status (sem selo). */
export function StatusDot({ faixa }: { faixa: number | null }) {
  if (faixa == null) return null;
  return (
    <span className={s.status}>
      <span className={s.dot} style={{ background: statusColors[faixa] }} aria-hidden />
      {statusLabels[faixa]}
    </span>
  );
}
