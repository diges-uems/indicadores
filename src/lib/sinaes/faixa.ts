// Distância até a faixa de cima e até a de baixo do Conceito Enade (INEP).
// Proporção (licenciaturas, NT 8/2026; Medicina, NT 40/2025): conta alunos, com a proporção arredondada em 3 casas.
// Contínuo (bacharelados e tecnológicos): distância em pontos do conceito contínuo.
import { fmt } from './format';
import type { Enade2025Entry } from '@/data/enade-2025-data';

export const CORTES_PROP = [0, 0.4, 0.6, 0.75, 0.9];
export const CORTES_CONT = [0, 0.945, 1.945, 2.945, 3.945];
const r3 = (n: number) => Math.round(n * 1000) / 1000;
const alunos = (n: number) => `${n} concluinte${n === 1 ? '' : 's'}`;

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
  const no = () => (padrao === 'Básico' ? 'no nível Básico ou acima' : 'no nível Proficiente');
  if (escala === 'proporcao' && participantes && acima != null) {
    const P = participantes, A = acima;
    const minimo = (corte: number) => { let k = 0; while (k <= P && r3(k / P) < corte) k++; return k; };
    if (c < 5) {
      const k = minimo(CORTES_PROP[c]);
      if (k > P) linhas.push(`O conceito ${c + 1} não é alcançável com ${P} participantes (seriam necessários ${k}).`);
      else linhas.push(`Para atingir o conceito ${c + 1} (a partir de ${fmt(CORTES_PROP[c], 3)}): seria${k - A === 1 ? '' : 'm'} necessário${k - A === 1 ? '' : 's'} mais ${alunos(k - A)} ${no()} (${k} de ${P}).`);
    } else linhas.push('O curso já se encontra na faixa máxima (conceito 5).');
    if (c > 1) {
      const k = minimo(CORTES_PROP[c - 1]);
      linhas.push(`O curso passaria ao conceito ${c - 1} (abaixo de ${fmt(CORTES_PROP[c - 1], 3)}) com ${alunos(A - k + 1)} a menos ${no()}.`);
    } else linhas.push('O curso já se encontra na faixa mínima (conceito 1).');
  } else if (escala === 'continuo') {
    const v = valor;
    if (c < 5) linhas.push(`Para atingir o conceito ${c + 1}: diferença de ${fmt(CORTES_CONT[c] - v, 3)} ponto até o corte (${fmt(CORTES_CONT[c], 3)}).`);
    else linhas.push('O curso já se encontra na faixa máxima (conceito 5).');
    if (c > 1) linhas.push(`Margem em relação ao conceito ${c - 1}: ${fmt(v - CORTES_CONT[c - 1], 3)} ponto acima do corte (${fmt(CORTES_CONT[c - 1], 3)}).`);
    else linhas.push('O curso já se encontra na faixa mínima (conceito 1).');
    linhas.push('Os cortes do conceito contínuo são relativos e dependem também do desempenho dos demais cursos da área.');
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
