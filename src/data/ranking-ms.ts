// Ranking estadual (MS) do Conceito Enade, dados oficiais INEP.
// Bacharelados: conceito contínuo de 0 a 5 (2025).
// Licenciaturas: proporção de concluintes no Básico ou acima, de 0 a 1 (2025).
// Medicina: proporção de concluintes Proficientes, de 0 a 1 (Enamed 2025 e 2026).
// valor/conceito null = sem conceito (SC). `acima` = concluintes no padrão mínimo (escala de proporção).

export interface RankingMsItem {
  codigo: string;
  ies: string;
  municipio: string;
  categoria?: string;
  ead?: boolean;
  participantes: number;
  acima?: number;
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
        { codigo: '1417219', ies: 'Insted', municipio: 'Campo Grande', categoria: 'Privada sem fins lucrativos', ead: true, participantes: 5, valor: 2.793, conceito: 3 },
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
        { codigo: '1562998', ies: 'Unopar', municipio: 'Campo Grande', categoria: 'Privada com fins lucrativos', ead: true, participantes: 103, valor: 1.881, conceito: 2 },
        { codigo: '87284', ies: 'UNIDERP', municipio: 'Campo Grande', categoria: 'Privada com fins lucrativos', ead: true, participantes: 108, valor: 1.691, conceito: 2 },
        { codigo: '123852', ies: 'UCDB', municipio: 'Campo Grande', categoria: 'Comunitária/Confessional', ead: true, participantes: 17, valor: 1.523, conceito: 2 },
        { codigo: '91707', ies: 'UNIGRAN', municipio: 'Dourados', categoria: 'Privada sem fins lucrativos', ead: true, participantes: 125, valor: 1.507, conceito: 2 },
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
        { codigo: '89333', ies: 'UCDB', municipio: 'Campo Grande', categoria: 'Comunitária/Confessional', ead: true, participantes: 16, valor: 2.525, conceito: 3 },
        { codigo: '1366344', ies: 'UFMS', municipio: 'Nova Andradina', categoria: 'Pública Federal', participantes: 15, valor: 2.497, conceito: 3 },
        { codigo: '15884', ies: 'UFGD', municipio: 'Dourados', categoria: 'Pública Federal', participantes: 36, valor: 2.491, conceito: 3 },
        { codigo: '1385019', ies: 'Insted', municipio: 'Campo Grande', categoria: 'Privada sem fins lucrativos', participantes: 5, valor: 2.371, conceito: 3 },
        { codigo: '105150', ies: 'UNIDERP', municipio: 'Campo Grande', categoria: 'Privada com fins lucrativos', participantes: 4, valor: 2.369, conceito: 3 },
        { codigo: '8150', ies: 'UCDB', municipio: 'Campo Grande', categoria: 'Comunitária/Confessional', participantes: 9, valor: 2.208, conceito: 3 },
        { codigo: '15604', ies: 'UNIGRAN', municipio: 'Dourados', categoria: 'Privada sem fins lucrativos', participantes: 15, valor: 2.11, conceito: 3 },
        { codigo: '95708', ies: 'UEMS', municipio: 'Ponta Porã', categoria: 'Pública Estadual', participantes: 15, valor: 2.103, conceito: 3 },
        { codigo: '17447', ies: 'AEMS', municipio: 'Três Lagoas', categoria: 'Privada sem fins lucrativos', participantes: 6, valor: 1.984, conceito: 3 },
        { codigo: '1562996', ies: 'Unopar', municipio: 'Campo Grande', categoria: 'Privada com fins lucrativos', ead: true, participantes: 76, valor: 1.713, conceito: 2 },
        { codigo: '89309', ies: 'UNIDERP', municipio: 'Campo Grande', categoria: 'Privada com fins lucrativos', ead: true, participantes: 49, valor: 1.701, conceito: 2 },
        { codigo: '98006', ies: 'UNIGRAN', municipio: 'Dourados', categoria: 'Privada sem fins lucrativos', ead: true, participantes: 90, valor: 1.613, conceito: 2 },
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
        { codigo: '1382659', ies: 'UNIDERP', municipio: 'Campo Grande', categoria: 'Privada com fins lucrativos', ead: true, participantes: 5, valor: 1.185, conceito: 2 },
        { codigo: '68319', ies: 'UEMS', municipio: 'Ponta Porã', categoria: 'Pública Estadual', participantes: 10, valor: 1.014, conceito: 2 },
        { codigo: '1481793', ies: 'UNIGRAN', municipio: 'Dourados', categoria: 'Privada sem fins lucrativos', ead: true, participantes: 0, valor: null, conceito: null },
        { codigo: '1576458', ies: 'Unopar', municipio: 'Campo Grande', categoria: 'Privada com fins lucrativos', ead: true, participantes: 0, valor: null, conceito: null },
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
  'Ciências Biológicas': {
    escala: 'proporcao',
    edicoes: {
      2025: [
        { codigo: '15831', ies: 'UFMS', municipio: 'Campo Grande', participantes: 35, acima: 30, valor: 0.857, conceito: 4 },
        { codigo: '15866', ies: 'UFMS', municipio: 'Três Lagoas', participantes: 18, acima: 15, valor: 0.833, conceito: 4 },
        { codigo: '15876', ies: 'UFGD', municipio: 'Dourados', participantes: 12, acima: 10, valor: 0.833, conceito: 4 },
        { codigo: '50933', ies: 'UEMS', municipio: 'Dourados', participantes: 23, acima: 17, valor: 0.739, conceito: 3 },
        { codigo: '15863', ies: 'UFMS', municipio: 'Corumbá', participantes: 27, acima: 18, valor: 0.667, conceito: 3 },
        { codigo: '18381', ies: 'UFMS', municipio: 'Aquidauana', participantes: 17, acima: 11, valor: 0.647, conceito: 3 },
        { codigo: '45715', ies: 'UEMS', municipio: 'Mundo Novo', participantes: 17, acima: 11, valor: 0.647, conceito: 3 },
        { codigo: '45713', ies: 'UEMS', municipio: 'Ivinhema', participantes: 7, acima: 4, valor: 0.571, conceito: 2 },
        { codigo: '1481792', ies: 'UNIGRAN', municipio: 'Dourados', ead: true, participantes: 16, acima: 8, valor: 0.5, conceito: 2 },
        { codigo: '1550896', ies: 'UFGD', municipio: 'Dourados', ead: true, participantes: 10, acima: 1, valor: 0.1, conceito: 1 },
        { codigo: '1404179', ies: 'UNIDERP', municipio: 'Campo Grande', ead: true, participantes: 0, valor: null, conceito: null },
      ],
    },
  },
  'Ciências Sociais': {
    escala: 'proporcao',
    edicoes: {
      2025: [
        { codigo: '1382663', ies: 'UNIDERP', municipio: 'Campo Grande', ead: true, participantes: 2, acima: 2, valor: 1, conceito: 5 },
        { codigo: '1174683', ies: 'UFGD', municipio: 'Dourados', participantes: 5, acima: 5, valor: 1, conceito: 5 },
        { codigo: '123588', ies: 'UEMS', municipio: 'Paranaíba', participantes: 6, acima: 5, valor: 0.833, conceito: 4 },
        { codigo: '121796', ies: 'UFMS', municipio: 'Naviraí', participantes: 4, acima: 3, valor: 0.75, conceito: 4 },
        { codigo: '1642682', ies: 'UEMS', municipio: 'Dourados', ead: true, participantes: 15, acima: 8, valor: 0.533, conceito: 2 },
        { codigo: '113050', ies: 'UEMS', municipio: 'Amambai', participantes: 11, acima: 4, valor: 0.364, conceito: 1 },
      ],
    },
  },
  'Física': {
    escala: 'proporcao',
    edicoes: {
      2025: [
        { codigo: '15832', ies: 'UFMS', municipio: 'Campo Grande', participantes: 7, acima: 6, valor: 0.857, conceito: 4 },
        { codigo: '1258744', ies: 'UFGD', municipio: 'Dourados', participantes: 9, acima: 6, valor: 0.667, conceito: 3 },
        { codigo: '105928', ies: 'UEMS', municipio: 'Dourados', participantes: 12, acima: 5, valor: 0.417, conceito: 2 },
        { codigo: '1260225', ies: 'UFGD', municipio: 'Dourados', ead: true, participantes: 2, acima: 0, valor: 0, conceito: 1 },
      ],
    },
  },
  'Geografia': {
    escala: 'proporcao',
    edicoes: {
      2025: [
        { codigo: '15854', ies: 'UFGD', municipio: 'Dourados', participantes: 4, acima: 4, valor: 1, conceito: 5 },
        { codigo: '150104', ies: 'UEMS', municipio: 'Campo Grande', participantes: 26, acima: 22, valor: 0.846, conceito: 4 },
        { codigo: '15858', ies: 'UFMS', municipio: 'Três Lagoas', participantes: 21, acima: 16, valor: 0.762, conceito: 4 },
        { codigo: '1396230', ies: 'UNIGRAN', municipio: 'Dourados', ead: true, participantes: 13, acima: 9, valor: 0.692, conceito: 3 },
        { codigo: '15844', ies: 'UFMS', municipio: 'Aquidauana', participantes: 14, acima: 9, valor: 0.643, conceito: 3 },
        { codigo: '15864', ies: 'UFMS', municipio: 'Corumbá', participantes: 15, acima: 9, valor: 0.6, conceito: 3 },
        { codigo: '105780', ies: 'UEMS', municipio: 'Jardim', participantes: 7, acima: 4, valor: 0.571, conceito: 2 },
        { codigo: '1298413', ies: 'UNIDERP', municipio: 'Campo Grande', ead: true, participantes: 5, acima: 2, valor: 0.4, conceito: 2 },
      ],
    },
  },
  'História': {
    escala: 'proporcao',
    edicoes: {
      2025: [
        { codigo: '15855', ies: 'UFGD', municipio: 'Dourados', participantes: 38, acima: 36, valor: 0.947, conceito: 5 },
        { codigo: '52121', ies: 'UFMS', municipio: 'Campo Grande', participantes: 45, acima: 42, valor: 0.933, conceito: 5 },
        { codigo: '15859', ies: 'UFMS', municipio: 'Três Lagoas', participantes: 27, acima: 25, valor: 0.926, conceito: 5 },
        { codigo: '1358039', ies: 'UCDB', municipio: 'Campo Grande', ead: true, participantes: 6, acima: 5, valor: 0.833, conceito: 4 },
        { codigo: '15849', ies: 'UFMS', municipio: 'Corumbá', participantes: 8, acima: 5, valor: 0.625, conceito: 3 },
        { codigo: '101300', ies: 'UFMS', municipio: 'Nova Andradina', participantes: 4, acima: 2, valor: 0.5, conceito: 2 },
        { codigo: '1298770', ies: 'UNIDERP', municipio: 'Campo Grande', ead: true, participantes: 6, acima: 3, valor: 0.5, conceito: 2 },
        { codigo: '68265', ies: 'UEMS', municipio: 'Amambai', participantes: 12, acima: 6, valor: 0.5, conceito: 2 },
        { codigo: '1396231', ies: 'UNIGRAN', municipio: 'Dourados', ead: true, participantes: 15, acima: 6, valor: 0.4, conceito: 2 },
        { codigo: '15845', ies: 'UFMS', municipio: 'Aquidauana', participantes: 24, acima: 8, valor: 0.333, conceito: 1 },
      ],
    },
  },
  'Letras-Português e Espanhol': {
    escala: 'proporcao',
    edicoes: {
      2025: [
        { codigo: '28743', ies: 'UFMS', municipio: 'Campo Grande', participantes: 13, acima: 11, valor: 0.846, conceito: 4 },
        { codigo: '122174', ies: 'UFMS', municipio: 'Três Lagoas', participantes: 11, acima: 9, valor: 0.818, conceito: 4 },
        { codigo: '110748', ies: 'UFMS', municipio: 'Corumbá', participantes: 4, acima: 3, valor: 0.75, conceito: 4 },
        { codigo: '150105', ies: 'UEMS', municipio: 'Campo Grande', participantes: 22, acima: 15, valor: 0.682, conceito: 3 },
        { codigo: '89022', ies: 'UEMS', municipio: 'Dourados', participantes: 10, acima: 3, valor: 0.3, conceito: 1 },
        { codigo: '52070', ies: 'UFMS', municipio: 'Aquidauana', participantes: 10, acima: 2, valor: 0.2, conceito: 1 },
        { codigo: '123176', ies: 'UFMS', municipio: 'Campo Grande', ead: true, participantes: 1, valor: null, conceito: null },
      ],
    },
  },
  'Letras-Português e Inglês': {
    escala: 'proporcao',
    edicoes: {
      2025: [
        { codigo: '22508', ies: 'UFMS', municipio: 'Campo Grande', participantes: 30, acima: 28, valor: 0.933, conceito: 5 },
        { codigo: '8159', ies: 'UCDB', municipio: 'Campo Grande', participantes: 7, acima: 4, valor: 0.571, conceito: 2 },
        { codigo: '27696', ies: 'UFMS', municipio: 'Três Lagoas', participantes: 14, acima: 8, valor: 0.571, conceito: 2 },
        { codigo: '89029', ies: 'UEMS', municipio: 'Jardim', participantes: 16, acima: 7, valor: 0.438, conceito: 2 },
        { codigo: '150106', ies: 'UEMS', municipio: 'Campo Grande', participantes: 27, acima: 11, valor: 0.407, conceito: 2 },
        { codigo: '89018', ies: 'UEMS', municipio: 'Dourados', participantes: 20, acima: 7, valor: 0.35, conceito: 1 },
        { codigo: '26668', ies: 'UFMS', municipio: 'Aquidauana', participantes: 15, acima: 5, valor: 0.333, conceito: 1 },
        { codigo: '29513', ies: 'UFGD', municipio: 'Dourados', participantes: 11, acima: 3, valor: 0.273, conceito: 1 },
        { codigo: '89024', ies: 'UEMS', municipio: 'Cassilândia', participantes: 13, acima: 3, valor: 0.231, conceito: 1 },
        { codigo: '87237', ies: 'UNIDERP', municipio: 'Campo Grande', ead: true, participantes: 6, acima: 1, valor: 0.167, conceito: 1 },
        { codigo: '1428482', ies: 'UNIGRAN', municipio: 'Dourados', ead: true, participantes: 12, acima: 0, valor: 0, conceito: 1 },
        { codigo: '29512', ies: 'UFMS', municipio: 'Corumbá', participantes: 4, acima: 0, valor: 0, conceito: 1 },
      ],
    },
  },
  'Matemática': {
    escala: 'proporcao',
    edicoes: {
      2025: [
        { codigo: '45701', ies: 'UEMS', municipio: 'Cassilândia', participantes: 6, acima: 5, valor: 0.833, conceito: 4 },
        { codigo: '15865', ies: 'UFMS', municipio: 'Três Lagoas', participantes: 4, acima: 3, valor: 0.75, conceito: 4 },
        { codigo: '52139', ies: 'UFMS', municipio: 'Paranaíba', participantes: 4, acima: 3, valor: 0.75, conceito: 4 },
        { codigo: '45703', ies: 'UEMS', municipio: 'Nova Andradina', participantes: 7, acima: 5, valor: 0.714, conceito: 3 },
        { codigo: '15833', ies: 'UFMS', municipio: 'Campo Grande', participantes: 15, acima: 9, valor: 0.6, conceito: 3 },
        { codigo: '1598572', ies: 'UFMS', municipio: 'Campo Grande', participantes: 4, acima: 2, valor: 0.5, conceito: 2 },
        { codigo: '1396228', ies: 'UNIGRAN', municipio: 'Dourados', ead: true, participantes: 14, acima: 7, valor: 0.5, conceito: 2 },
        { codigo: '15868', ies: 'UFGD', municipio: 'Dourados', participantes: 13, acima: 4, valor: 0.308, conceito: 1 },
        { codigo: '15862', ies: 'UFMS', municipio: 'Corumbá', participantes: 7, acima: 2, valor: 0.286, conceito: 1 },
        { codigo: '68313', ies: 'UEMS', municipio: 'Dourados', participantes: 5, acima: 1, valor: 0.2, conceito: 1 },
        { codigo: '1298841', ies: 'UNIDERP', municipio: 'Campo Grande', ead: true, participantes: 7, acima: 1, valor: 0.143, conceito: 1 },
        { codigo: '18382', ies: 'UFMS', municipio: 'Aquidauana', participantes: 9, acima: 0, valor: 0, conceito: 1 },
        { codigo: '121792', ies: 'UFMS', municipio: 'Ponta Porã', participantes: 5, acima: 0, valor: 0, conceito: 1 },
        { codigo: '1550199', ies: 'UCDB', municipio: 'Campo Grande', ead: true, participantes: 2, acima: 0, valor: 0, conceito: 1 },
        { codigo: '1576448', ies: 'Unopar', municipio: 'Campo Grande', ead: true, participantes: 0, valor: null, conceito: null },
      ],
    },
  },
  'Pedagogia': {
    escala: 'proporcao',
    edicoes: {
      2025: [
        { codigo: '8160', ies: 'UCDB', municipio: 'Campo Grande', participantes: 8, acima: 7, valor: 0.875, conceito: 4 },
        { codigo: '15842', ies: 'UFMS', municipio: 'Campo Grande', participantes: 30, acima: 26, valor: 0.867, conceito: 4 },
        { codigo: '15861', ies: 'UFMS', municipio: 'Três Lagoas', participantes: 18, acima: 14, valor: 0.778, conceito: 4 },
        { codigo: '15851', ies: 'UFMS', municipio: 'Corumbá', participantes: 30, acima: 23, valor: 0.767, conceito: 4 },
        { codigo: '1292684', ies: 'UFMS', municipio: 'Campo Grande', participantes: 30, acima: 23, valor: 0.767, conceito: 4 },
        { codigo: '1358040', ies: 'UCDB', municipio: 'Campo Grande', ead: true, participantes: 24, acima: 18, valor: 0.75, conceito: 4 },
        { codigo: '113052', ies: 'UEMS', municipio: 'Campo Grande', participantes: 23, acima: 17, valor: 0.739, conceito: 3 },
        { codigo: '113058', ies: 'UEMS', municipio: 'Dourados', participantes: 23, acima: 17, valor: 0.739, conceito: 3 },
        { codigo: '113056', ies: 'UEMS', municipio: 'Paranaíba', participantes: 26, acima: 19, valor: 0.731, conceito: 3 },
        { codigo: '1385020', ies: 'Insted', municipio: 'Campo Grande', participantes: 10, acima: 6, valor: 0.6, conceito: 3 },
        { codigo: '113054', ies: 'UEMS', municipio: 'Maracaju', participantes: 17, acima: 10, valor: 0.588, conceito: 2 },
        { codigo: '1598848', ies: 'UFMS', municipio: 'Campo Grande', participantes: 45, acima: 26, valor: 0.578, conceito: 2 },
        { codigo: '18383', ies: 'UFMS', municipio: 'Aquidauana', participantes: 30, acima: 16, valor: 0.533, conceito: 2 },
        { codigo: '87280', ies: 'UNIDERP', municipio: 'Campo Grande', ead: true, participantes: 52, acima: 27, valor: 0.519, conceito: 2 },
        { codigo: '15857', ies: 'UFGD', municipio: 'Dourados', participantes: 29, acima: 15, valor: 0.517, conceito: 2 },
        { codigo: '91795', ies: 'UNIGRAN', municipio: 'Dourados', ead: true, participantes: 538, acima: 213, valor: 0.396, conceito: 1 },
        { codigo: '17517', ies: 'FIPAR', municipio: 'Paranaíba', participantes: 8, acima: 3, valor: 0.375, conceito: 1 },
        { codigo: '1417220', ies: 'Insted', municipio: 'Campo Grande', ead: true, participantes: 8, acima: 3, valor: 0.375, conceito: 1 },
        { codigo: '1562997', ies: 'Unopar', municipio: 'Campo Grande', ead: true, participantes: 169, acima: 57, valor: 0.337, conceito: 1 },
        { codigo: '1104085', ies: 'UEMS', municipio: 'Dourados', ead: true, participantes: 6, acima: 2, valor: 0.333, conceito: 1 },
        { codigo: '100483', ies: 'AEMS', municipio: 'Três Lagoas', participantes: 6, acima: 2, valor: 0.333, conceito: 1 },
        { codigo: '1270651', ies: 'UFMS', municipio: 'Ponta Porã', participantes: 16, acima: 4, valor: 0.25, conceito: 1 },
        { codigo: '121798', ies: 'UFMS', municipio: 'Naviraí', participantes: 2, acima: 0, valor: 0, conceito: 1 },
      ],
    },
  },
  'Química': {
    escala: 'proporcao',
    edicoes: {
      2025: [
        { codigo: '15834', ies: 'UFMS', municipio: 'Campo Grande', participantes: 6, acima: 5, valor: 0.833, conceito: 4 },
        { codigo: '1174684', ies: 'UFGD', municipio: 'Dourados', participantes: 12, acima: 9, valor: 0.75, conceito: 4 },
        { codigo: '51044', ies: 'UEMS', municipio: 'Naviraí', participantes: 6, acima: 4, valor: 0.667, conceito: 3 },
        { codigo: '50935', ies: 'UEMS', municipio: 'Dourados', participantes: 4, acima: 2, valor: 0.5, conceito: 2 },
      ],
    },
  },
  'Medicina': {
    escala: 'proporcao',
    edicoes: {
      2026: [
        { codigo: '1264844', ies: 'UFMS', municipio: 'Três Lagoas', categoria: 'Pública Federal', participantes: 54, acima: 48, valor: 0.889, conceito: 4 },
        { codigo: '1313341', ies: 'UEMS', municipio: 'Campo Grande', categoria: 'Pública Estadual', participantes: 43, acima: 36, valor: 0.837, conceito: 4 },
        { codigo: '15839', ies: 'UFMS', municipio: 'Campo Grande', categoria: 'Pública Federal', participantes: 81, acima: 66, valor: 0.815, conceito: 4 },
        { codigo: '21542', ies: 'UFGD', municipio: 'Dourados', categoria: 'Pública Federal', participantes: 31, acima: 19, valor: 0.613, conceito: 3 },
        { codigo: '39415', ies: 'UNIDERP', municipio: 'Campo Grande', categoria: 'Privada com fins lucrativos', participantes: 108, acima: 63, valor: 0.583, conceito: 2 },
        { codigo: '1485621', ies: 'Unicesumar', municipio: 'Corumbá', categoria: 'Privada com fins lucrativos', participantes: 28, acima: 13, valor: 0.464, conceito: 2 },
      ],
      2025: [
        { codigo: '1264844', ies: 'UFMS', municipio: 'Três Lagoas', categoria: 'Pública Federal', participantes: 49, acima: 49, valor: 1, conceito: 5 },
        { codigo: '15839', ies: 'UFMS', municipio: 'Campo Grande', categoria: 'Pública Federal', participantes: 82, acima: 76, valor: 0.927, conceito: 5 },
        { codigo: '21542', ies: 'UFGD', municipio: 'Dourados', categoria: 'Pública Federal', participantes: 72, acima: 65, valor: 0.903, conceito: 5 },
        { codigo: '1313341', ies: 'UEMS', municipio: 'Campo Grande', categoria: 'Pública Estadual', participantes: 35, acima: 27, valor: 0.771, conceito: 4 },
        { codigo: '39415', ies: 'UNIDERP', municipio: 'Campo Grande', categoria: 'Privada com fins lucrativos', participantes: 158, acima: 92, valor: 0.582, conceito: 2 },
        { codigo: '1485621', ies: 'Unicesumar', municipio: 'Corumbá', categoria: 'Privada com fins lucrativos', participantes: 57, acima: 27, valor: 0.474, conceito: 2 },
      ],
    },
  },
};
