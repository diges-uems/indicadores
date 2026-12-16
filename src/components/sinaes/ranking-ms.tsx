'use client';

import { useState } from 'react';
import { rankingMs, type RankingMsArea } from '@/data/ranking-ms';
import { statusColors } from '@/lib/sinaes/status-config';
import { fmt, ink } from '@/lib/sinaes/format';
import s from './ciclo-tab.module.css';

export function temRankingMs(area: string): boolean {
  return area in rankingMs;
}

export function RankingMs({ area, codigo }: { area: string; codigo: string }) {
  const dados: RankingMsArea | undefined = rankingMs[area];
  const edicoes = dados ? Object.keys(dados.edicoes).map(Number).sort((a, b) => b - a) : [];
  const [ed, setEd] = useState(edicoes[0]);
  if (!dados) return null;

  const lista = dados.edicoes[ed] ?? [];
  // Cursos sem conceito (SC) ficam no fim, sem posição, e fora da média
  const comNota = lista.filter((x): x is typeof x & { valor: number } => x.valor != null);
  const pos = comNota.findIndex(x => x.codigo === codigo) + 1;
  const media = comNota.reduce((t, x) => t + x.valor, 0) / (comNota.length || 1);
  const prop = dados.escala === 'proporcao';
  const casas = 3;

  return (
    <div className={s.rk}>
      <div className={s.rkTop}>
        <div>
          <h3 className={s.t}>Ranking estadual de {area} (MS)</h3>
          <p className={s.rkSub}>
            {prop ? 'Proporção de concluintes Proficientes (0 a 1), Enamed' : 'Conceito Enade contínuo (0 a 5)'} · Fonte: INEP
          </p>
        </div>
        {edicoes.length > 1 && (
          <div className={s.rkEd} role="tablist" aria-label="Edição">
            {edicoes.map(e => (
              <button key={e} type="button" role="tab" aria-selected={e === ed} className={e === ed ? s.on : undefined} onClick={() => setEd(e)}>{e}</button>
            ))}
          </div>
        )}
      </div>

      <div className={s.rkKpis}>
        <div><small>Posição do curso</small><b>{pos ? `${pos}º` : '-'}<span> de {comNota.length}</span></b></div>
        <div><small>Nota do curso</small><b>{pos ? fmt(comNota[pos - 1].valor, casas) : '-'}</b></div>
        <div><small>Média MS</small><b>{fmt(media, casas)}</b></div>
      </div>

      <div className={s.rkTab}>
        <table>
          <thead>
            <tr>
              <th>#</th>
              <th>Instituição</th>
              <th>Município</th>
              <th className={s.rkHm}>Partic.</th>
              <th>Conceito / nota</th>
            </tr>
          </thead>
          <tbody>
            {lista.map((x, i) => {
              const cls = x.codigo === codigo ? s.rkEu : x.ies === 'UEMS' ? s.rkUems : undefined;
              return (
                <tr key={x.codigo} className={cls}>
                  <td className={s.rkPos}>{x.valor != null ? `${i + 1}º` : '-'}</td>
                  <td><b>{x.ies}</b><span className={s.rkCat}>{x.categoria}</span></td>
                  <td>{x.municipio}</td>
                  <td className={s.rkHm}>{x.participantes}</td>
                  <td>
                    {x.conceito == null || x.valor == null ? <span className={s.ag}>Sem conceito</span> : (
                      <span className={s.tg} style={{ borderColor: statusColors[x.conceito] }}>
                        <b style={{ background: statusColors[x.conceito], color: ink(x.conceito) }}>{x.conceito}</b>
                        <span>{fmt(x.valor, casas)}</span>
                      </span>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      <p className={s.metod}>Cursos de {area} de Mato Grosso do Sul ordenados pela nota que define o conceito. Em destaque: este curso e os demais cursos da UEMS.{lista.length > comNota.length && ' Cursos sem conceito (SC) aparecem no fim e não entram na posição nem na média.'}</p>
    </div>
  );
}
