'use client';

import { useState, useMemo } from 'react';
import { processCourseData, getCourseName, getCleanArea, getUniqueCourses, getUniqueCampi } from '@/lib/sinaes/use-course-data';
import { grauMap } from '@/data/grau-map';
import { nationalBenchmarks } from '@/data/national-benchmarks';
import { statusColors, statusRanges, shortLabels } from '@/lib/sinaes/status-config';
import { norm } from '@/lib/sinaes/format';
import { CreateBadge, StatusDot } from './badge-components';
import s from './ciclo-tab.module.css';

interface CourseTableProps {
  onCourseClick: (codigo: string) => void;
  maxYear?: number;
}

type SortColumn = 'en' | 'id' | 'cp';

export function CourseTable({ onCourseClick, maxYear = 2025 }: CourseTableProps) {
  const allData = useMemo(() => processCourseData(maxYear, true), [maxYear]);

  const [query, setQuery] = useState('');
  const [filterCourse, setFilterCourse] = useState('');
  const [filterGrau, setFilterGrau] = useState('');
  const [filterCampus, setFilterCampus] = useState('');
  const [filterStatus, setFilterStatus] = useState('');
  const [sortCol, setSortCol] = useState<SortColumn>('cp');
  const [sortDir, setSortDir] = useState<'asc' | 'desc'>('desc');

  const uniqueCourses = useMemo(() => getUniqueCourses(allData), [allData]);
  const uniqueCampi = useMemo(() => getUniqueCampi(allData), [allData]);

  const rows = useMemo(() => {
    const q = norm(query);
    const sign = sortDir === 'desc' ? -1 : 1;
    return allData
      .filter((r) => {
        const nome = getCourseName(r.area, r.codigo);
        return (
          (!q || norm(nome).includes(q)) &&
          (!filterCourse || nome === filterCourse) &&
          (!filterGrau || grauMap[r.codigo] === filterGrau) &&
          (!filterCampus || r.municipio === filterCampus) &&
          (!filterStatus ||
            (filterStatus === 'BOM' && r.fn != null && r.fn >= 4) ||
            (filterStatus === 'SUF' && r.fn === 3) ||
            (filterStatus === 'INS' && r.fn != null && r.fn <= 2))
        );
      })
      .sort((a, b) => {
        const x = a[sortCol] ?? -1;
        const y = b[sortCol] ?? -1;
        return x !== y ? sign * (x - y) : a.area.localeCompare(b.area, 'pt-BR');
      });
  }, [allData, query, filterCourse, filterGrau, filterCampus, filterStatus, sortCol, sortDir]);

  const handleSort = (c: SortColumn) => {
    if (sortCol === c) setSortDir((d) => (d === 'desc' ? 'asc' : 'desc'));
    else {
      setSortCol(c);
      setSortDir('desc');
    }
  };

  const resetFilters = () => {
    setQuery('');
    setFilterCourse('');
    setFilterGrau('');
    setFilterCampus('');
    setFilterStatus('');
  };

  const sortTh = (c: SortColumn, label: string) => (
    <th
      className={s.c}
      style={{ width: '15%' }}
      aria-sort={sortCol === c ? (sortDir === 'desc' ? 'descending' : 'ascending') : 'none'}
    >
      <button type="button" className={s.sortBtn} onClick={() => handleSort(c)}>
        {label} <span aria-hidden>{sortCol === c ? (sortDir === 'desc' ? '↓' : '↑') : '↕'}</span>
      </button>
    </th>
  );

  return (
    <div className={s.card}>
      <div className={s.filtros}>
        <label>
          Buscar curso
          <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Digite o nome do curso" autoComplete="off" />
        </label>
        <label>
          Curso
          <select value={filterCourse} onChange={(e) => setFilterCourse(e.target.value)}>
            <option value="">Todos</option>
            {uniqueCourses.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </label>
        <label>
          Grau
          <select value={filterGrau} onChange={(e) => setFilterGrau(e.target.value)}>
            <option value="">Todos</option>
            <option>Licenciatura</option>
            <option>Bacharelado</option>
            <option>Tecnológico</option>
          </select>
        </label>
        <label>
          Unidade Universitária
          <select value={filterCampus} onChange={(e) => setFilterCampus(e.target.value)}>
            <option value="">Todas</option>
            {uniqueCampi.map((m) => (
              <option key={m} value={m}>
                {m}
              </option>
            ))}
          </select>
        </label>
        <label>
          Status
          <select value={filterStatus} onChange={(e) => setFilterStatus(e.target.value)}>
            <option value="">Todos</option>
            <option value="BOM">Bom (4)</option>
            <option value="SUF">Suficiente (3)</option>
            <option value="INS">Não atende / Insuficiente (1-2)</option>
          </select>
        </label>
        <button type="button" className={s.lim} onClick={resetFilters}>
          Limpar filtros
        </button>
      </div>
      <div className={s.cont} aria-live="polite">
        Exibindo <b>{rows.length}</b> de {allData.length}
      </div>
      <table className={s.table} style={{ marginTop: 6 }}>
        <thead>
          <tr>
            <th style={{ width: '28%' }}>Curso</th>
            <th className={s.hm} style={{ width: '14%' }}>
              Unid. Univ.
            </th>
            {sortTh('en', 'ENADE')}
            {sortTh('id', 'IDD')}
            {sortTh('cp', 'CPC')}
            <th className={`${s.c} ${s.hm}`} style={{ width: '13%' }}>
              Status
            </th>
          </tr>
        </thead>
        <tbody className={s.rows}>
          {rows.length === 0 && (
            <tr>
              <td colSpan={6} style={{ color: '#64748b', cursor: 'default' }}>
                Nenhum curso encontrado.
              </td>
            </tr>
          )}
          {rows.map((r) => {
            const b = nationalBenchmarks[getCleanArea(r.area)] || ({} as Record<string, number>);
            return (
              <tr
                key={r.codigo}
                tabIndex={0}
                title="Ver detalhes do curso"
                onClick={() => onCourseClick(r.codigo)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onCourseClick(r.codigo);
                  }
                }}
              >
                <td>
                  <b className={s.nm}>
                    {getCourseName(r.area, r.codigo)}
                  </b>
                  <span className={s.cod}>
                    Cód: {r.codigo}
                    <span className={s.mo}> · {r.municipio}</span>
                  </span>
                </td>
                <td className={`${s.un} ${s.hm}`}>{r.municipio}</td>
                <td className={s.c}>
                  <CreateBadge v={r.en} nV={b.enade} />
                </td>
                <td className={s.c}>
                  <CreateBadge v={r.id} nV={b.idd} />
                </td>
                <td className={s.c}>
                  <CreateBadge v={r.cp} nV={b.cpc} />
                </td>
                <td className={`${s.c} ${s.hm}`}>
                  <StatusDot faixa={r.fn} />
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
      <div className={s.legenda}>
        {[1, 2, 3, 4, 5].map((n) => (
          <span key={n} style={{ ['--c' as string]: statusColors[n] }}>
            {shortLabels[n - 1]}: {statusRanges[n]}
          </span>
        ))}
      </div>
      <div className={s.nota}>
        Setas: ▲ acima · ▼ abaixo · = igual à média nacional da área (passe o cursor sobre o valor). Clique em um curso para ver o detalhe.
      </div>
    </div>
  );
}
