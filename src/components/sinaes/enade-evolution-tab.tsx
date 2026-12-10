'use client';

import { useMemo, useState } from 'react';
import {
  ANOS,
  EVOLUCAO_CONCEITOS,
  compCC,
  faixaCC,
  type Conceito,
  type CursoEvolucao,
  type Indicador,
  type Mapa,
} from '@/data/evolucao-conceitos';

const COL: Record<number, string> = { 1: '#DC2626', 2: '#F87171', 3: '#EAB308', 4: '#4ADE80', 5: '#16A34A' };
const NAME: Record<number, string> = { 1: 'Não atende', 2: 'Insuficiente', 3: 'Suficiente', 4: 'Bom', 5: 'Muito bom' };
const IND: Indicador[] = ['CC', 'CAIL', 'ENADE', 'CPC', 'IDD'];
const GRAUS = ['Licenciatura', 'Bacharelado', 'Tecnológico'];
const UNIDADES = [...new Set(EVOLUCAO_CONCEITOS.map((d) => d.u))].sort((a, b) => a.localeCompare(b, 'pt'));

const ink = (n: number) => (n === 3 || n === 4 ? '#0f172a' : '#fff');
const fmt = (n: number) => n.toFixed(2).replace('.', ',');
const norm = (s: string) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().trim();

function lastNum(o: Mapa, maxYear = Infinity) {
  const ys = Object.keys(o)
    .map(Number)
    .filter((y) => y <= maxYear && typeof o[y] === 'number')
    .sort((a, b) => a - b);
  const y = ys[ys.length - 1];
  return y ? { y, v: o[y] as number } : null;
}

function calcCC(d: CursoEvolucao) {
  const cc = lastNum(d.CC);
  const cail = cc && typeof d.CAIL[cc.y] === 'number' ? (d.CAIL[cc.y] as number) : null;
  const en = cc ? lastNum(d.ENADE, cc.y) : null;
  return { cc, cail, en, comp: cail != null && en ? compCC(cail, en.v) : null };
}

function Cell({ v }: { v: Conceito | undefined }) {
  if (v == null) return null;
  const base =
    'inline-flex items-center justify-center rounded-full font-extrabold tabular-nums';
  if (v === 'SC')
    return <span className={`${base} size-[18px] bg-slate-200 text-[7px] text-slate-500 sm:size-[26px] sm:text-[10px]`}>SC</span>;
  if (typeof v === 'number' && COL[v])
    return (
      <span
        className={`${base} size-[18px] text-[9px] sm:size-[26px] sm:text-xs`}
        style={{ background: COL[v], color: ink(v) }}
      >
        {v}
      </span>
    );
  if (typeof v === 'string' && v.length > 3)
    return (
      <span
        title={v}
        className="inline-block max-w-full rounded-full bg-slate-100 px-[3px] py-px text-center text-[8px] font-extrabold leading-tight text-slate-600 sm:px-2 sm:py-0.5 sm:text-[10.5px]"
      >
        <span className="hidden sm:inline">{v}</span>
        <span className="sm:hidden">Ext.</span>
      </span>
    );
  return (
    <span className="inline-block max-w-full rounded-full bg-slate-100 px-[3px] py-px text-center text-[8px] font-extrabold leading-tight text-slate-600 sm:px-2 sm:py-0.5 sm:text-[10.5px]">
      {v}
    </span>
  );
}

function FinalCC({ d }: { d: CursoEvolucao }) {
  const { cc, cail, en, comp } = calcCC(d);
  const card = 'bento-shadow rounded-[2rem] border border-slate-100 bg-white p-[18px] sm:p-6';
  const nome = 'block text-xs font-black uppercase tracking-[0.1em] text-slate-900';
  if (!cc)
    return (
      <div className={card}>
        <span className={nome}>Conceito do Curso</span>
        <p className="mt-3 text-[13px] text-slate-500">Sem CC numérico registrado.</p>
      </div>
    );
  const r = Math.min(5, Math.max(1, Math.round(cc.v)));
  return (
    <div className={card}>
      <span className={nome}>Conceito do Curso</span>
      <div className="mt-2.5 text-[38px] font-black leading-none tracking-[-0.05em] text-slate-900 sm:text-[54px]">
        {String(cc.v).replace('.', ',')}
      </div>
      <span className="mt-3 inline-flex items-center gap-[7px] text-[13px] font-bold text-slate-900">
        <span className="size-2.5 shrink-0 rounded-full" style={{ background: COL[r] }} />
        {NAME[r]}
      </span>
      <small className="mt-3 block text-[13px] tabular-nums text-slate-500">
        {comp != null && en
          ? `60% × CAIL ${cail} + 40% × ENADE ${en.v} (${en.y}) = ${fmt(comp)}, faixa do conceito ${faixaCC(comp)}`
          : `Avaliação de ${cc.y}. A composição (60% CAIL + 40% ENADE) aparece quando o CAIL for informado.`}
      </small>
    </div>
  );
}

function Curso({ d, ind }: { d: CursoEvolucao; ind: 'all' | Indicador }) {
  const anos = ANOS.filter((y) => IND.some((k) => d[k][y] != null));
  const w = `${(82 / anos.length).toFixed(3)}%`;
  const linhas = IND.filter((k) => ind === 'all' || k === ind);
  return (
    <section className="mt-[34px]">
      <h3 className="mb-1.5 text-[21px] font-black tracking-[-0.03em] text-slate-900 sm:text-[26px]">{d.c}</h3>
      <div className="mb-4 flex flex-wrap gap-x-[22px] gap-y-1.5 text-slate-500">
        <span><b className="font-bold text-slate-900">Grau:</b> {d.g}</span>
        <span><b className="font-bold text-slate-900">Unidade:</b> {d.u}</span>
      </div>
      <div className="grid gap-[18px] lg:grid-cols-[260px_1fr]">
        <FinalCC d={d} />
        <div className="bento-shadow min-w-0 rounded-[2rem] border border-slate-100 bg-white p-[18px] sm:p-6">
          <h4 className="mb-2.5 text-xs font-black uppercase tracking-[0.1em] text-slate-900">Conceitos por ano</h4>
          <table className="w-full table-fixed border-collapse text-[13px]">
            <colgroup>
              <col style={{ width: '18%' }} />
              {anos.map((y) => <col key={y} style={{ width: w }} />)}
            </colgroup>
            <thead>
              <tr>
                <th className="border-b border-slate-200 py-2 text-left text-[8px] font-extrabold uppercase text-slate-900 sm:px-3 sm:py-3.5 sm:text-xs sm:tracking-[0.06em]">Indicador</th>
                {anos.map((y) => (
                  <th key={y} className="border-b border-slate-200 px-px py-2 text-center text-[8px] font-extrabold tabular-nums text-slate-900 sm:py-3.5 sm:text-[10px]">{y}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {linhas.map((k) => (
                <tr key={k} data-indicator={k} className={k === 'CC' ? 'bg-[#f0f5ff]' : ''}>
                  <td className={`border-b border-slate-100 py-1.5 text-[9px] font-extrabold sm:px-3 sm:py-3 sm:text-xs sm:tracking-[0.06em] ${k === 'CC' ? 'font-black text-[#00338c]' : 'text-slate-500'}`}>{k}</td>
                  {anos.map((y) => (
                    <td key={y} className="border-b border-slate-100 px-px py-1.5 text-center align-middle sm:py-3">
                      <Cell v={d[k][y]} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

const field =
  'rounded-xl border border-[#dbe3ef] bg-white px-3 py-2 text-sm font-medium normal-case tracking-normal text-slate-900 w-full sm:w-auto sm:min-w-40';
const lbl = 'flex w-full flex-col gap-1 text-[11px] font-extrabold uppercase tracking-[0.08em] text-slate-500 sm:w-auto';

function toCsv(list: CursoEvolucao[], ind: 'all' | Indicador) {
  const q = (s: string) => (/[;"\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s);
  const rows: string[][] = [['Unidade', 'Curso', 'Grau', 'Indicador', ...ANOS.map(String)]];
  list.forEach((d) =>
    IND.filter((k) => ind === 'all' || k === ind).forEach((k) =>
      rows.push([d.u, d.c, d.g, k, ...ANOS.map((y) => (d[k][y] == null ? '' : String(d[k][y])))]),
    ),
  );
  return '﻿' + rows.map((r) => r.map(q).join(';')).join('\r\n');
}

export function EnadeEvolutionTab() {
  const [busca, setBusca] = useState('');
  const [unidade, setUnidade] = useState('');
  const [grau, setGrau] = useState('');
  const [ind, setInd] = useState<'all' | Indicador>('all');

  const lista = useMemo(() => {
    const q = norm(busca);
    return EVOLUCAO_CONCEITOS.filter(
      (d) => (!unidade || d.u === unidade) && (!grau || d.g === grau) && (!q || norm(d.c).includes(q)),
    );
  }, [busca, unidade, grau]);

  const limpar = () => {
    setBusca('');
    setUnidade('');
    setGrau('');
    setInd('all');
  };

  const exportar = () => {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([toCsv(lista, ind)], { type: 'text/csv;charset=utf-8' }));
    a.download = 'evolucao-conceito.csv';
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  };

  const card = 'bento-shadow rounded-[2rem] border border-slate-100 bg-white p-[18px] sm:p-6';
  const h3card = 'mb-2.5 text-xs font-black uppercase tracking-[0.1em] text-slate-900';
  const sec = 'mb-4 mt-[34px] text-lg font-black uppercase tracking-[-0.01em] text-[#00338c] sm:text-[22px]';

  return (
    <div className="mx-auto w-full max-w-[1180px] overflow-x-hidden px-4 pb-10 pt-5">
      <h2 className="mb-1.5 text-[26px] font-black tracking-[-0.03em] text-slate-900 sm:text-[34px]">Evolução dos Conceitos</h2>
      <div className="mb-4 flex flex-wrap gap-x-[22px] gap-y-1.5 text-slate-500">
        <span><b className="font-bold text-slate-900">Fonte:</b> Setor de Avaliação de Cursos de Graduação / INEP</span>
        <span><b className="font-bold text-slate-900">Conceitos:</b> escala de 1 a 5</span>
      </div>

      <h3 className={`${sec} !mt-1`}>Como ler</h3>
      <div className="grid gap-[18px] md:grid-cols-2">
        <div className={`${card} space-y-1.5 text-[15px] leading-[1.45]`}>
          <h4 className={h3card}>Entendendo os indicadores</h4>
          <p><b>CC:</b> Conceito do Curso.</p>
          <p><b>CAIL:</b> Conceito Final da Avaliação in loco.</p>
          <p><b>ENADE:</b> Exame Nacional de Desempenho dos Estudantes; avalia o desempenho dos concluintes em relação às Diretrizes Curriculares Nacionais, habilidades e competências.</p>
          <p><b>CPC:</b> Conceito Preliminar de Curso; combina ENADE, IDD, corpo docente (titulação e regime de trabalho) e percepção dos estudantes sobre o processo formativo.</p>
          <p><b>IDD:</b> Indicador de Diferença entre os Desempenhos Observado e Esperado; mede o valor agregado pelo curso, comparando o ENADE e o ENEM do mesmo estudante.</p>
        </div>
        <div className={card}>
          <h4 className={h3card}>Conceito do Curso (CC)</h4>
          <div className="mt-2.5 text-2xl font-black leading-[1.1] tracking-[-0.03em] sm:text-[32px]">60% CAIL + 40% ENADE</div>
          <p className="mt-2 text-[13px] text-slate-500">O resultado é enquadrado em faixas: 1 (abaixo de 1,945) · 2 (1,945 a 2,944) · 3 (2,945 a 3,944) · 4 (3,945 a 4,944) · 5 (a partir de 4,945).</p>
          <p className="mt-2 text-[13px] text-slate-500">Conforme o Instrumento de Avaliação: CAIL da avaliação mais recente e o último ENADE até o ano dessa avaliação. Um ENADE posterior só entra na próxima avaliação. Em avaliações anteriores ao Instrumento atual, o CC vem só da avaliação in loco.</p>
          <div className="mt-3 flex flex-wrap gap-x-3.5 gap-y-1.5 text-xs text-slate-500">
            {[1, 2, 3, 4, 5].map((n) => <Legenda key={n} c={COL[n]} t={`${n} ${NAME[n]}`} />)}
            <Legenda c="#e2e8f0" t="SC — sem conceito" />
            <Legenda c="#f1f5f9" t="Letra — avaliação antiga" />
          </div>
        </div>
      </div>

      <h3 className={sec}>Histórico por curso</h3>
      <div className={card}>
        <div className="flex flex-wrap items-end gap-x-[18px] gap-y-3">
          <label className={lbl}>Buscar curso
            <input type="search" value={busca} onChange={(e) => setBusca(e.target.value)} placeholder="Digite o nome do curso" autoComplete="off" className={field} />
          </label>
          <label className={lbl}>Unidade Universitária
            <select value={unidade} onChange={(e) => setUnidade(e.target.value)} className={field}>
              <option value="">Todas</option>
              {UNIDADES.map((u) => <option key={u}>{u}</option>)}
            </select>
          </label>
          <label className={lbl}>Grau
            <select value={grau} onChange={(e) => setGrau(e.target.value)} className={field}>
              <option value="">Todos</option>
              {GRAUS.map((g) => <option key={g}>{g}</option>)}
            </select>
          </label>
          <div className="flex flex-col gap-1">
            <span className="text-[11px] font-extrabold uppercase tracking-[0.08em] text-slate-500">Indicador</span>
            <div className="flex flex-wrap gap-1.5" role="group" aria-label="Indicador">
              {(['all', ...IND] as const).map((k) => (
                <button
                  key={k}
                  type="button"
                  aria-pressed={ind === k}
                  onClick={() => setInd(k)}
                  className={`rounded-full border px-3.5 py-2 text-xs font-extrabold uppercase tracking-[0.06em] ${ind === k ? 'border-[#00338c] bg-[#00338c] text-white' : 'border-[#dbe3ef] bg-white text-slate-500'}`}
                >
                  {k === 'all' ? 'Todos' : k}
                </button>
              ))}
            </div>
          </div>
          <button type="button" onClick={limpar} className="rounded-full border border-[#dbe3ef] px-4 py-2 text-xs font-extrabold uppercase tracking-[0.06em] text-[#00338c]">Limpar filtros</button>
          <button type="button" onClick={exportar} disabled={!lista.length} className="rounded-full border border-[#00338c] bg-[#00338c] px-4 py-2 text-xs font-extrabold uppercase tracking-[0.06em] text-white disabled:opacity-50">Exportar CSV</button>
        </div>
        <div className="mt-4 text-xs font-extrabold uppercase tracking-[0.08em] text-slate-500" aria-live="polite">
          Exibindo <b className="text-[#00338c]">{lista.length}</b> de {EVOLUCAO_CONCEITOS.length}
        </div>
      </div>

      {lista.length ? (
        lista.map((d) => <Curso key={`${d.u}-${d.c}-${d.g}`} d={d} ind={ind} />)
      ) : (
        <p className="mt-[26px] text-[13px] text-slate-500">Nenhum curso encontrado.</p>
      )}
    </div>
  );
}

function Legenda({ c, t }: { c: string; t: string }) {
  return (
    <span className="inline-flex items-center">
      <span className="mr-[5px] inline-block size-2.5 rounded-sm" style={{ background: c }} />
      {t}
    </span>
  );
}
