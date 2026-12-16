// Ranking estadual (MS) do Conceito Enade, dados oficiais INEP.
// Bacharelados: conceito contínuo de 0 a 5 (2025). Medicina: proporção de concluintes Proficientes, de 0 a 1 (Enamed).
// valor/conceito null = sem conceito (SC).

export interface RankingMsItem {
  codigo: string;
  ies: string;
  municipio: string;
  categoria: string;
  participantes: number;
  valor: number | null;
  conceito: number | null;
}

export interface RankingMsArea {
  escala: 'continuo' | 'proporcao';
  edicoes: Record<number, RankingMsItem[]>;
}

export const rankingMs: Record<string, RankingMsArea> = {
  'Administração': {
    escala: 'continuo',
    edicoes: {
      2025: [
        { codigo: '52136', ies: 'UFMS', municipio: 'Paranaíba', categoria: 'Pública Federal', participantes: 17, valor: 3.306, conceito: 4 },
        { codigo: '15598', ies: 'UNIGRAN', municipio: 'Dourados', categoria: 'Privada sem fins lucrativos', participantes: 9, valor: 3.233, conceito: 4 },
        { codigo: '1076656', ies: 'Unigran Capital', municipio: 'Campo Grande', categoria: 'Privada sem fins lucrativos', participantes: 10, valor: 3.212, conceito: 4 },
        { codigo: '15830', ies: 'UFMS', municipio: 'Campo Grande', categoria: 'Pública Federal', participantes: 130, valor: 3.071, conceito: 4 },
        { codigo: '21540', ies: 'UFGD', municipio: 'Dourados', categoria: 'Pública Federal', participantes: 41, valor: 3.024, conceito: 4 },
        { codigo: '15847', ies: 'UFMS', municipio: 'Corumbá', categoria: 'Pública Federal', participantes: 40, valor: 2.957, conceito: 4 },
        { codigo: '15877', ies: 'UFMS', municipio: 'Três Lagoas', categoria: 'Pública Federal', participantes: 44, valor: 2.915, conceito: 3 },
        { codigo: '1417219', ies: 'Insted', municipio: 'Campo Grande', categoria: 'Privada sem fins lucrativos', participantes: 5, valor: 2.793, conceito: 3 },
        { codigo: '18120', ies: 'FAMAG', municipio: 'Ponta Porã', categoria: 'Privada sem fins lucrativos', participantes: 3, valor: 2.757, conceito: 3 },
        { codigo: '1409703', ies: 'UFMS', municipio: 'Chapadão do Sul', categoria: 'Pública Federal', participantes: 37, valor: 2.719, conceito: 3 },
        { codigo: '8151', ies: 'UCDB', municipio: 'Campo Grande', categoria: 'Comunitária/Confessional', participantes: 20, valor: 2.607, conceito: 3 },
        { codigo: '1385017', ies: 'Insted', municipio: 'Campo Grande', categoria: 'Privada sem fins lucrativos', participantes: 2, valor: 2.303, conceito: 3 },
        { codigo: '122908', ies: 'UFMS', municipio: 'Nova Andradina', categoria: 'Pública Federal', participantes: 24, valor: 2.212, conceito: 3 },
        { codigo: '17445', ies: 'AEMS', municipio: 'Três Lagoas', categoria: 'Privada sem fins lucrativos', participantes: 10, valor: 2.182, conceito: 3 },
        { codigo: '52130', ies: 'UFMS', municipio: 'Aquidauana', categoria: 'Pública Federal', participantes: 25, valor: 2.156, conceito: 3 },
        { codigo: '113045', ies: 'UEMS', municipio: 'Ponta Porã', categoria: 'Pública Estadual', participantes: 20, valor: 2.13, conceito: 3 },
        { codigo: '15542', ies: 'UNIDERP', municipio: 'Campo Grande', categoria: 'Privada com fins lucrativos', participantes: 31, valor: 2.086, conceito: 3 },
        { codigo: '1351543', ies: 'UFMS', municipio: 'Naviraí', categoria: 'Pública Federal', participantes: 32, valor: 2.062, conceito: 3 },
        { codigo: '1562998', ies: 'Unopar', municipio: 'Campo Grande', categoria: 'Privada com fins lucrativos', participantes: 103, valor: 1.881, conceito: 2 },
        { codigo: '87284', ies: 'UNIDERP', municipio: 'Campo Grande', categoria: 'Privada com fins lucrativos', participantes: 108, valor: 1.691, conceito: 2 },
        { codigo: '123852', ies: 'UCDB', municipio: 'Campo Grande', categoria: 'Comunitária/Confessional', participantes: 17, valor: 1.523, conceito: 2 },
        { codigo: '91707', ies: 'UNIGRAN', municipio: 'Dourados', categoria: 'Privada sem fins lucrativos', participantes: 125, valor: 1.507, conceito: 2 },
        { codigo: '113047', ies: 'UEMS', municipio: 'Maracaju', categoria: 'Pública Estadual', participantes: 20, valor: 1.34, conceito: 2 },
        { codigo: '18226', ies: 'Unopar', municipio: 'Campo Grande', categoria: 'Privada com fins lucrativos', participantes: 9, valor: 1.19, conceito: 2 },
        { codigo: '18197', ies: 'Estácio', municipio: 'Campo Grande', categoria: 'Privada com fins lucrativos', participantes: 1, valor: null, conceito: null },
      ],
    },
  },
  'Ciências Contábeis': {
    escala: 'continuo',
    edicoes: {
      2025: [
        { codigo: '1268283', ies: 'UFMS', municipio: 'Campo Grande', categoria: 'Pública Federal', participantes: 37, valor: 4.439, conceito: 5 },
        { codigo: '1076657', ies: 'Unigran Capital', municipio: 'Campo Grande', categoria: 'Privada sem fins lucrativos', participantes: 8, valor: 3.625, conceito: 4 },
        { codigo: '15867', ies: 'UFMS', municipio: 'Três Lagoas', categoria: 'Pública Federal', participantes: 34, valor: 3, conceito: 4 },
        { codigo: '15848', ies: 'UFMS', municipio: 'Corumbá', categoria: 'Pública Federal', participantes: 17, valor: 2.833, conceito: 3 },
        { codigo: '89333', ies: 'UCDB', municipio: 'Campo Grande', categoria: 'Comunitária/Confessional', participantes: 16, valor: 2.525, conceito: 3 },
        { codigo: '1366344', ies: 'UFMS', municipio: 'Nova Andradina', categoria: 'Pública Federal', participantes: 15, valor: 2.497, conceito: 3 },
        { codigo: '15884', ies: 'UFGD', municipio: 'Dourados', categoria: 'Pública Federal', participantes: 36, valor: 2.491, conceito: 3 },
        { codigo: '1385019', ies: 'Insted', municipio: 'Campo Grande', categoria: 'Privada sem fins lucrativos', participantes: 5, valor: 2.371, conceito: 3 },
        { codigo: '105150', ies: 'UNIDERP', municipio: 'Campo Grande', categoria: 'Privada com fins lucrativos', participantes: 4, valor: 2.369, conceito: 3 },
        { codigo: '8150', ies: 'UCDB', municipio: 'Campo Grande', categoria: 'Comunitária/Confessional', participantes: 9, valor: 2.208, conceito: 3 },
        { codigo: '15604', ies: 'UNIGRAN', municipio: 'Dourados', categoria: 'Privada sem fins lucrativos', participantes: 15, valor: 2.11, conceito: 3 },
        { codigo: '95708', ies: 'UEMS', municipio: 'Ponta Porã', categoria: 'Pública Estadual', participantes: 15, valor: 2.103, conceito: 3 },
        { codigo: '17447', ies: 'AEMS', municipio: 'Três Lagoas', categoria: 'Privada sem fins lucrativos', participantes: 6, valor: 1.984, conceito: 3 },
        { codigo: '1562996', ies: 'Unopar', municipio: 'Campo Grande', categoria: 'Privada com fins lucrativos', participantes: 76, valor: 1.713, conceito: 2 },
        { codigo: '89309', ies: 'UNIDERP', municipio: 'Campo Grande', categoria: 'Privada com fins lucrativos', participantes: 49, valor: 1.701, conceito: 2 },
        { codigo: '98006', ies: 'UNIGRAN', municipio: 'Dourados', categoria: 'Privada sem fins lucrativos', participantes: 90, valor: 1.613, conceito: 2 },
        { codigo: '18196', ies: 'Estácio', municipio: 'Campo Grande', categoria: 'Privada com fins lucrativos', participantes: 3, valor: 0.05, conceito: 1 },
        { codigo: '17597', ies: 'FAMAG', municipio: 'Ponta Porã', categoria: 'Privada sem fins lucrativos', participantes: 1, valor: null, conceito: null },
      ],
    },
  },
  'Ciências Econômicas': {
    escala: 'continuo',
    edicoes: {
      2025: [
        { codigo: '1172805', ies: 'UFGD', municipio: 'Dourados', categoria: 'Pública Federal', participantes: 15, valor: 2.781, conceito: 3 },
        { codigo: '15873', ies: 'UFMS', municipio: 'Campo Grande', categoria: 'Pública Federal', participantes: 50, valor: 2.762, conceito: 3 },
        { codigo: '1382659', ies: 'UNIDERP', municipio: 'Campo Grande', categoria: 'Privada com fins lucrativos', participantes: 5, valor: 1.185, conceito: 2 },
        { codigo: '68319', ies: 'UEMS', municipio: 'Ponta Porã', categoria: 'Pública Estadual', participantes: 10, valor: 1.014, conceito: 2 },
        { codigo: '1481793', ies: 'UNIGRAN', municipio: 'Dourados', categoria: 'Privada sem fins lucrativos', participantes: 0, valor: null, conceito: null },
        { codigo: '1576458', ies: 'Unopar', municipio: 'Campo Grande', categoria: 'Privada com fins lucrativos', participantes: 0, valor: null, conceito: null },
      ],
    },
  },
  'Direito': {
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
  'Medicina': {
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
