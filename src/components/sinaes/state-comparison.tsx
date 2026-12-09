'use client';

import { stateComparisonData } from '@/data/state-comparison';
import { ConceptPair } from './badge-components';
import { ExpandIcon } from './expand-icon';
import s from './ciclo-tab.module.css';

/** Tabela UEMS x UFGD x UFMS; usada no card e no modal. */
export function StateTable() {
  return (
    <table className={s.table}>
      <thead>
        <tr>
          <th>IES</th>
          <th className={s.c}>ENADE</th>
          <th className={s.c}>IDD</th>
          <th className={s.c}>CPC</th>
          <th className={s.c}>IGC</th>
        </tr>
      </thead>
      <tbody>
        {stateComparisonData.map((d) => (
          <tr key={d.ies}>
            <td className={s.un}>{d.ies}</td>
            {[d.en, d.idd, d.cp, d.ig].map((x, i) => (
              <td className={s.c} key={i}>
                <ConceptPair faixa={x[0]} valor={x[1]} />
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export function StateComparison({ onExpand }: { onExpand?: () => void }) {
  return (
    <div className={`${s.card} ${s.est} ${onExpand ? s.comExp : ''}`}>
      {onExpand && (
        <button type="button" className={s.exp} onClick={onExpand} title="Ampliar seção" aria-label="Ampliar Comparativo Estadual">
          <ExpandIcon />
        </button>
      )}
      <h3 className={s.cardH}>Comparativo Estadual</h3>
      <div className={s.nota} style={{ margin: '-4px 0 8px' }}>
        IES públicas de MS
      </div>
      <StateTable />
    </div>
  );
}
