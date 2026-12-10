/** Previsão dos ciclos 2027 e 2028 (2026 está em enade-2026-data.ts). */
export interface ForecastItem {
  curso: string;
  campus: string;
  area: string;
  ano: 2027 | 2028;
}

export const forecastData: ForecastItem[] = [
  { curso: 'Agronomia', campus: 'Aquidauana', area: 'Agricultura, silvicultura, pesca e veterinária', ano: 2027 },
  { curso: 'Agronomia', campus: 'Cassilândia', area: 'Agricultura, silvicultura, pesca e veterinária', ano: 2027 },
  { curso: 'Agronomia', campus: 'Maracaju', area: 'Agricultura, silvicultura, pesca e veterinária', ano: 2027 },
  { curso: 'Agronomia', campus: 'Mundo Novo', area: 'Agricultura, silvicultura, pesca e veterinária', ano: 2027 },
  { curso: 'Zootecnia', campus: 'Aquidauana', area: 'Agricultura, silvicultura, pesca e veterinária', ano: 2027 },
  { curso: 'Enfermagem', campus: 'Dourados', area: 'Saúde e bem-estar', ano: 2027 },
  { curso: 'Fonoaudiologia', campus: 'Campo Grande', area: 'Saúde e bem-estar', ano: 2027 },
  { curso: 'Psicologia', campus: 'Campo Grande', area: 'Ciências sociais, comunicação e informação', ano: 2027 },
  { curso: 'Psicologia', campus: 'Coxim', area: 'Ciências sociais, comunicação e informação', ano: 2027 },
  { curso: 'Turismo', campus: 'Campo Grande', area: 'Serviços', ano: 2027 },
  { curso: 'Turismo', campus: 'Dourados', area: 'Serviços', ano: 2027 },
  { curso: 'Administração', campus: 'Maracaju', area: 'Negócios, administração e direito', ano: 2028 },
  { curso: 'Administração', campus: 'Ponta Porã', area: 'Negócios, administração e direito', ano: 2028 },
  { curso: 'Administração Pública', campus: 'Campo Grande', area: 'Negócios, administração e direito', ano: 2028 },
  { curso: 'Ciências Contábeis', campus: 'Ponta Porã', area: 'Negócios, administração e direito', ano: 2028 },
  { curso: 'Ciências Econômicas', campus: 'Ponta Porã', area: 'Ciências sociais, comunicação e informação', ano: 2028 },
  { curso: 'Direito', campus: 'Aquidauana', area: 'Negócios, administração e direito', ano: 2028 },
  { curso: 'Direito', campus: 'Bataguassu', area: 'Negócios, administração e direito', ano: 2028 },
  { curso: 'Direito', campus: 'Campo Grande', area: 'Negócios, administração e direito', ano: 2028 },
  { curso: 'Direito (Caso especial - 2 turmas)', campus: 'Cassilândia', area: 'Negócios, administração e direito', ano: 2028 },
  { curso: 'Direito', campus: 'Dourados', area: 'Negócios, administração e direito', ano: 2028 },
  { curso: 'Direito', campus: 'Jardim', area: 'Negócios, administração e direito', ano: 2028 },
  { curso: 'Direito', campus: 'Naviraí', area: 'Negócios, administração e direito', ano: 2028 },
  { curso: 'Direito', campus: 'Paranaíba', area: 'Negócios, administração e direito', ano: 2028 },
];
