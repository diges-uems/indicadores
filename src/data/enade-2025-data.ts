export interface Enade2025Entry {
  area: string;
  codigoArea: number;
  codigo: string;
  municipio: string;
  modalidade: string;
  conceito: number | null; // Integer concept 1-5; null = SC (sem conceito)
  extinto?: boolean; // Curso extinto: fica sempre no fim da tabela, fora de filtros e ordenação
  observacao?: string; // Shown as a tooltip balloon (e.g. why the course has no concept)
  concluintesInscritos: number;
  concluintesParticipantes: number;
  concluinteAcimaBasico?: number; // Licenciaturas only
  percentualAcimaPadrao1?: number; // Licenciaturas only. 0-1 range, e.g., 0.833 = 83.3%
  conceitoContinuo?: number; // Bacharelados: Conceito Enade (Contínuo) from INEP
  edicao?: number; // Edição do resultado mostrado (padrão 2025; Medicina/Enamed é anual)
  anterior?: { ano: number; valor: number; conceito: number }; // Resultado da edição anterior (proporção 0 a 1)
  mediaNacional?: number; // Média nacional da área na mesma edição e escala (cursos com conceito)
}

// Only the courses with 2025 ENADE results — official INEP data
export const enade2025Data: Enade2025Entry[] = [
  // Licenciaturas
  { area: 'Matemática', codigoArea: 702, codigo: '45701', municipio: 'Cassilândia', modalidade: 'Presencial', conceito: 4, concluintesInscritos: 7, concluintesParticipantes: 6, concluinteAcimaBasico: 5, percentualAcimaPadrao1: 0.833, mediaNacional: 0.487 },
  { area: 'Geografia', codigoArea: 3002, codigo: '150104', municipio: 'Campo Grande', modalidade: 'Presencial', conceito: 4, concluintesInscritos: 40, concluintesParticipantes: 26, concluinteAcimaBasico: 22, percentualAcimaPadrao1: 0.846, mediaNacional: 0.720 },
  { area: 'Ciências Sociais', codigoArea: 5402, codigo: '123588', municipio: 'Paranaíba', modalidade: 'Presencial', conceito: 4, concluintesInscritos: 7, concluintesParticipantes: 6, concluinteAcimaBasico: 5, percentualAcimaPadrao1: 0.833, mediaNacional: 0.894 },
  { area: 'Medicina', codigoArea: 12, codigo: '1313341', municipio: 'Campo Grande', modalidade: 'Presencial', conceito: 4, concluintesInscritos: 44, concluintesParticipantes: 43, concluinteAcimaBasico: 36, percentualAcimaPadrao1: 0.837, edicao: 2026, anterior: { ano: 2025, valor: 0.771, conceito: 4 }, mediaNacional: 0.743 },
  { area: 'Matemática', codigoArea: 702, codigo: '45703', municipio: 'Nova Andradina', modalidade: 'Presencial', conceito: 3, concluintesInscritos: 7, concluintesParticipantes: 7, concluinteAcimaBasico: 5, percentualAcimaPadrao1: 0.714, mediaNacional: 0.487 },
  { area: 'Letras-Português e Espanhol', codigoArea: 906, codigo: '150105', municipio: 'Campo Grande', modalidade: 'Presencial', conceito: 3, concluintesInscritos: 32, concluintesParticipantes: 22, concluinteAcimaBasico: 15, percentualAcimaPadrao1: 0.682, mediaNacional: 0.754 },
  { area: 'Química', codigoArea: 1502, codigo: '51044', municipio: 'Naviraí', modalidade: 'Presencial', conceito: 3, concluintesInscritos: 12, concluintesParticipantes: 6, concluinteAcimaBasico: 4, percentualAcimaPadrao1: 0.667, mediaNacional: 0.714 },
  { area: 'Ciências Biológicas', codigoArea: 1602, codigo: '45715', municipio: 'Mundo Novo', modalidade: 'Presencial', conceito: 3, concluintesInscritos: 17, concluintesParticipantes: 17, concluinteAcimaBasico: 11, percentualAcimaPadrao1: 0.647, mediaNacional: 0.752 },
  { area: 'Ciências Biológicas', codigoArea: 1602, codigo: '50933', municipio: 'Dourados', modalidade: 'Presencial', conceito: 3, concluintesInscritos: 27, concluintesParticipantes: 23, concluinteAcimaBasico: 17, percentualAcimaPadrao1: 0.739, mediaNacional: 0.752 },
  { area: 'Pedagogia', codigoArea: 2001, codigo: '113052', municipio: 'Campo Grande', modalidade: 'Presencial', conceito: 3, concluintesInscritos: 28, concluintesParticipantes: 23, concluinteAcimaBasico: 17, percentualAcimaPadrao1: 0.739, mediaNacional: 0.668 },
  { area: 'Pedagogia', codigoArea: 2001, codigo: '113056', municipio: 'Paranaíba', modalidade: 'Presencial', conceito: 3, concluintesInscritos: 29, concluintesParticipantes: 26, concluinteAcimaBasico: 19, percentualAcimaPadrao1: 0.731, mediaNacional: 0.668 },
  { area: 'Pedagogia', codigoArea: 2001, codigo: '113058', municipio: 'Dourados', modalidade: 'Presencial', conceito: 3, concluintesInscritos: 26, concluintesParticipantes: 23, concluinteAcimaBasico: 17, percentualAcimaPadrao1: 0.739, mediaNacional: 0.668 },
  { area: 'Letras-Português e Inglês', codigoArea: 905, codigo: '89029', municipio: 'Jardim', modalidade: 'Presencial', conceito: 2, concluintesInscritos: 23, concluintesParticipantes: 16, concluinteAcimaBasico: 7, percentualAcimaPadrao1: 0.438, mediaNacional: 0.516 },
  { area: 'Letras-Português e Inglês', codigoArea: 905, codigo: '150106', municipio: 'Campo Grande', modalidade: 'Presencial', conceito: 2, concluintesInscritos: 37, concluintesParticipantes: 27, concluinteAcimaBasico: 11, percentualAcimaPadrao1: 0.407, mediaNacional: 0.516 },
  { area: 'Física', codigoArea: 1402, codigo: '105928', municipio: 'Dourados', modalidade: 'Presencial', conceito: 2, concluintesInscritos: 15, concluintesParticipantes: 12, concluinteAcimaBasico: 5, percentualAcimaPadrao1: 0.417, mediaNacional: 0.579 },
  { area: 'Química', codigoArea: 1502, codigo: '50935', municipio: 'Dourados', modalidade: 'Presencial', conceito: 2, concluintesInscritos: 5, concluintesParticipantes: 4, concluinteAcimaBasico: 2, percentualAcimaPadrao1: 0.5, mediaNacional: 0.714 },
  { area: 'Ciências Biológicas', codigoArea: 1602, codigo: '45713', municipio: 'Ivinhema', modalidade: 'Presencial', conceito: 2, concluintesInscritos: 8, concluintesParticipantes: 7, concluinteAcimaBasico: 4, percentualAcimaPadrao1: 0.571, mediaNacional: 0.752 },
  { area: 'Pedagogia', codigoArea: 2001, codigo: '113054', municipio: 'Maracaju', modalidade: 'Presencial', conceito: 2, concluintesInscritos: 19, concluintesParticipantes: 17, concluinteAcimaBasico: 10, percentualAcimaPadrao1: 0.588, mediaNacional: 0.668 },
  { area: 'História', codigoArea: 2402, codigo: '68265', municipio: 'Amambaí', modalidade: 'Presencial', conceito: 2, concluintesInscritos: 13, concluintesParticipantes: 12, concluinteAcimaBasico: 6, percentualAcimaPadrao1: 0.5, mediaNacional: 0.788 },
  { area: 'Geografia', codigoArea: 3002, codigo: '105780', municipio: 'Jardim', modalidade: 'Presencial', conceito: 2, concluintesInscritos: 19, concluintesParticipantes: 7, concluinteAcimaBasico: 4, percentualAcimaPadrao1: 0.571, mediaNacional: 0.720 },
  { area: 'Ciências Sociais', codigoArea: 5402, codigo: '1642682', municipio: 'EaD', modalidade: 'EaD', conceito: 2, concluintesInscritos: 20, concluintesParticipantes: 15, concluinteAcimaBasico: 8, percentualAcimaPadrao1: 0.533, mediaNacional: 0.894 },
  { area: 'Matemática', codigoArea: 702, codigo: '68313', municipio: 'Dourados', modalidade: 'Presencial', conceito: 1, concluintesInscritos: 6, concluintesParticipantes: 5, concluinteAcimaBasico: 1, percentualAcimaPadrao1: 0.2, mediaNacional: 0.487 },
  { area: 'Letras-Português e Inglês', codigoArea: 905, codigo: '89018', municipio: 'Dourados', modalidade: 'Presencial', conceito: 1, concluintesInscritos: 22, concluintesParticipantes: 20, concluinteAcimaBasico: 7, percentualAcimaPadrao1: 0.35, mediaNacional: 0.516 },
  { area: 'Letras-Português e Inglês', codigoArea: 905, codigo: '89024', municipio: 'Cassilândia', modalidade: 'Presencial', conceito: 1, concluintesInscritos: 16, concluintesParticipantes: 13, concluinteAcimaBasico: 3, percentualAcimaPadrao1: 0.231, mediaNacional: 0.516 },
  { area: 'Letras-Português e Espanhol', codigoArea: 906, codigo: '89022', municipio: 'Dourados', modalidade: 'Presencial', conceito: 1, concluintesInscritos: 13, concluintesParticipantes: 10, concluinteAcimaBasico: 3, percentualAcimaPadrao1: 0.3, mediaNacional: 0.754 },
  { area: 'Pedagogia', codigoArea: 2001, codigo: '1104085', municipio: 'EaD', modalidade: 'EaD', conceito: 1, concluintesInscritos: 8, concluintesParticipantes: 6, concluinteAcimaBasico: 2, percentualAcimaPadrao1: 0.333, mediaNacional: 0.668 },
  { area: 'Ciências Sociais', codigoArea: 5402, codigo: '113050', municipio: 'Amambaí', modalidade: 'Presencial', conceito: 1, concluintesInscritos: 23, concluintesParticipantes: 11, concluinteAcimaBasico: 4, percentualAcimaPadrao1: 0.364, mediaNacional: 0.894 },
  // Bacharelados — INEP, Conceito Enade 2025 (Bacharelados e Tecnólogos), divulgação de 10/12/2026
  { area: 'Direito', codigoArea: 2, codigo: '17766', municipio: 'Dourados', modalidade: 'Presencial', conceito: 5, concluintesInscritos: 28, concluintesParticipantes: 25, conceitoContinuo: 4.133 },
  { area: 'Direito', codigoArea: 2, codigo: '17762', municipio: 'Paranaíba', modalidade: 'Presencial', conceito: 4, concluintesInscritos: 49, concluintesParticipantes: 34, conceitoContinuo: 3.570 },
  { area: 'Direito', codigoArea: 2, codigo: '68315', municipio: 'Naviraí', modalidade: 'Presencial', conceito: 4, concluintesInscritos: 41, concluintesParticipantes: 29, conceitoContinuo: 2.966 },
  { area: 'Ciências Contábeis', codigoArea: 22, codigo: '95708', municipio: 'Ponta Porã', modalidade: 'Presencial', conceito: 3, concluintesInscritos: 15, concluintesParticipantes: 15, conceitoContinuo: 2.103 },
  { area: 'Administração', codigoArea: 1, codigo: '113045', municipio: 'Ponta Porã', modalidade: 'Presencial', conceito: 3, concluintesInscritos: 33, concluintesParticipantes: 20, conceitoContinuo: 2.130 },
  { area: 'Ciências Econômicas', codigoArea: 13, codigo: '68319', municipio: 'Ponta Porã', modalidade: 'Presencial', conceito: 2, concluintesInscritos: 12, concluintesParticipantes: 10, conceitoContinuo: 1.014 },
  // Tecnológicos — mesma planilha INEP
  { area: 'Logística', codigoArea: 94, codigo: '1591584', municipio: 'Jardim', modalidade: 'Presencial', conceito: null, concluintesInscritos: 3, concluintesParticipantes: 0, extinto: true, observacao: 'Sem conceito (SC): nenhum dos 3 concluintes inscritos participou da prova do ENADE 2025.' },
  { area: 'Administração', codigoArea: 1, codigo: '113047', municipio: 'Maracaju', modalidade: 'Presencial', conceito: 2, concluintesInscritos: 26, concluintesParticipantes: 20, conceitoContinuo: 1.340 },
];
