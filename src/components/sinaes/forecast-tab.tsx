'use client';

import { useMemo, useRef, useState, type KeyboardEvent, type ReactNode } from 'react';
import { forecastData } from '@/data/forecast-data';
import { enade2026 } from '@/data/enade-2026-data';
import styles from './forecast-tab.module.css';

const norm = (s: string) =>
  s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().trim();
const cmp = (a: string, b: string) => a.localeCompare(b, 'pt-BR');
const uniq = (a: string[]) => [...new Set(a)].sort(cmp);

const TABS = [
  { ano: 2026, ciclo: 'Ano II', cor: 'bg-blue-100 text-blue-950', rotulo: 'Realizado · aguardando resultado' },
  { ano: 2027, ciclo: 'Ano III', cor: 'bg-emerald-100 text-emerald-950', rotulo: 'Agrárias, Saúde e Serviços' },
  { ano: 2028, ciclo: 'Ano I', cor: 'bg-amber-100 text-amber-950', rotulo: 'Sociais Aplicadas e Humanas' },
] as const;

type Dir = 1 | -1;
type Sort = { col: string; dir: Dir };

const cardCls = 'bg-white rounded-[2rem] border border-slate-100 bento-shadow p-6 min-w-0';
const labelCls = 'text-xs font-black uppercase tracking-widest text-slate-950';
const fieldCls =
  'rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm font-medium normal-case tracking-normal text-slate-950 w-full sm:w-auto sm:min-w-[160px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600';

function Kpi({ titulo, children }: { titulo: string; children: ReactNode }) {
  return (
    <div className={cardCls}>
      <span className={labelCls}>{titulo}</span>
      {children}
    </div>
  );
}

function Big({ n, un, nota }: { n: string | number; un: string; nota: string }) {
  return (
    <>
      <div className="mt-2.5 text-4xl sm:text-5xl font-black tracking-tighter leading-none text-slate-950">
        {n} <small className="text-xs font-extrabold uppercase tracking-wider text-slate-500">{un}</small>
      </div>
      <small className="block mt-2 text-slate-500 text-sm">{nota}</small>
    </>
  );
}

function Breakdown({ rows }: { rows: [string, number][] }) {
  return (
    <div className="mt-3 flex flex-col gap-1.5">
      {rows.map(([k, v]) => (
        <div
          key={k}
          className="flex items-baseline justify-between gap-3 border-b border-slate-100 pb-1 text-sm font-bold last:border-b-0"
        >
          {k}
          <b className="text-xl font-black tabular-nums">{v}</b>
        </div>
      ))}
    </div>
  );
}

function Th({
  col, sort, onSort, className = '', children,
}: {
  col: string;
  sort: Sort;
  onSort: (c: string) => void;
  className?: string;
  children: ReactNode;
}) {
  const on = sort.col === col;
  return (
    <th
      scope="col"
      aria-sort={on ? (sort.dir > 0 ? 'ascending' : 'descending') : 'none'}
      className={`px-2 sm:px-3 py-3.5 text-[9px] sm:text-xs font-extrabold uppercase tracking-wide sm:tracking-wider ${className}`}
    >
      <button type="button" onClick={() => onSort(col)} className="inline-flex items-center gap-1 uppercase hover:text-[#00338c]">
        {children} <span aria-hidden>{on ? (sort.dir > 0 ? '↑' : '↓') : '↕'}</span>
      </button>
    </th>
  );
}

/** Busca sem acento, filtros por select, ordenação e limpar, compartilhados pelos painéis. */
function useTable<T extends { curso: string }>(rows: T[], firstSort = 'curso') {
  const [q, setQ] = useState('');
  const [sel, setSel] = useState<Record<string, string>>({});
  const [sort, setSort] = useState<Sort>({ col: firstSort, dir: 1 });
  const list = useMemo(() => {
    const nq = norm(q);
    const get = (r: T, k: string) => (r as Record<string, unknown>)[k];
    const out = rows.filter(
      (r) =>
        (!nq || norm(r.curso).includes(nq)) &&
        Object.entries(sel).every(([k, v]) => !v || get(r, k) === v),
    );
    return out.sort((a, b) => {
      const x = get(a, sort.col);
      const y = get(b, sort.col);
      let r = typeof x === 'number' ? x - (y as number) : cmp(String(x), String(y));
      r ||= cmp(a.curso, b.curso) || cmp(String(get(a, 'unidade')), String(get(b, 'unidade')));
      return sort.dir * r;
    });
  }, [rows, q, sel, sort]);
  return {
    q, setQ, sel, sort, list,
    setSel: (k: string, v: string) => setSel((s) => ({ ...s, [k]: v })),
    onSort: (c: string) => setSort((s) => (s.col === c ? { col: c, dir: (-s.dir) as Dir } : { col: c, dir: 1 })),
    clear: () => { setQ(''); setSel({}); },
  };
}

type Field = { label: string; all: string; value: string; options: string[]; set: (v: string) => void };

function Filters({ q, setQ, fields, clear }: { q: string; setQ: (v: string) => void; fields: Field[]; clear: () => void }) {
  const lab = `flex flex-col gap-1 w-full sm:w-auto ${labelCls} !text-slate-500 !text-[11px]`;
  return (
    <div className="flex flex-wrap items-end gap-x-4 gap-y-3">
      <label className={lab}>
        Buscar curso
        <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Digite o nome do curso" autoComplete="off" className={fieldCls} />
      </label>
      {fields.map((f) => (
        <label key={f.label} className={lab}>
          {f.label}
          <select value={f.value} onChange={(e) => f.set(e.target.value)} className={fieldCls}>
            <option value="">{f.all}</option>
            {f.options.map((o) => <option key={o}>{o}</option>)}
          </select>
        </label>
      ))}
      <button
        type="button"
        onClick={clear}
        className="rounded-full border border-slate-200 px-4 py-2 text-xs font-extrabold uppercase tracking-wider text-[#00338c] hover:bg-slate-50"
      >
        Limpar filtros
      </button>
    </div>
  );
}

const Counter = ({ n, total }: { n: number; total: number }) => (
  <div className="mt-4 mb-1 text-xs font-extrabold uppercase tracking-widest text-slate-500" aria-live="polite">
    Exibindo <b className="text-[#00338c]">{n}</b> de {total}
  </div>
);

const Empty = ({ cols }: { cols: number }) => (
  <tr><td colSpan={cols} className="px-3 py-3 text-slate-500">Nenhum curso encontrado.</td></tr>
);

const td = 'px-2 sm:px-3 py-3 align-middle border-b border-slate-100 break-words';
const mobSub = 'mt-0.5 block text-[10px] font-bold tracking-wide text-slate-500 md:hidden';

function Panel2026() {
  const rows = enade2026;
  const t = useTable(rows);
  const insc = rows.reduce((s, e) => s + e.inscritos, 0);
  const grau = (g: string) => rows.filter((e) => e.grau === g).length;
  return (
    <>
      <div className="grid gap-[18px] grid-cols-1 md:grid-cols-3">
        <Kpi titulo="Cursos participantes"><Big n={rows.length} un="cursos" nota="Aguardando resultado INEP" /></Kpi>
        <Kpi titulo="Estudantes inscritos"><Big n={insc.toLocaleString('pt-BR')} un="estudantes" nota="Soma dos inscritos informados" /></Kpi>
        <Kpi titulo="Por grau">
          <Breakdown rows={[['Licenciatura', grau('Licenciatura')], ['Bacharelado', grau('Bacharelado')], ['Tecnológico', grau('Tecnológico')]]} />
        </Kpi>
      </div>
      <div className={`${cardCls} mt-[18px]`}>
        <Filters
          q={t.q} setQ={t.setQ} clear={t.clear}
          fields={[
            { label: 'Unidade Universitária', all: 'Todas', value: t.sel.unidade ?? '', options: uniq(rows.map((r) => r.unidade)), set: (v) => t.setSel('unidade', v) },
            { label: 'Grau', all: 'Todos', value: t.sel.grau ?? '', options: uniq(rows.map((r) => r.grau)), set: (v) => t.setSel('grau', v) },
          ]}
        />
        <Counter n={t.list.length} total={rows.length} />
        <table className="w-full table-fixed border-collapse text-[13px]">
          <thead>
            <tr className="border-b border-slate-200 text-left">
              <Th col="curso" sort={t.sort} onSort={t.onSort} className="w-[70%] md:w-[40%]">Curso</Th>
              <Th col="unidade" sort={t.sort} onSort={t.onSort} className="hidden md:table-cell w-[22%]">Unidade</Th>
              <Th col="grau" sort={t.sort} onSort={t.onSort} className="hidden md:table-cell w-[20%]">Grau</Th>
              <Th col="inscritos" sort={t.sort} onSort={t.onSort} className="w-[30%] md:w-[18%] !text-right">Inscritos</Th>
            </tr>
          </thead>
          <tbody>
            {t.list.length ? t.list.map((e) => (
              <tr key={e.codigo + e.curso} className="hover:bg-slate-50 transition-colors">
                <td className={td}>
                  <b className="font-extrabold text-[#00338c]">{e.curso}</b>
                  {e.ead && <span className="mt-0.5 block text-[10px] font-bold uppercase tracking-wider text-slate-500">EaD · em extinção</span>}
                  <span className={mobSub}>{e.unidade} · {e.grau}</span>
                </td>
                <td className={`${td} hidden md:table-cell text-xs font-extrabold uppercase`}>{e.unidade}</td>
                <td className={`${td} hidden md:table-cell`}>{e.grau}</td>
                <td className={`${td} text-right text-sm font-black tabular-nums`}>{e.inscritos}</td>
              </tr>
            )) : <Empty cols={4} />}
          </tbody>
        </table>
      </div>
    </>
  );
}

function PanelForecast({ ano }: { ano: 2027 | 2028 }) {
  const rows = useMemo(
    () => forecastData.filter((f) => f.ano === ano).map((f) => ({ curso: f.curso, unidade: f.campus, area: f.area })),
    [ano],
  );
  const t = useTable(rows);
  const unidades = useMemo(() => uniq(rows.map((r) => r.unidade)), [rows]);
  const areas = useMemo(() => {
    const m: Record<string, number> = {};
    rows.forEach((r) => (m[r.area] = (m[r.area] ?? 0) + 1));
    return Object.entries(m).sort((a, b) => b[1] - a[1] || cmp(a[0], b[0]));
  }, [rows]);
  return (
    <>
      <div className="grid gap-[18px] grid-cols-1 md:grid-cols-3">
        <Kpi titulo="Cursos previstos"><Big n={rows.length} un="cursos" nota="Planejamento institucional" /></Kpi>
        <Kpi titulo="Unidades universitárias envolvidas"><Big n={unidades.length} un="unidades" nota="Unidades distintas" /></Kpi>
        <Kpi titulo="Por área (CineBrasil)"><Breakdown rows={areas} /></Kpi>
      </div>
      <div className={`${cardCls} mt-[18px]`}>
        <Filters
          q={t.q} setQ={t.setQ} clear={t.clear}
          fields={[{ label: 'Unidade Universitária', all: 'Todas', value: t.sel.unidade ?? '', options: unidades, set: (v) => t.setSel('unidade', v) }]}
        />
        <Counter n={t.list.length} total={rows.length} />
        <table className="w-full table-fixed border-collapse text-[13px]">
          <thead>
            <tr className="border-b border-slate-200 text-left">
              <Th col="curso" sort={t.sort} onSort={t.onSort} className="w-[45%] md:w-[30%]">Curso</Th>
              <Th col="unidade" sort={t.sort} onSort={t.onSort} className="hidden md:table-cell w-[20%]">Unidade</Th>
              <Th col="area" sort={t.sort} onSort={t.onSort} className="w-[55%] md:w-[50%]">Área (CineBrasil)</Th>
            </tr>
          </thead>
          <tbody>
            {t.list.length ? t.list.map((f) => (
              <tr key={f.curso + f.unidade} className="hover:bg-slate-50 transition-colors">
                <td className={td}>
                  <b className="font-extrabold text-[#00338c]">{f.curso}</b>
                  <span className={mobSub}>{f.unidade}</span>
                </td>
                <td className={`${td} hidden md:table-cell text-xs font-extrabold uppercase`}>{f.unidade}</td>
                <td className={td}>{f.area}</td>
              </tr>
            )) : <Empty cols={3} />}
          </tbody>
        </table>
        <p className="mt-2 text-[13px] text-slate-500">Licenciaturas e Medicina são avaliadas anualmente.</p>
      </div>
    </>
  );
}

export function ForecastTab() {
  const [ativo, setAtivo] = useState<number>(2026);
  const refs = useRef<Record<number, HTMLButtonElement | null>>({});

  const onKey = (e: KeyboardEvent, i: number) => {
    const k = ({ ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: TABS.length - 1 } as Record<string, number>)[e.key];
    if (k === undefined) return;
    e.preventDefault();
    const next = TABS[(k + TABS.length) % TABS.length].ano;
    setAtivo(next);
    refs.current[next]?.focus();
  };

  return (
    <div className="animate-fade-in">
      <h2 className="text-3xl md:text-4xl font-black tracking-tight text-slate-950">Previsão ENADE (2026-2028)</h2>
      <div className="mt-1.5 mb-4 flex flex-wrap gap-x-6 gap-y-1.5 text-slate-500">
        <span><b className="font-bold text-slate-950">Fonte:</b> INEP / planejamento institucional</span>
        <span><b className="font-bold text-slate-950">Conceitos:</b> padronizados (notas inteiras)</span>
      </div>

      <div role="tablist" aria-label="Ano do ENADE" className="mt-3.5 mb-[18px] flex gap-1.5 sm:gap-2">
        {TABS.map((t, i) => {
          const on = t.ano === ativo;
          return (
            <button
              key={t.ano}
              ref={(el) => { refs.current[t.ano] = el; }}
              type="button"
              role="tab"
              id={`tab-prev-${t.ano}`}
              aria-selected={on}
              aria-controls={`panel-prev-${t.ano}`}
              tabIndex={on ? 0 : -1}
              onClick={() => setAtivo(t.ano)}
              onKeyDown={(e) => onKey(e, i)}
              className={`flex flex-1 sm:flex-none min-w-0 sm:min-w-[170px] flex-col items-start gap-0.5 rounded-[14px] border px-2.5 sm:px-[18px] py-2 sm:py-2.5 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 ${
                on ? 'border-[#00338c] bg-[#00338c] text-white' : 'border-slate-200 bg-white text-slate-950 hover:border-slate-300'
              }`}
            >
              <b className="flex items-center gap-2 text-[17px] sm:text-xl font-black tracking-tight leading-tight">
                {t.ano}{' '}
                <i className={`rounded-md px-2 py-[3px] text-[10.5px] font-black not-italic uppercase tracking-wider leading-tight ${t.cor}`}>{t.ciclo}</i>
              </b>
              <span className={`text-[10px] sm:text-[11px] font-semibold leading-tight ${on ? 'text-blue-100' : 'text-slate-500'}`}>{t.rotulo}</span>
            </button>
          );
        })}
      </div>

      {/* painéis montados o tempo todo: cada um preserva seu estado de filtros */}
      {TABS.map((t) => (
        <div
          key={t.ano}
          role="tabpanel"
          id={`panel-prev-${t.ano}`}
          aria-labelledby={`tab-prev-${t.ano}`}
          hidden={t.ano !== ativo}
          className={styles.panel}
        >
          {t.ano === 2026 ? <Panel2026 /> : <PanelForecast ano={t.ano} />}
        </div>
      ))}
    </div>
  );
}
