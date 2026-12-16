// Distância até a faixa de cima e até a de baixo do Conceito Enade (INEP).
// Proporção (licenciaturas, NT 8/2026; Medicina, NT 40/2025): conta alunos, com a proporção arredondada em 3 casas.
// Contínuo (bacharelados e tecnológicos): distância em pontos do conceito contínuo.
import { fmt } from './format';
import type { Enade2025Entry } from '@/data/enade-2025-data';

export const CORTES_PROP = [0, 0.4, 0.6, 0.75, 0.9];
export const CORTES_CONT = [0, 0.945, 1.945, 2.945, 3.945];
const r3 = (n: number) => Math.round(n * 1000) / 1000;
const alunos = (n: number) => `${n} aluno${n === 1 ? '' : 's'}`;

export interface FaixaInput {
  conceito: number | null;
  escala: 'proporcao' | 'continuo';
  valor: number | null;
  participantes?: number;
  acima?: number;
  /** Padrão mínimo, para o texto: "Básico" (licenciaturas) ou "Proficiente" (Medicina) */
  padrao?: string;
}

export function distanciaFaixa({ conceito: c, escala, valor, participantes, acima, padrao = 'Básico' }: FaixaInput): string[] {
  if (c == null || valor == null) return [];
  const linhas: string[] = [];
  const no = (n: number) => (padrao === 'Básico' ? 'no Básico' : n === 1 ? 'Proficiente' : 'Proficientes');
  if (escala === 'proporcao' && participantes && acima != null) {
    const P = participantes, A = acima;
    const minimo = (corte: number) => { let k = 0; while (k <= P && r3(k / P) < corte) k++; return k; };
    if (c < 5) {
      const k = minimo(CORTES_PROP[c]);
      if (k > P) linhas.push(`Não dá para subir ao conceito ${c + 1}: precisaria de ${k} de ${P}.`);
      else linhas.push(`Para subir ao conceito ${c + 1} (${fmt(CORTES_PROP[c], 3)}): mais ${alunos(k - A)} ${no(k - A)} (${k} de ${P}).`);
    } else linhas.push('Já está na faixa máxima.');
    if (c > 1) {
      const k = minimo(CORTES_PROP[c - 1]);
      linhas.push(`Para cair ao conceito ${c - 1}: ${alunos(A - k + 1)} a menos ${no(A - k + 1)} (abaixo de ${fmt(CORTES_PROP[c - 1], 3)}).`);
    } else linhas.push('Já está na faixa mínima.');
  } else if (escala === 'continuo') {
    const v = valor;
    if (c < 5) linhas.push(`Para subir ao conceito ${c + 1}: mais ${fmt(CORTES_CONT[c] - v, 3)} ponto (corte ${fmt(CORTES_CONT[c], 3)}).`);
    else linhas.push('Já está na faixa máxima.');
    if (c > 1) linhas.push(`Margem antes de cair ao conceito ${c - 1}: ${fmt(v - CORTES_CONT[c - 1], 3)} ponto (corte ${fmt(CORTES_CONT[c - 1], 3)}).`);
    else linhas.push('Já está na faixa mínima.');
    linhas.push('A régua é relativa: depende também do desempenho dos outros cursos da área.');
  }
  return linhas;
}

// Atalho para um curso da UEMS no ENADE 2025-2026 (tabela principal e modal)
export function faixaDoCurso(d: Enade2025Entry): string[] {
  const prop = d.percentualAcimaPadrao1 != null;
  return distanciaFaixa({
    conceito: d.conceito,
    escala: prop ? 'proporcao' : 'continuo',
    valor: prop ? d.percentualAcimaPadrao1! : d.conceitoContinuo ?? null,
    participantes: d.concluintesParticipantes,
    acima: d.concluinteAcimaBasico,
    padrao: d.area === 'Medicina' ? 'Proficiente' : 'Básico',
  });
}
