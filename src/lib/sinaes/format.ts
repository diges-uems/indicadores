/** Número em pt-BR (vírgula decimal). */
export const fmt = (n: number, d = 2): string => n.toFixed(d).replace('.', ',');

/** Normaliza texto para busca sem acento e sem diferenciar maiúsculas. */
export const norm = (s: string): string =>
  s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().trim();

/** Cor do texto sobre o fundo do conceito (3 e 4 são claros). */
export const ink = (n: number | null | undefined): string =>
  n === 3 || n === 4 ? '#0f172a' : '#ffffff';
