'use client';

import { useState } from 'react';
import { rankingMs, type RankingMsArea, type RankingMsItem } from '@/data/ranking-ms';
import { statusColors } from '@/lib/sinaes/status-config';
import { fmt, ink } from '@/lib/sinaes/format';
import { distanciaFaixa } from '@/lib/sinaes/faixa';
import s from './ciclo-tab.module.css';

// Sub-abas fixas do Comparativo MS
const EDICOES = [2026, 2025];

// Rede da instituição: pela categoria do INEP ou, nas planilhas que não a trazem, pela sigla
const PUBLICAS = new Set(['UEMS', 'UFMS', 'UFGD', 'IFMS']);
const publica = (x: RankingMsItem) => (x.categoria ? x.categoria.startsWith('Pública') : PUBLICAS.has(x.ies));

// O curso aparece no ranking da sua área (evita, por exemplo, um bacharelado de Biológicas
// abrir o ranking das licenciaturas)
export function temRankingMs(area: string, codigo: string): boolean {
  const dados = rankingMs[area];
  return !!dados && Object.values(dados.edicoes).some(l => l.some(x => x.codigo === codigo));
}

function Nota({ x, dados, padrao }: { x: RankingMsItem; dados: RankingMsArea; padrao: string }) {
  if (x.conceito == null || x.valor == null) return <span className={s.ag}>Sem conceito (SC)</span>;
  const linhas = distanciaFaixa({ conceito: x.conceito, escala: dados.escala, valor: x.valor, participantes: x.participantes, acima: x.acima, padrao });
  return (
    <span className={s.dica} tabIndex={0} aria-label={linhas.join(' ')} onClick={e => e.currentTarget.focus()}>
      <span className={s.tg} style={{ borderColor: statusColors[x.conceito] }}>
        <b style={{ background: statusColors[x.conceito], color: ink(x.conceito) }}>{x.conceito}</b>
        <span>{fmt(x.valor, 3)}</span>
      </span>
      <span className={s.dicaTxt} role="tooltip">
        {x.acima != null && <span className={s.dl1}>{x.acima} de {x.participantes} concluintes {padrao === 'Básico' ? 'no Básico ou acima' : 'Proficientes'}</span>}
        {linhas.map((l, i) => <span key={i} className={s.dl1}>{l}</span>)}
      </span>
    </span>
  );
}

export function RankingMs({ area, codigo }: { area: string; codigo: string }) {
  const dados: RankingMsArea | undefined = rankingMs[area];
  const comDado = EDICOES.filter(e => dados?.edicoes[e]?.length);
  const [ed, setEd] = useState(comDado[0] ?? EDICOES[0]);
  const [soPublicas, setSoPublicas] = useState(false);
  if (!dados) return null;

  const todas = dados.edicoes[ed] ?? [];
  const lista = soPublicas ? todas.filter(publica) : todas;
  // Cursos sem conceito (SC) ficam no fim, sem posição, e fora da média
  const comNota = lista.filter((x): x is RankingMsItem & { valor: number } => x.valor != null);
  const pos = comNota.findIndex(x => x.codigo === codigo) + 1;
  const media = comNota.reduce((t, x) => t + x.valor, 0) / (comNota.length || 1);
  const prop = dados.escala === 'proporcao';
  const padrao = area === 'Medicina' ? 'Proficiente' : 'Básico';
  const medida = !prop
    ? 'Conceito Enade contínuo (0 a 5)'
    : area === 'Medicina'
      ? 'Proporção de concluintes Proficientes (0 a 1), Enamed'
      : 'Proporção de concluintes no Básico ou acima (0 a 1)';

  return (
    <div className={s.rk}>
      <div className={s.rkEd} role="tablist" aria-label="Edição">
        {EDICOES.map(e => (
          <button key={e} type="button" role="tab" aria-selected={e === ed} className={e === ed ? s.on : undefined} onClick={() => setEd(e)}>{e}</button>
        ))}
      </div>

      <div className={s.rkTop}>
        <div>
          <h3 className={s.t}>Ranking estadual de {area} (MS) · {ed}</h3>
          <p className={s.rkSub}>{medida} · Fonte: INEP · Posicione o cursor sobre a nota para consultar a distância até as faixas adjacentes</p>
        </div>
      </div>

      {!lista.length ? (
        <p className={s.rkVazio}>
          Não há resultados de {ed} para {area}.{' '}
          {ed === 2026 ? 'Em 2026, o INEP divulgou apenas os resultados do Enamed (Medicina); as demais áreas seguem o calendário regular do ENADE.' : ''}
        </p>
      ) : (
        <>
          <div className={s.rkFil} role="group" aria-label="Filtrar instituições">
            <button type="button" aria-pressed={!soPublicas} className={!soPublicas ? s.on : undefined} onClick={() => setSoPublicas(false)}>Todas</button>
            <button type="button" aria-pressed={soPublicas} className={soPublicas ? s.on : undefined} onClick={() => setSoPublicas(true)}>Apenas públicas</button>
          </div>

          <div className={s.rkKpis}>
            <div><small>Posição do curso{soPublicas ? ' (rede pública)' : ''}</small><b>{pos ? `${pos}º` : '-'}<span> de {comNota.length}</span></b></div>
            <div><small>Nota do curso</small><b>{pos ? fmt(comNota[pos - 1].valor, 3) : '-'}</b></div>
            <div><small>Média MS{soPublicas ? ' (rede pública)' : ''}</small><b>{fmt(media, 3)}</b></div>
          </div>

          <div className={s.rkTab}>
            <table className={prop ? s.rk6 : undefined}>
              <thead>
                <tr>
                  <th>#</th>
                  <th>Instituição</th>
                  <th>Município</th>
                  <th className={s.rkHm}>Partic.</th>
                  {prop && <th className={s.rkHm}>{padrao === 'Básico' ? 'Básico ou acima' : 'Proficientes'}</th>}
                  <th>Conceito / nota</th>
                </tr>
              </thead>
              <tbody>
                {lista.map((x, i) => {
                  const cls = x.codigo === codigo ? s.rkEu : x.ies === 'UEMS' ? s.rkUems : undefined;
                  const pub = publica(x);
                  return (
                    <tr key={x.codigo} className={cls}>
                      <td className={s.rkPos}>{x.valor != null ? `${i + 1}º` : '-'}</td>
                      <td>
                        <b>{x.ies}</b>
                        <span className={s.rkCat}>
                          <span className={pub ? s.rkPub : s.rkPriv} title={x.categoria}>{pub ? 'Pública' : 'Privada'}</span>
                          {x.ead && ' · EaD'}
                        </span>
                      </td>
                      <td>{x.municipio}</td>
                      <td className={s.rkHm}>{x.participantes}</td>
                      {prop && <td className={s.rkHm}>{x.acima ?? '-'}</td>}
                      <td><Nota x={x} dados={dados} padrao={padrao} /></td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <p className={s.metod}>
            Cursos de {area} em Mato Grosso do Sul, ordenados pela nota que define o conceito. Em destaque, o curso selecionado e os demais cursos da UEMS.
            {lista.length > comNota.length && ' Cursos sem conceito (SC) são listados ao final e não são considerados na posição nem na média.'}
          </p>
        </>
      )}
    </div>
  );
}
