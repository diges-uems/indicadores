// Ranking estadual (MS) do Conceito Enade, dados oficiais INEP.
// Direito: conceito contínuo de 0 a 5 (2025). Medicina: proporção de concluintes Proficientes, de 0 a 1 (Enamed).

export interface RankingMsItem {
  codigo: string;
  ies: string;
  municipio: string;
  categoria: string;
  participantes: number;
  valor: number;
  conceito: number | null;
}

export interface RankingMsArea {
  escala: 'continuo' | 'proporcao';
  edicoes: Record<number, RankingMsItem[]>;
}

export const rankingMs: Record<string, RankingMsArea> = {
  Direito: {
    escala: 'continuo',
    edicoes: {
      2025: [
        { codigo: '17766', ies: 'UEMS', municipio: 'Dourados', categoria: 'Pública Estadual', participantes: 25, valor: 4.133, conceito: 5 },
        { codigo: '18386', ies: 'UFMS', municipio: 'Campo Grande', categoria: 'Pública Federal', participantes: 121, valor: 3.654, conceito: 4 },
        { codigo: '21541', ies: 'UFGD', municipio: 'Dourados', categoria: 'Pública Federal', participantes: 32, valor: 3.606, conceito: 4 },
        { codigo: '17762', ies: 'UEMS', municipio: 'Paranaíba', categoria: 'Pública Estadual', participantes: 34, valor: 3.57, conceito: 4 },
        { codigo: '1455070', ies: 'UFMS', municipio: 'Coxim', categoria: 'Pública Federal', participantes: 39, valor: 3.556, conceito: 4 },
        { codigo: '17449', ies: 'AEMS', municipio: 'Três Lagoas', categoria: 'Privada sem fins lucrativos', participantes: 18, valor: 3.531, conceito: 4 },
        { codigo: '18385', ies: 'UFMS', municipio: 'Três Lagoas', categoria: 'Pública Federal', participantes: 88, valor: 3.451, conceito: 4 },
        { codigo: '49019', ies: 'Estácio', municipio: 'Campo Grande', categoria: 'Privada com fins lucrativos', participantes: 19, valor: 3.146, conceito: 4 },
        { codigo: '15597', ies: 'UNIGRAN', municipio: 'Dourados', categoria: 'Privada sem fins lucrativos', participantes: 135, valor: 3.091, conceito: 4 },
        { codigo: '68315', ies: 'UEMS', municipio: 'Naviraí', categoria: 'Pública Estadual', participantes: 29, valor: 2.966, conceito: 4 },
        { codigo: '1385018', ies: 'Insted', municipio: 'Campo Grande', categoria: 'Privada sem fins lucrativos', participantes: 83, valor: 2.652, conceito: 3 },
        { codigo: '8154', ies: 'UCDB', municipio: 'Campo Grande', categoria: 'Comunitária/Confessional', participantes: 205, valor: 2.291, conceito: 3 },
        { codigo: '1386647', ies: 'Unigran Capital', municipio: 'Campo Grande', categoria: 'Privada sem fins lucrativos', participantes: 102, valor: 2.268, conceito: 3 },
        { codigo: '17553', ies: 'Unopar', municipio: 'Campo Grande', categoria: 'Privada com fins lucrativos', participantes: 18, valor: 2.264, conceito: 3 },
        { codigo: '52128', ies: 'UFMS', municipio: 'Corumbá', categoria: 'Pública Federal', participantes: 43, valor: 2.187, conceito: 3 },
        { codigo: '1406806', ies: 'Faprime', municipio: 'Campo Grande', categoria: 'Privada com fins lucrativos', participantes: 33, valor: 2.18, conceito: 3 },
        { codigo: '19851', ies: 'FAMAG', municipio: 'Ponta Porã', categoria: 'Privada sem fins lucrativos', participantes: 38, valor: 2.146, conceito: 3 },
        { codigo: '19069', ies: 'UNIDERP', municipio: 'Campo Grande', categoria: 'Privada com fins lucrativos', participantes: 88, valor: 1.896, conceito: 2 },
        { codigo: '1385642', ies: 'Anhanguera', municipio: 'Dourados', categoria: 'Privada com fins lucrativos', participantes: 19, valor: 1.857, conceito: 2 },
        { codigo: '96012', ies: 'FIPAR', municipio: 'Paranaíba', categoria: 'Privada sem fins lucrativos', participantes: 20, valor: 1.833, conceito: 2 },
        { codigo: '74094', ies: 'FACSUL', municipio: 'Campo Grande', categoria: 'Privada com fins lucrativos', participantes: 5, valor: 1.715, conceito: 2 },
        { codigo: '104380', ies: 'FACINAN', municipio: 'Nova Andradina', categoria: 'Privada sem fins lucrativos', participantes: 39, valor: 1.299, conceito: 2 },
      ],
    },
  },
  Medicina: {
    escala: 'proporcao',
    edicoes: {
      2026: [
        { codigo: '1264844', ies: 'UFMS', municipio: 'Três Lagoas', categoria: 'Pública Federal', participantes: 54, valor: 0.889, conceito: 4 },
        { codigo: '1313341', ies: 'UEMS', municipio: 'Campo Grande', categoria: 'Pública Estadual', participantes: 43, valor: 0.837, conceito: 4 },
        { codigo: '15839', ies: 'UFMS', municipio: 'Campo Grande', categoria: 'Pública Federal', participantes: 81, valor: 0.815, conceito: 4 },
        { codigo: '21542', ies: 'UFGD', municipio: 'Dourados', categoria: 'Pública Federal', participantes: 31, valor: 0.613, conceito: 3 },
        { codigo: '39415', ies: 'UNIDERP', municipio: 'Campo Grande', categoria: 'Privada com fins lucrativos', participantes: 108, valor: 0.583, conceito: 2 },
        { codigo: '1485621', ies: 'Unicesumar', municipio: 'Corumbá', categoria: 'Privada com fins lucrativos', participantes: 28, valor: 0.464, conceito: 2 },
      ],
      2025: [
        { codigo: '1264844', ies: 'UFMS', municipio: 'Três Lagoas', categoria: 'Pública Federal', participantes: 49, valor: 1, conceito: 5 },
        { codigo: '15839', ies: 'UFMS', municipio: 'Campo Grande', categoria: 'Pública Federal', participantes: 82, valor: 0.927, conceito: 5 },
        { codigo: '21542', ies: 'UFGD', municipio: 'Dourados', categoria: 'Pública Federal', participantes: 72, valor: 0.903, conceito: 5 },
        { codigo: '1313341', ies: 'UEMS', municipio: 'Campo Grande', categoria: 'Pública Estadual', participantes: 35, valor: 0.771, conceito: 4 },
        { codigo: '39415', ies: 'UNIDERP', municipio: 'Campo Grande', categoria: 'Privada com fins lucrativos', participantes: 158, valor: 0.582, conceito: 2 },
        { codigo: '1485621', ies: 'Unicesumar', municipio: 'Corumbá', categoria: 'Privada com fins lucrativos', participantes: 57, valor: 0.474, conceito: 2 },
      ],
    },
  },
};
