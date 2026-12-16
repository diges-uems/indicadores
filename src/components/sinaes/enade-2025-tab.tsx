'use client';

import { useMemo, useState, type CSSProperties } from 'react';
import { enade2025Data, type Enade2025Entry } from '@/data/enade-2025-data';
import { grauMap } from '@/data/grau-map';
import { CourseModal } from './course-modal';
import { statusColors, statusLabels } from '@/lib/sinaes/status-config';

// Conceito do ciclo anterior (último ENADE antes de 2025: enade2021; Medicina: enade2023; bacharelados: enade2022),
// nota contínua convertida pelas faixas de statusRanges. Cursos fora do mapa não tinham conceito anterior.
const PREV: Record<string, number> = {"45701":2,"45703":2,"45713":2,"45715":2,"50933":3,"50935":4,"51044":2,"68265":1,"68313":2,"89018":2,"89022":1,"89024":2,"89029":2,"105780":2,"105928":3,"113050":1,"113052":4,"113054":2,"113056":3,"113058":3,"123588":3,"150104":3,"150105":2,"150106":3,"1313341":4,"17762":3,"17766":4,"68315":4,"68319":2,"95708":3,"113045":3,"113047":2};

const CONC = [5, 4, 3, 2, 1];
const ink = (n: number) => (n === 3 || n === 4 ? '#0f172a' : '#fff');
const fmt = (n: number, d = 1) => n.toFixed(d).replace('.', ',');
const norm = (s: string) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().trim();
const cname = (d: Enade2025Entry) => d.area + (grauMap[d.codigo] ? ` (${grauMap[d.codigo]})` : '');
// Texto legível sobre fundo claro para cada conceito (o amarelo puro some no branco)
const txtConceito: Record<number, string> = { 1: '#DC2626', 2: '#dc4c4c', 3: '#a16207', 4: '#15803d', 5: '#16A34A' };

// Valor contínuo que define o conceito (INEP): % no Básico ou acima (licenciaturas e Medicina,
// 0 a 1) ou conceito contínuo (bacharelados, 0 a 5). `pos` normaliza para 0-1 (ordenação).
// Cortes de faixa do INEP: proporção no Básico (NT 8/2026) e conceito contínuo dos bacharelados
const CORTES_PROP = [0, 0.4, 0.6, 0.75, 0.9];
const CORTES_CONT = [0, 0.945, 1.945, 2.945, 3.945];
const r3 = (n: number) => Math.round(n * 1000) / 1000;
const alunos = (n: number) => `${n} aluno${n === 1 ? '' : 's'}`;

// Quanto falta para subir e quanta margem há antes de descer de faixa
function distanciaFaixa(d: Enade2025Entry): string[] {
  const c = d.conceito;
  if (c == null) return [];
  const linhas: string[] = [];
  if (d.percentualAcimaPadrao1 != null && d.concluinteAcimaBasico != null && d.concluintesParticipantes > 0) {
    // Licenciaturas e Medicina: proporção arredondada em 3 casas (NT 8/2026, item 7.4)
    const P = d.concluintesParticipantes, A = d.concluinteAcimaBasico;
    const minimo = (corte: number) => { let k = 0; while (k <= P && r3(k / P) < corte) k++; return k; };
    if (c < 5) {
      const k = minimo(CORTES_PROP[c]);
      linhas.push(`Para subir ao conceito ${c + 1} (${fmt(CORTES_PROP[c], 3)}): mais ${alunos(k - A)} no Básico (${k} de ${P}).`);
    } else linhas.push('Já está na faixa máxima.');
    if (c > 1) {
      const k = minimo(CORTES_PROP[c - 1]);
      linhas.push(`Para cair ao conceito ${c - 1}: ${alunos(A - k + 1)} a menos no Básico (abaixo de ${fmt(CORTES_PROP[c - 1], 3)}).`);
    } else linhas.push('Já está na faixa mínima.');
  } else if (d.conceitoContinuo != null) {
    // Bacharelados e tecnológicos: distância em pontos do conceito contínuo
    const v = d.conceitoContinuo;
    if (c < 5) linhas.push(`Para subir ao conceito ${c + 1}: mais ${fmt(CORTES_CONT[c] - v, 3)} ponto (corte ${fmt(CORTES_CONT[c], 3)}).`);
    else linhas.push('Já está na faixa máxima.');
    if (c > 1) linhas.push(`Margem antes de cair ao conceito ${c - 1}: ${fmt(v - CORTES_CONT[c - 1], 3)} ponto (corte ${fmt(CORTES_CONT[c - 1], 3)}).`);
    else linhas.push('Já está na faixa mínima.');
    linhas.push('A régua é relativa: depende também do desempenho dos outros cursos da área.');
  }
  return linhas;
}

function valorContinuo(d: Enade2025Entry): { texto: string; pos: number } | null {
  if (d.percentualAcimaPadrao1 != null) return { texto: fmt(d.percentualAcimaPadrao1, 3), pos: d.percentualAcimaPadrao1 };
  if (d.conceitoContinuo != null) return { texto: fmt(d.conceitoContinuo, 3), pos: d.conceitoContinuo / 5 };
  return null;
}
const delay = (i: number): CSSProperties => ({ ['--d' as string]: `${Math.min(i, 8) * 60}ms` });

type SortCol = 'area' | 'municipio' | 'conceito' | 'continuo';

// Cursos com conceito; os SC (sem conceito) aparecem só na tabela
const avaliados = enade2025Data.filter(d => d.conceito != null);
const total = avaliados.length;
const semConceito = enade2025Data.length - total;
const cnt: Record<number, number> = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };
const pv: Record<number, number> = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };
let comPrev = 0;
avaliados.forEach(d => {
  cnt[d.conceito!]++;
  const c = PREV[d.codigo];
  if (c) { pv[c]++; comPrev++; }
});
const p = (n: number) => (total ? Math.round((n / total) * 100) : 0);
const pp = (n: number) => (comPrev ? Math.round((n / comPrev) * 100) : 0);
const mx = Math.max(...CONC.map(i => Math.max(cnt[i], pv[i])), 1);
const areas = [...new Set(enade2025Data.map(d => d.area))].sort((a, b) => a.localeCompare(b, 'pt-BR'));
const campi = [...new Set(enade2025Data.map(d => d.municipio))].sort((a, b) => a.localeCompare(b, 'pt-BR'));

function Kpi({ nome, n, cor, sub, i }: { nome: string; n: number; cor?: number; sub: string; i: number }) {
  const pct = p(n);
  return (
    <div className="card ind" style={delay(i)}>
      <span className="nome">{nome}</span>
      <div className="num">{n} <small>cursos</small></div>
      {cor && (
        <>
          <span className="badge" style={{ ['--dot' as string]: statusColors[cor] }}>{pct}% dos cursos</span>
          <div className="barra"><div className="fill" style={{ width: `${pct}%`, background: statusColors[cor] }} /></div>
        </>
      )}
      <small style={cor ? undefined : { marginTop: 12 }}>{sub}</small>
    </div>
  );
}

function FaixaCard({ titulo, medida, faixas, nota }: { titulo: string; medida: string; faixas: string[]; nota: string }) {
  return (
    <div className="card fx">
      <span className="fx-t">{titulo}</span>
      <span className="fx-m">{medida}</span>
      <ul>
        {[5, 4, 3, 2, 1].map(n => (
          <li key={n}>
            <b className="cq" style={{ background: statusColors[n], color: ink(n) }}>{n}</b>
            <span className="fx-l">{statusLabels[n]}</span>
            <span className="fx-v">{faixas[n - 1]}</span>
          </li>
        ))}
      </ul>
      <p className="nota">{nota}</p>
    </div>
  );
}

export function Enade2025Tab() {
  const [q, setQ] = useState('');
  const [curso, setCurso] = useState<string | null>(null);
  const [cursoAberto, setCursoAberto] = useState(false);
  const [fa, setFa] = useState('');
  const [fu, setFu] = useState('');
  const [fs, setFs] = useState('');
  const [sort, setSort] = useState<{ col: SortCol; dir: 1 | -1 }>({ col: 'conceito', dir: 1 });

  const { rows, vazio } = useMemo(() => {
    const nq = norm(q);
    const l = enade2025Data.filter(d => !d.extinto &&
      (!nq || norm(cname(d)).includes(nq)) &&
      (!fa || d.area === fa) &&
      (!fu || d.municipio === fu) &&
      (!fs || (fs === 'sc' ? d.conceito == null : d.conceito != null && (fs === '12' ? d.conceito <= 2 : d.conceito === +fs))));
    l.sort((a, b) => {
      const c = sort.col === 'area' ? a.area.localeCompare(b.area, 'pt-BR')
        : sort.col === 'municipio' ? a.municipio.localeCompare(b.municipio, 'pt-BR')
        : sort.col === 'continuo' ? ((a.conceito ?? 0) - (b.conceito ?? 0)) || ((valorContinuo(a)?.pos ?? -1) - (valorContinuo(b)?.pos ?? -1))
        : (a.conceito ?? 99) - (b.conceito ?? 99);
      return sort.dir * c;
    });
    // Cursos extintos ficam sempre por último, sem filtros nem ordenação
    return { rows: [...l, ...enade2025Data.filter(d => d.extinto)], vazio: l.length === 0 };
  }, [q, fa, fu, fs, sort]);

  const toggle = (col: SortCol) =>
    setSort(s => (s.col === col ? { col, dir: (-s.dir) as 1 | -1 } : { col, dir: 1 }));
  const arrow = (col: SortCol) => (sort.col === col ? (sort.dir > 0 ? '↑' : '↓') : '↕');
  const th = (col: SortCol, label: string, w: string, cls = '') => (
    <th data-s={col} className={cls} style={{ width: w }} onClick={() => toggle(col)}>{label} <span>{arrow(col)}</span></th>
  );

  return (
    <div className="e25">
      <h2 style={delay(0)}>ENADE 2025 - 2026</h2>
      <div className="ident" style={delay(1)}>
        <span><b>Fonte:</b> dados oficiais INEP</span>
        <span><b>Conceitos:</b> padronizados (notas inteiras)</span>
      </div>

      <h3 className="sec" style={delay(2)}>Resumo</h3>
      <div className="grid g3">
        <Kpi i={3} nome="Cursos avaliados" n={total} sub={semConceito ? `Cursos com conceito em 2025-2026 (+${semConceito} sem conceito, ver tabela)` : 'Todos os cursos com resultado em 2025-2026'} />
        <Kpi i={4} nome="Conceitos 4 e 5" n={cnt[4] + cnt[5]} cor={4} sub={`${cnt[4] + cnt[5]} de ${total} cursos (Bom / Muito bom)`} />
        <Kpi i={5} nome="Conceitos 1 e 2" n={cnt[1] + cnt[2]} cor={1} sub={`${cnt[1] + cnt[2]} de ${total} cursos (Não atende / Insuficiente)`} />
      </div>

      <h3 className="sec" style={delay(6)}>Distribuição ENADE 2025 - 2026</h3>
      <div className="card" style={delay(7)}>
        <p className="nota" style={{ margin: '0 0 6px' }}>Conceitos ENADE padronizados (notas inteiras) dos cursos avaliados em 2025-2026 (Medicina: Enamed 2026), comparados ao ciclo anterior dos mesmos cursos.</p>
        <p className="resumo">{`Conceitos 4 e 5: ${cnt[4] + cnt[5]} cursos (antes: ${pv[4] + pv[5]}) · Conceitos 1 e 2: ${cnt[1] + cnt[2]} (antes: ${pv[1] + pv[2]})`}</p>
        <div className="cmpb" role="img" aria-label="Comparação da distribuição de conceitos ENADE 2025-2026 com o ciclo anterior">
          {CONC.map(i => (
            <div className="g" key={i}>
              <div className="plot">
                {[{ n: pv[i], pc: pp(pv[i]), cor: `color-mix(in srgb, ${statusColors[i]} 35%, #fff)` },
                  { n: cnt[i], pc: p(cnt[i]), cor: statusColors[i] }].map((c, k) => (
                  <div className="col" key={k}>
                    <b>{c.n}</b><small>{c.pc}%</small>
                    <i style={{ height: Math.round((c.n / mx) * 130), background: c.cor }} />
                  </div>
                ))}
              </div>
              <div className="x"><span>Anterior</span><span>25-26</span></div>
              <div className="rot">
                <b className="cq" style={{ background: statusColors[i], color: ink(i) }}>{i}</b>
                <div>{statusLabels[i]}</div>
              </div>
            </div>
          ))}
        </div>
        <div className="legenda">
          <span style={{ ['--c' as string]: '#475569' }}>ENADE 2025-2026 (coluna cheia)</span>
          <span style={{ ['--c' as string]: '#cbd5e1' }}>Ciclo anterior (coluna clara)</span>
        </div>
        <div className="nota">{`Ciclo anterior considera ${comPrev} de ${total} cursos; ${total - comPrev} sem conceito anterior (não entram nas barras do ciclo anterior). Percentuais de cada série sobre o seu próprio total.`}</div>
      </div>

      <h3 className="sec" style={delay(8)}>Como o conceito é calculado</h3>
      <div className="grid g2 faixas">
        <FaixaCard
          titulo="Licenciaturas e Medicina"
          medida="Proporção de concluintes no padrão mínimo ou acima (0 a 1)"
          faixas={['0 a 0,399', '0,400 a 0,599', '0,600 a 0,749', '0,750 a 0,899', '0,900 a 1']}
          nota="Régua fixa: o conceito depende só da proporção de alunos que atingiu o padrão mínimo (Básico nas licenciaturas, Proficiente em Medicina). Fontes: INEP, Nota Técnica nº 8/2026 (Enade, licenciaturas) e Nota Técnica nº 40/2025 (Enamed, Medicina)."
        />
        <FaixaCard
          titulo="Bacharelados e Tecnológicos"
          medida="Conceito contínuo (0 a 5)"
          faixas={['0 a 0,944', '0,945 a 1,944', '1,945 a 2,944', '2,945 a 3,944', '3,945 a 5']}
          nota="Régua relativa: a nota média do curso é padronizada em relação aos demais cursos da mesma área no Brasil. Fonte: INEP."
        />
      </div>

      <h3 className="sec" style={delay(8)}>Monitoramento ENADE 2025 - 2026</h3>
      <div className="card" style={delay(8)}>
        <p className="nota" style={{ margin: '0 0 14px' }}>Dados oficiais INEP — conceitos padronizados e indicadores de desempenho dos concluintes.</p>
        <div className="filtros">
          <label>Buscar curso<input type="search" placeholder="Digite o nome do curso" autoComplete="off" value={q} onChange={e => setQ(e.target.value)} /></label>
          <label>Curso
            <select value={fa} onChange={e => setFa(e.target.value)}>
              <option value="">Todos</option>
              {areas.map(a => <option key={a}>{a}</option>)}
            </select>
          </label>
          <label>Unidade Universitária
            <select value={fu} onChange={e => setFu(e.target.value)}>
              <option value="">Todas</option>
              {campi.map(m => <option key={m}>{m}</option>)}
            </select>
          </label>
          <label>Status
            <select value={fs} onChange={e => setFs(e.target.value)}>
              <option value="">Todos</option>
              <option value="5">Muito bom (5)</option>
              <option value="4">Bom (4)</option>
              <option value="3">Suficiente (3)</option>
              <option value="12">Não atende / Insuficiente (1-2)</option>
              <option value="sc">Sem conceito (SC)</option>
            </select>
          </label>
          <button type="button" className="lim" onClick={() => { setQ(''); setFa(''); setFu(''); setFs(''); }}>Limpar filtros</button>
        </div>
        <div className="cont">Exibindo <b>{rows.length}</b> de {enade2025Data.length}</div>
        <table>
          <thead>
            <tr>
              {th('area', 'Curso', '22%')}
              {th('municipio', 'Unid. Univ.', '12%', 'hm')}
              {th('conceito', 'Conceito', '11%', 'c')}
              <th className="c hm" style={{ width: '12%' }}>Status</th>
              <th className="c hm" style={{ width: '9%' }}>Inscritos</th>
              <th className="c" style={{ width: '8%' }}>Partic.</th>
              <th className="c hm" style={{ width: '11%' }}>Acima básico</th>
              {th('continuo', 'Valor contínuo', '15%', 'c')}
            </tr>
          </thead>
          <tbody>
            {vazio && <tr><td colSpan={8} style={{ color: '#64748b' }}>Nenhum curso encontrado.</td></tr>}
            {rows.map(d => {
              const rate = d.concluintesInscritos > 0 ? Math.round((d.concluintesParticipantes / d.concluintesInscritos) * 100) : 0;
              const vc = valorContinuo(d);
              return (
                <tr key={d.codigo} className={d.conceito == null ? 'sc' : 'clk'} style={d.conceito == null ? undefined : { cursor: 'pointer' }} title={d.conceito == null ? undefined : 'Ver histórico de conceitos do curso'} onClick={d.conceito == null ? undefined : () => { setCurso(d.codigo); setCursoAberto(true); }}>
                  <td>
                    <b className="nm">{cname(d)}</b>
                    <span className="cod">Cód: {d.codigo} · {d.modalidade}{d.edicao && <> · Enamed {d.edicao}</>}<span className="mo"> · {d.municipio}</span>{d.extinto && <span className="ext">Extinto</span>}</span>
                  </td>
                  <td className="un hm">{d.municipio}</td>
                  {d.conceito == null ? (
                    <>
                      <td className="c">
                        <span className="balao" tabIndex={0} aria-label={d.observacao}>
                          <span className="cq cq-sc">SC</span>
                          <span className="balao-txt" role="tooltip">{d.observacao}</span>
                        </span>
                      </td>
                      <td className="c hm"><span className="st st-sc">Sem conceito</span></td>
                    </>
                  ) : (
                    <>
                      <td className="c"><span className="cq" style={{ background: statusColors[d.conceito], color: ink(d.conceito) }}>{d.conceito}</span></td>
                      <td className="c hm"><span className="st" style={{ background: statusColors[d.conceito], color: ink(d.conceito) }}>{statusLabels[d.conceito]}</span></td>
                    </>
                  )}
                  <td className="c nu hm">{d.concluintesInscritos}</td>
                  <td className="c nu">{d.concluintesParticipantes}<span className="cod">({rate}%)</span></td>
                  <td className="c nu hm">{d.concluinteAcimaBasico ?? '—'}</td>
                  <td className="c">
                    {vc == null || d.conceito == null ? (
                      <span className="nu" style={{ color: '#94a3b8' }}>—</span>
                    ) : (
                      <span className="balao vc" tabIndex={0} aria-label={distanciaFaixa(d).join(' ')}>
                        <b className="nu" style={{ color: txtConceito[d.conceito] }}>{vc.texto}</b>
                        <span className="balao-txt" role="tooltip">
                          {distanciaFaixa(d).map((l, i) => <span key={i} className="bl">{l}</span>)}
                        </span>
                      </span>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
        <div className="legenda">
          {CONC.map(n => <span key={n} style={{ ['--c' as string]: statusColors[n] }}>{statusLabels[n]}</span>)}
        </div>
        <div className="nota">Valor contínuo: proporção de concluintes no Básico ou acima, de 0 a 1 (licenciaturas e Medicina), ou conceito contínuo, de 0 a 5 (bacharelados e tecnológicos). A cor segue o conceito; as faixas estão em &quot;Como o conceito é calculado&quot;. Partic. mostra a taxa de participação entre parênteses.</div>
      </div>
      <CourseModal codigo={curso} open={cursoAberto} onClose={() => setCursoAberto(false)} />
    </div>
  );
}
