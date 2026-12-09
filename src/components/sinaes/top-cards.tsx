'use client';

import { useMemo } from 'react';
import { processCourseData, getCourseName } from '@/lib/sinaes/use-course-data';
import { convertToRange } from '@/lib/sinaes/converters';
import { statusColors, statusLabels, statusRanges } from '@/lib/sinaes/status-config';
import { fmt } from '@/lib/sinaes/format';
import { institutionalData } from '@/data/institutional-data';
import s from './ciclo-tab.module.css';

interface TopCardsProps {
  maxYear?: number;
}

function Indicador({ hero, nome, valor, sub }: { hero?: boolean; nome: string; valor: number; sub: string }) {
  const r = convertToRange(valor) ?? 1;
  return (
    <div className={`${s.card} ${s.ind} ${hero ? s.hero : s.st1}`}>
      <span className={s.nome}>{nome}</span>
      <div className={s.num}>{fmt(valor)}</div>
      <span className={s.badge}>
        <span className={s.dot} style={{ background: statusColors[r] }} aria-hidden />
        {statusLabels[r]}
      </span>
      <div className={s.barra} aria-hidden>
        <div className={s.fill} style={{ width: `${(valor / 5) * 100}%`, background: statusColors[r] }} />
      </div>
      <small>{sub}</small>
    </div>
  );
}

function FaixaCard({
  nome,
  lista,
  total,
  cor,
  rotulo,
}: {
  nome: string;
  lista: { curso: string; unidade: string }[];
  total: number;
  cor: number;
  rotulo: string;
}) {
  const pct = total > 0 ? Math.round((lista.length / total) * 100) : 0;
  const porCurso = new Map<string, Set<string>>();
  lista.forEach(({ curso, unidade }) => {
    if (!porCurso.has(curso)) porCurso.set(curso, new Set());
    porCurso.get(curso)!.add(unidade);
  });
  return (
    <div className={`${s.card} ${s.ind}`}>
      <span className={s.nome}>{nome}</span>
      <div className={s.num}>
        {lista.length} <small>cursos</small>
      </div>
      <span className={s.badge}>
        <span className={s.dot} style={{ background: statusColors[cor] }} aria-hidden />
        {pct}% dos cursos
      </span>
      <div className={s.barra} aria-hidden>
        <div className={s.fill} style={{ width: `${pct}%`, background: statusColors[cor] }} />
      </div>
      <small>
        {lista.length} de {total} cursos com CPC{rotulo}
      </small>
      <div className={s.chips}>
        {[...porCurso.keys()]
          .sort((a, b) => a.localeCompare(b, 'pt-BR'))
          .map((c) => (
            <span key={c} title={`Unidade Universitária: ${[...porCurso.get(c)!].join(', ')}`}>
              {c}
            </span>
          ))}
      </div>
    </div>
  );
}

export function TopCards({ maxYear = 2025 }: TopCardsProps) {
  const { destaque, criticos, total } = useMemo(() => {
    const all = processCourseData(maxYear, true);
    const mk = (r: (typeof all)[number]) => ({ curso: getCourseName(r.area, r.codigo), unidade: r.municipio });
    return {
      // UEMS não tem conceito 5: a faixa alta é apenas o conceito 4
      destaque: all.filter((r) => r.fn === 4).map(mk),
      criticos: all.filter((r) => r.fn != null && r.fn <= 2).map(mk),
      total: all.length,
    };
  }, [maxYear]);

  const I = institutionalData;
  const faixa = (v: number) => `Faixa ${statusRanges[convertToRange(v) ?? 1]}`;

  return (
    <>
      <div className={s.vi}>
        <Indicador hero nome="Índice Geral de Cursos (IGC)" valor={I.ig} sub={`Média oficial UEMS · ${faixa(I.ig).toLowerCase()}`} />
        <Indicador nome="ENADE" valor={I.enade} sub={faixa(I.enade)} />
        <Indicador nome="IDD" valor={I.idd} sub={faixa(I.idd)} />
        <Indicador nome="CPC" valor={I.cpc} sub={faixa(I.cpc)} />
      </div>
      <div className={`${s.grid} ${s.g2}`} style={{ marginTop: 18 }}>
        <FaixaCard nome="Conceito 4 CPC" lista={destaque} total={total} cor={4} rotulo=" (Bom)" />
        <FaixaCard nome="Conceitos 1 e 2 CPC" lista={criticos} total={total} cor={1} rotulo=" (Não atende / Insuficiente)" />
      </div>
    </>
  );
}
