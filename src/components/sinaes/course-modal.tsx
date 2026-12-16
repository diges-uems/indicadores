'use client';

import { useMemo, useState } from 'react';
import { createPortal } from 'react-dom';
import { Dialog, DialogContent, DialogTitle, DialogDescription, DialogClose } from '@/components/ui/dialog';
import { processCourseData, getCourseName, getCleanArea, type ProcessedCourseData } from '@/lib/sinaes/use-course-data';
import { nationalBenchmarks } from '@/data/national-benchmarks';
import { convertToRange } from '@/lib/sinaes/converters';
import { statusColors } from '@/lib/sinaes/status-config';
import { fmt, ink } from '@/lib/sinaes/format';
import { MODAL_CLASS } from './section-modal';
import { enade2025Data } from '@/data/enade-2025-data';
import s from './ciclo-tab.module.css';
import { RankingMs, temRankingMs } from './ranking-ms';
import { faixaDoCurso } from '@/lib/sinaes/faixa';

// Licenciaturas e Medicina, a partir de 2025 (NT 8/2026): proporção de concluintes no Básico ou acima, de 0 a 1
type Real25 = { valor: number; conceito: number; media?: number; acima?: number; participantes?: number } | null;
type Reais = Record<number, { valor: number; conceito: number }>;

// Proporções reais por edição (2025, e 2026 no Enamed); a última é a que aparece no card
function reaisDoCurso(codigo: string): { reais: Reais; ultimo: Real25 } {
  const e = enade2025Data.find(d => d.codigo === codigo);
  if (e?.percentualAcimaPadrao1 == null || e.conceito == null) return { reais: {}, ultimo: null };
  const ultimo = { valor: e.percentualAcimaPadrao1, conceito: e.conceito, media: e.mediaNacional, acima: e.concluinteAcimaBasico, participantes: e.concluintesParticipantes };
  const reais: Reais = { [e.edicao ?? 2025]: ultimo };
  if (e.anterior) reais[e.anterior.ano] = { valor: e.anterior.valor, conceito: e.anterior.conceito };
  return { reais, ultimo };
}

interface CourseModalProps {
  codigo: string | null;
  open: boolean;
  onClose: () => void;
}

function ComparisonCard({
  title,
  v,
  n,
  ciclo,
  real,
  padrao = 'Básico',
  faixa,
}: {
  title: string;
  v: number | null;
  n: number | null | undefined;
  ciclo?: boolean;
  real?: Real25;
  padrao?: string;
  /** Quanto falta para subir e margem antes de cair de conceito (ENADE 2025-2026) */
  faixa?: string[];
}) {
  if (real) {
    v = real.valor;
    n = real.media ?? null;
  }
  const max = real ? 1 : 5;
  if (v == null) {
    return <div className={`${s.cmp} ${s.nd}`}>{title} indisponível</div>;
  }
  const d = n != null ? v - n : 0;
  const pos = d >= 0;
  const f = real ? real.conceito : convertToRange(v) ?? 1;
  return (
    <div className={s.cmp}>
      <div className={s.top}>
        <div>
          <h4>{title}</h4>
          {ciclo && <span className={s.cic}>Ciclo 2021-2023</span>}
        </div>
        {n != null ? (
          <span className={`${s.dl} ${pos ? s.p : s.n}`}>
            {pos ? '↑' : '↓'} {fmt(Math.abs(d), real ? 3 : 2)} vs Nac.
          </span>
        ) : (
          <span className={`${s.dl} ${s.s}`}>{real ? 'Escala 0 a 1' : 'Sem referência'}</span>
        )}
      </div>
      <div className={s.mid}>
        <div>
          <small>{real ? 'Proporção' : 'Contínuo'}</small>
          <div className={s.big} title={real ? `Proporção de concluintes no ${padrao} ou acima` : 'Nota contínua'}>
            {fmt(v, 3)}
            <span>/ {real ? '1,0' : '5,0'}</span>
          </div>
        </div>
        <div>
          <small>Conceito</small>
          <div className={s.cqb} style={{ background: statusColors[f], color: ink(f) }}>
            {f}
          </div>
        </div>
      </div>
      <div className={s.bar}>
        <i style={{ width: `${(v / max) * 100}%`, background: statusColors[f] }} />
        {n != null && <u style={{ left: `${(n / max) * 100}%` }} />}
      </div>
      <div className={s.lab}>
        <span>{real && n == null ? `Concluintes no ${padrao} ou acima` : 'Este curso'}</span>
        {n != null && <span>Média Nac. ({fmt(n, real ? 3 : 2)})</span>}
      </div>
      {real?.acima != null && real.participantes != null && (
        <p className={s.part}>
          <b>{real.acima} de {real.participantes}</b> participantes {padrao === 'Básico' ? 'no nível Básico ou acima' : 'no nível Proficiente'}
        </p>
      )}
      {faixa && faixa.length > 0 && (
        <ul className={s.fx} aria-label="Distância para mudar de conceito">
          {faixa.map((l, i) => <li key={i}>{l}</li>)}
        </ul>
      )}
      {ciclo && <p className={s.pend}>Nota de 2025 ainda não divulgada pelo INEP.</p>}
    </div>
  );
}

const ANOS = [2021, 2022, 2023, 2025, 2026];

// Só os anos em que o curso tem alguma nota (ENADE, IDD ou CPC), para não exibir colunas vazias
function anosComDado(record: ProcessedCourseData, reais: Reais): number[] {
  const r = record as unknown as Record<string, unknown>;
  const anos = ANOS.filter(y => reais[y] != null || ['enade', 'idd', 'cpc'].some(p => r[`${p}${y}`] != null));
  return anos.length ? anos : ANOS;
}

function HistoricalRow({
  label,
  record,
  prefix,
  years,
  reais,
}: {
  label: string;
  record: ProcessedCourseData;
  prefix: string;
  years: number[];
  reais?: Reais;
}) {
  const values = years.map(y => (reais?.[y] ? reais[y].valor : (record as unknown as Record<string, unknown>)[`${prefix}${y}`] as number | undefined));

  return (
    <tr>
      <td>{label}</td>
      {values.map((v, i) => {
        const f = v == null ? null : reais?.[years[i]] ? reais[years[i]].conceito : convertToRange(v) ?? 1;
        return (
          <td key={i} className={years[i] >= 2025 ? s.sh : undefined}>
            {v != null && f != null && (
              <span className={s.tg} style={{ borderColor: statusColors[f] }} title={`Conceito ${f}`}>
                <b style={{ background: statusColors[f], color: ink(f) }}>{f}</b>
                <span>{fmt(v, 3)}</span>
              </span>
            )}
            {v == null && years[i] >= 2025 && prefix !== 'enade' && <span className={s.ag}>Aguardando INEP</span>}
          </td>
        );
      })}
    </tr>
  );
}


function formatNum(v: number | null | undefined): string {
  return v == null ? '-' : Number(v).toFixed(3).replace('.', ',');
}

const CONCEITO_LABEL: Record<number, string> = {
  1: '1 - Não atende',
  2: '2 - Insuficiente',
  3: '3 - Suficiente',
  4: '4 - Bom',
  5: '5 - Muito bom',
};

function formatConcept(v: number | null | undefined): string {
  if (v == null) return '-';
  return CONCEITO_LABEL[convertToRange(v) ?? 0] ?? '-';
}

function formatSit(v: number | null, n: number | null | undefined): string {
  if (v == null || n == null) return 'Sem Referência';
  const diff = v - n;
  if (diff >= 0) return `Acima da Média (↑ ${diff.toFixed(2).replace('.', ',')})`;
  return `Abaixo da Média (↓ ${Math.abs(diff).toFixed(2).replace('.', ',')})`;
}

function PrintHistoricalRow({
  label,
  record,
  prefix,
  years,
  reais,
}: {
  label: string;
  record: ProcessedCourseData;
  prefix: string;
  years: number[];
  reais?: Reais;
}) {
  const values = years.map(y => (reais?.[y] ? reais[y].valor : (record as unknown as Record<string, unknown>)[`${prefix}${y}`] as number | undefined));

  return (
    <tr className="border-b border-gray-100">
      <td className="p-3 text-left font-semibold">{label}</td>
      {values.map((v, idx) => (
        <td key={idx} className="p-2">
          {v == null ? <span className="text-gray-400">-</span> : formatNum(v)}
        </td>
      ))}
    </tr>
  );
}

export function CourseModal({ codigo, open, onClose }: CourseModalProps) {
  const allData = useMemo(() => processCourseData(), []);
  const record = useMemo(
    () => allData.find(x => x.codigo === codigo),
    [allData, codigo]
  );

  // Aba aberta guarda o código do curso, para voltar a "Indicadores" ao trocar de curso
  const [abaMs, setAbaMs] = useState<string | null>(null);

  if (!record) return null;
  const { reais, ultimo: real } = record.en != null && (record as unknown as Record<string, unknown>).enade2025 != null ? reaisDoCurso(record.codigo) : { reais: {} as Reais, ultimo: null };
  const anos = anosComDado(record, reais);
  const e25 = enade2025Data.find(d => d.codigo === record.codigo);
  const faixa = e25 ? faixaDoCurso(e25) : [];

  const ac = getCleanArea(record.area);
  const b = nationalBenchmarks[ac] || ({} as Record<string, number>);
  const cursoNome = getCourseName(record.area, record.codigo);
  const dataAtual = new Date().toLocaleDateString('pt-BR');

  const handlePrint = () => {
    const printArea = document.getElementById('printArea');
    if (printArea) {
      printArea.style.display = 'block';
      window.print();
      setTimeout(() => {
        printArea.style.display = 'none';
      }, 1000);
    }
  };

  return (
    <Dialog open={open} onOpenChange={(v) => !v && onClose()}>
      <DialogContent className={MODAL_CLASS} showCloseButton={false}>
        <div className={s.mbox}>
          <div className={s.mh}>
            <div>
              <span className={s.tag}>Cód: {codigo}</span>
              <DialogTitle asChild>
                <h2>{cursoNome}</h2>
              </DialogTitle>
              <DialogDescription asChild>
                <p>Unidade Universitária: {record.municipio}</p>
              </DialogDescription>
            </div>
            <div className={s.bt}>
              <button type="button" onClick={handlePrint} title="Gerar relatório em PDF">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                  <path d="M6 9V3h12v6M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2M6 14h12v7H6z" />
                </svg>
                <span className={s.tx}>Relatório PDF</span>
              </button>
              <DialogClose asChild>
                <button type="button" className={s.x} aria-label="Fechar">
                  &times;
                </button>
              </DialogClose>
            </div>
          </div>
          <div className={s.mb}>
            {temRankingMs(ac, record.codigo) && (
              <div className={s.abas} role="tablist">
                <button type="button" role="tab" aria-selected={abaMs !== codigo} className={abaMs !== codigo ? s.on : undefined} onClick={() => setAbaMs(null)}>Indicadores</button>
                <button type="button" role="tab" aria-selected={abaMs === codigo} className={abaMs === codigo ? s.on : undefined} onClick={() => setAbaMs(codigo)}>Comparativo MS</button>
              </div>
            )}
            {temRankingMs(ac, record.codigo) && abaMs === codigo ? (
              <RankingMs key={record.codigo} area={ac} codigo={record.codigo} />
            ) : (
            <>
            <h3 className={`${s.t}`}>Comparativo institucional vs. média nacional</h3>
            <div className={s.cmps}>
              <ComparisonCard title="ENADE" v={record.en} n={b.enade} real={real} padrao={ac === 'Medicina' ? 'Proficiente' : 'Básico'} faixa={faixa} />
              <ComparisonCard title="IDD" v={record.id} n={b.idd} ciclo />
              <ComparisonCard title="CPC" v={record.cp} n={b.cpc} ciclo />
            </div>
            <h3 className={`${s.t} ${s.cen}`}>Histórico detalhado</h3>
            <div className={s.hist}>
              <table>
                <thead>
                  <tr>
                    <th>Indicador</th>
                    {anos.map(y => <th key={y}>{String(y).slice(2)}</th>)}
                  </tr>
                </thead>
                <tbody>
                  <HistoricalRow label="ENADE" record={record} prefix="enade" years={anos} reais={reais} />
                  <HistoricalRow label="IDD" record={record} prefix="idd" years={anos} />
                  <HistoricalRow label="CPC" record={record} prefix="cpc" years={anos} />
                </tbody>
              </table>
            </div>
            <p className={s.metod}>As notas do ciclo 2021-2023 foram calculadas com metodologia diferente da usada a partir de 2025, por isso não devem ser comparadas diretamente.</p>
            </>
            )}
          </div>
        </div>
      </DialogContent>

      {/* Área de impressão: vai direto no <body>, porque o @media print esconde o #main-wrapper inteiro */}
      {typeof document !== 'undefined' && createPortal(
      <div id="printArea" style={{ display: 'none' }}>
        <div style={{ padding: '1.5cm', fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif", color: '#333', lineHeight: 1.5 }}>
          {/* Header */}
          <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
            <div style={{ marginBottom: '1rem', display: 'flex', justifyContent: 'center' }}>
              <img
                src="https://www.uems.br/anexos/imagens/conteudo/uems_imagens_2025-06-13_13-31-53.png"
                alt="Logo UEMS"
                style={{ height: '96px', margin: '0 auto' }}
              />
            </div>
            <h1 style={{ color: '#003366', fontSize: '1.25rem', fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: 'tight', margin: 0 }}>
              Divisão de Gestão do ENADE e Indicadores da Educação Superior
            </h1>
            <h2 style={{ fontSize: '1.125rem', fontWeight: 600, textTransform: 'uppercase', margin: '0.5rem 0' }}>
              Relatório de Monitoramento de Curso - SINAES
            </h2>
            <p style={{ fontSize: '0.875rem', color: '#6b7280' }}>
              Data de Emissão: {dataAtual}
            </p>
          </div>

          {/* 1. Identificação */}
          <section style={{ marginBottom: '2rem' }}>
            <h3 style={{ fontSize: '1rem', fontWeight: 'bold', borderBottom: '2px solid #f3f4f6', paddingBottom: '0.25rem', marginBottom: '0.75rem', textTransform: 'uppercase', letterSpacing: 'wide' }}>
              1. Identificação do Curso
            </h3>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '1rem', fontSize: '0.875rem' }}>
              <p><strong>Curso:</strong> {cursoNome}</p>
              <p><strong>Unidade Universitária:</strong> {record.municipio}</p>
              <p><strong>Código INEP:</strong> {codigo}</p>
            </div>
          </section>

          {/* 2. Resultados Consolidados */}
          <section style={{ marginBottom: '2rem' }}>
            <h3 style={{ fontSize: '1rem', fontWeight: 'bold', borderBottom: '2px solid #f3f4f6', paddingBottom: '0.25rem', marginBottom: '0.75rem', textTransform: 'uppercase', letterSpacing: 'wide' }}>
              2. Resultados Consolidados (Último Ciclo Avaliativo)
            </h3>
            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', textAlign: 'left', fontSize: '0.875rem', borderCollapse: 'collapse' }}>
                <thead>
                  <tr style={{ backgroundColor: '#003366', color: 'white', fontWeight: 600 }}>
                    <th style={{ padding: '0.75rem', borderBottom: '1px solid #1a365d' }}>Indicador</th>
                    <th style={{ padding: '0.75rem', textAlign: 'center', borderBottom: '1px solid #1a365d' }}>Nota Contínua</th>
                    <th style={{ padding: '0.75rem', borderBottom: '1px solid #1a365d' }}>Conceito Final</th>
                    <th style={{ padding: '0.75rem', textAlign: 'center', borderBottom: '1px solid #1a365d' }}>Média Nacional</th>
                    <th style={{ padding: '0.75rem', borderBottom: '1px solid #1a365d', textAlign: 'right' }}>Situação vs. Nacional</th>
                  </tr>
                </thead>
                <tbody>
                  <tr style={{ borderBottom: '1px solid #f3f4f6', backgroundColor: '#f9fafb' }}>
                    <td style={{ padding: '0.75rem', fontWeight: 600 }}>ENADE</td>
                    <td style={{ padding: '0.75rem', textAlign: 'center', fontFamily: 'monospace' }}>{real ? `${formatNum(real.valor)} (0 a 1)${real.acima != null ? ` · ${real.acima} de ${real.participantes} participantes` : ''}` : formatNum(record.en)}</td>
                    <td style={{ padding: '0.75rem', fontWeight: 600 }}>{real ? CONCEITO_LABEL[real.conceito] : formatConcept(record.en)}</td>
                    <td style={{ padding: '0.75rem', textAlign: 'center' }}>{real ? formatNum(real.media) : formatNum(b.enade)}</td>
                    <td style={{ padding: '0.75rem', textAlign: 'right' }}>{real ? formatSit(real.valor, real.media) : formatSit(record.en, b.enade)}</td>
                  </tr>
                  <tr style={{ borderBottom: '1px solid #f3f4f6' }}>
                    <td style={{ padding: '0.75rem', fontWeight: 600 }}>IDD <span style={{ fontWeight: 400, fontSize: '0.75rem', color: '#6b7280' }}>(ciclo 2021-2023)</span></td>
                    <td style={{ padding: '0.75rem', textAlign: 'center', fontFamily: 'monospace' }}>{formatNum(record.id)}</td>
                    <td style={{ padding: '0.75rem', fontWeight: 600 }}>{formatConcept(record.id)}</td>
                    <td style={{ padding: '0.75rem', textAlign: 'center' }}>{formatNum(b.idd)}</td>
                    <td style={{ padding: '0.75rem', textAlign: 'right' }}>{formatSit(record.id, b.idd)}</td>
                  </tr>
                  <tr style={{ borderBottom: '1px solid #f3f4f6', backgroundColor: '#f9fafb' }}>
                    <td style={{ padding: '0.75rem', fontWeight: 600 }}>CPC <span style={{ fontWeight: 400, fontSize: '0.75rem', color: '#6b7280' }}>(ciclo 2021-2023)</span></td>
                    <td style={{ padding: '0.75rem', textAlign: 'center', fontFamily: 'monospace' }}>{formatNum(record.cp)}</td>
                    <td style={{ padding: '0.75rem', fontWeight: 600 }}>{formatConcept(record.cp)}</td>
                    <td style={{ padding: '0.75rem', textAlign: 'center' }}>{formatNum(b.cpc)}</td>
                    <td style={{ padding: '0.75rem', textAlign: 'right' }}>{formatSit(record.cp, b.cpc)}</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          {/* 3. Composição das Notas */}
          <section style={{ marginBottom: '2rem', backgroundColor: '#f9fafb', padding: '1.25rem', borderRadius: '0.5rem', border: '1px solid #e5e7eb' }}>
            <h3 style={{ fontSize: '1rem', fontWeight: 'bold', marginBottom: '0.75rem', textTransform: 'uppercase', letterSpacing: 'wide' }}>
              3. Entendendo a Composição das Notas
            </h3>
            <p style={{ fontSize: '0.875rem', marginBottom: '1rem', color: '#4b5563', fontStyle: 'italic', textAlign: 'justify' }}>
              Para fins de diagnóstico e planejamento de ações da coordenação, detalhamos abaixo o que cada indicador mede e como o CPC é composto:
            </p>
            <ul style={{ fontSize: '0.875rem', listStyle: 'none', padding: 0 }}>
              <li style={{ marginBottom: '1rem' }}><strong>ENADE:</strong> Avalia o rendimento dos concluintes em relação aos conteúdos previstos nas diretrizes curriculares.</li>
              <li style={{ marginBottom: '1rem' }}>
                <strong>IDD (Indicador de Diferença entre Desempenhos):</strong> Mede o &quot;valor agregado&quot; pelo curso ao aluno.
                <div style={{ marginTop: '0.5rem', backgroundColor: '#eff6ff', padding: '0.75rem', borderLeft: '4px solid #1e40af', fontSize: '0.75rem', color: '#374151', borderRadius: '0 0.375rem 0.375rem 0' }}>
                  <strong>Exemplo Prático:</strong> Imagine que um aluno ingressou na UEMS com uma nota baixa no ENEM (indicando base escolar frágil). Se, ao se formar, este mesmo aluno obtiver uma nota alta no ENADE, o IDD será elevado. Isso prova que a <strong>UEMS agregou conhecimento</strong> e transformou a trajetória acadêmica do estudante.
                </div>
              </li>
              <li>
                <strong>Composição do CPC:</strong>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', marginTop: '0.5rem' }}>
                  <span style={{ backgroundColor: 'white', border: '1px solid #e5e7eb', padding: '0.25rem 0.75rem', borderRadius: '9999px', fontSize: '0.75rem' }}><strong>35%</strong> IDD</span>
                  <span style={{ backgroundColor: 'white', border: '1px solid #e5e7eb', padding: '0.25rem 0.75rem', borderRadius: '9999px', fontSize: '0.75rem' }}><strong>30%</strong> Corpo Docente</span>
                  <span style={{ backgroundColor: 'white', border: '1px solid #e5e7eb', padding: '0.25rem 0.75rem', borderRadius: '9999px', fontSize: '0.75rem' }}><strong>20%</strong> Nota ENADE</span>
                  <span style={{ backgroundColor: 'white', border: '1px solid #e5e7eb', padding: '0.25rem 0.75rem', borderRadius: '9999px', fontSize: '0.75rem' }}><strong>15%</strong> Questionário Estudante</span>
                </div>
              </li>
            </ul>
          </section>

          {/* 4. Histórico Detalhado */}
          <section style={{ marginBottom: '2rem' }}>
            <h3 style={{ fontSize: '1rem', fontWeight: 'bold', borderBottom: '2px solid #f3f4f6', paddingBottom: '0.25rem', marginBottom: '1rem', textTransform: 'uppercase', letterSpacing: 'wide' }}>
              4. Histórico Detalhado e Parâmetros de Avaliação
            </h3>
            <div style={{ marginBottom: '2rem' }}>
              <h4 style={{ fontSize: '0.75rem', fontWeight: 'bold', color: '#6b7280', marginBottom: '0.5rem', textTransform: 'uppercase', fontStyle: 'italic' }}>
                Evolução das Notas ({anos[0]}-{anos[anos.length - 1]})
              </h4>
              <div style={{ overflowX: 'auto' }}>
                <table style={{ width: '100%', textAlign: 'center', fontSize: '0.875rem', borderCollapse: 'collapse', border: '1px solid #e5e7eb' }}>
                  <thead>
                    <tr style={{ backgroundColor: '#f3f4f6' }}>
                      <th style={{ padding: '0.75rem', textAlign: 'left', borderBottom: '1px solid #d1d5db' }}>Indicador</th>
                      {anos.map(y => <th key={y} style={{ padding: '0.5rem', borderBottom: '1px solid #d1d5db' }}>{y}</th>)}
                    </tr>
                  </thead>
                  <tbody>
                    <PrintHistoricalRow label="ENADE" record={record} prefix="enade" years={anos} reais={reais} />
                    <tr style={{ borderBottom: '1px solid #f3f4f6', backgroundColor: '#f9fafb' }}>
                      <td style={{ padding: '0.75rem', textAlign: 'left', fontWeight: 600 }}>IDD</td>
                      {anos.map(y => {
                        const v = (record as unknown as Record<string, unknown>)[`idd${y}`] as number | undefined;
                        return <td key={y} style={{ padding: '0.5rem' }}>{v == null ? <span style={{ color: '#9ca3af' }}>{y >= 2025 ? 'Aguardando' : '-'}</span> : formatNum(v)}</td>;
                      })}
                    </tr>
                    <tr style={{ borderBottom: '1px solid #f3f4f6' }}>
                      <td style={{ padding: '0.75rem', textAlign: 'left', fontWeight: 600 }}>CPC</td>
                      {anos.map(y => {
                        const v = (record as unknown as Record<string, unknown>)[`cpc${y}`] as number | undefined;
                        return <td key={y} style={{ padding: '0.5rem' }}>{v == null ? <span style={{ color: '#9ca3af' }}>{y >= 2025 ? 'Aguardando' : '-'}</span> : formatNum(v)}</td>;
                      })}
                    </tr>
                  </tbody>
                </table>
              </div>
              <p style={{ marginTop: '0.5rem', fontSize: '0.75rem', color: '#6b7280', fontStyle: 'italic' }}>
                As notas do ciclo 2021-2023 foram calculadas com metodologia diferente da usada a partir de 2025, por isso não devem ser comparadas diretamente.
              </p>
            </div>

            {/* Legend */}
            <div style={{ width: '100%', marginTop: '1rem' }}>
              <h4 style={{ fontSize: '0.75rem', fontWeight: 'bold', color: '#6b7280', marginBottom: '0.5rem', textTransform: 'uppercase', fontStyle: 'italic' }}>
                Legenda Oficial (INEP)
              </h4>
              <table style={{ width: '100%', fontSize: '0.75rem', borderCollapse: 'collapse', border: '1px solid #e5e7eb' }}>
                <thead>
                  <tr style={{ backgroundColor: '#f9fafb', color: '#4b5563' }}>
                    <th style={{ padding: '0.5rem', borderBottom: '1px solid #e5e7eb', textAlign: 'left' }}>Conceito</th>
                    <th style={{ padding: '0.5rem', borderBottom: '1px solid #e5e7eb', textAlign: 'right' }}>Faixa de Nota Contínua{real ? ' (IDD, CPC)' : ''}</th>
                    {real && <th style={{ padding: '0.5rem', borderBottom: '1px solid #e5e7eb', textAlign: 'right' }}>Faixa de Proporção (ENADE {ac === 'Medicina' ? 'Enamed' : 'licenciaturas'})</th>}
                  </tr>
                </thead>
                <tbody style={{ color: '#374151' }}>
                  <tr>
                    <td style={{ padding: '0.5rem', borderBottom: '1px solid #e5e7eb' }}><span style={{ width: '8px', height: '8px', display: 'inline-block', backgroundColor: '#dc2626', marginRight: '0.5rem', borderRadius: '50%' }}></span>1 - Não atende</td>
                    <td style={{ padding: '0.5rem', borderBottom: '1px solid #e5e7eb', textAlign: 'right' }}>0 a 0,944</td>
                    {real && <td style={{ padding: '0.5rem', borderBottom: '1px solid #e5e7eb', textAlign: 'right' }}>0 a 0,399</td>}
                  </tr>
                  <tr>
                    <td style={{ padding: '0.5rem', borderBottom: '1px solid #e5e7eb' }}><span style={{ width: '8px', height: '8px', display: 'inline-block', backgroundColor: '#F87171', marginRight: '0.5rem', borderRadius: '50%' }}></span>2 - Insuficiente</td>
                    <td style={{ padding: '0.5rem', borderBottom: '1px solid #e5e7eb', textAlign: 'right' }}>0,945 a 1,944</td>
                    {real && <td style={{ padding: '0.5rem', borderBottom: '1px solid #e5e7eb', textAlign: 'right' }}>0,400 a 0,599</td>}
                  </tr>
                  <tr style={{ backgroundColor: '#f0fdf4', fontWeight: 600, color: '#166534' }}>
                    <td style={{ padding: '0.5rem', borderBottom: '1px solid #e5e7eb' }}><span style={{ width: '8px', height: '8px', display: 'inline-block', backgroundColor: '#eab308', marginRight: '0.5rem', borderRadius: '50%' }}></span>3 - Suficiente</td>
                    <td style={{ padding: '0.5rem', borderBottom: '1px solid #e5e7eb', textAlign: 'right' }}>1,945 a 2,944</td>
                    {real && <td style={{ padding: '0.5rem', borderBottom: '1px solid #e5e7eb', textAlign: 'right' }}>0,600 a 0,749</td>}
                  </tr>
                  <tr>
                    <td style={{ padding: '0.5rem', borderBottom: '1px solid #e5e7eb' }}><span style={{ width: '8px', height: '8px', display: 'inline-block', backgroundColor: '#4ADE80', marginRight: '0.5rem', borderRadius: '50%' }}></span>4 - Bom</td>
                    <td style={{ padding: '0.5rem', borderBottom: '1px solid #e5e7eb', textAlign: 'right' }}>2,945 a 3,944</td>
                    {real && <td style={{ padding: '0.5rem', borderBottom: '1px solid #e5e7eb', textAlign: 'right' }}>0,750 a 0,899</td>}
                  </tr>
                  <tr>
                    <td style={{ padding: '0.5rem', borderBottom: '1px solid #e5e7eb' }}><span style={{ width: '8px', height: '8px', display: 'inline-block', backgroundColor: '#16A34A', marginRight: '0.5rem', borderRadius: '50%' }}></span>5 - Muito bom</td>
                    <td style={{ padding: '0.5rem', borderBottom: '1px solid #e5e7eb', textAlign: 'right' }}>3,945 a 5,000</td>
                    {real && <td style={{ padding: '0.5rem', borderBottom: '1px solid #e5e7eb', textAlign: 'right' }}>0,900 a 1</td>}
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          {/* Footer */}
          <footer style={{ marginTop: '2rem', paddingTop: '1rem', borderTop: '1px solid #e5e7eb', textAlign: 'center' }}>
            <p style={{ fontSize: '0.625rem', color: '#9ca3af', fontStyle: 'italic' }}>
              Documento gerado automaticamente pelo Portal de Indicadores de Ensino (SINAES/UEMS) para fins estritamente institucionais.
            </p>
          </footer>
        </div>
      </div>,
      document.body
      )}
    </Dialog>
  );
}
