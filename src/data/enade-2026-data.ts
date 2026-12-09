export type Grau = "Licenciatura" | "Bacharelado" | "Tecnológico";

export interface Enade2026Item {
  codigo: string;
  curso: string;
  unidade: string;
  grau: Grau;
  inscritos: number;
  /** Curso EaD em extinção */
  ead?: boolean;
}

export const enade2026: Enade2026Item[] = [
  { codigo: "68321", curso: "Ciência da Computação", unidade: "Dourados", grau: "Bacharelado", inscritos: 29 },
  { codigo: "1613948", curso: "Ciências Biológicas", unidade: "Campo Grande", grau: "Bacharelado", inscritos: 22 },
  { codigo: "50933", curso: "Ciências Biológicas", unidade: "Dourados", grau: "Licenciatura", inscritos: 34 },
  { codigo: "1190631", curso: "Ciências Biológicas", unidade: "Dourados", grau: "Bacharelado", inscritos: 18 },
  { codigo: "45713", curso: "Ciências Biológicas", unidade: "Ivinhema", grau: "Licenciatura", inscritos: 6 },
  { codigo: "45715", curso: "Ciências Biológicas", unidade: "Mundo Novo", grau: "Licenciatura", inscritos: 14 },
  { codigo: "113050", curso: "Ciências Sociais", unidade: "Amambaí", grau: "Licenciatura", inscritos: 18 },
  { codigo: "123588", curso: "Ciências Sociais", unidade: "Paranaíba", grau: "Licenciatura", inscritos: 11 },
  { codigo: "1514400", curso: "Dança", unidade: "Campo Grande", grau: "Licenciatura", inscritos: 29 },
  { codigo: "1117933", curso: "Engenharia Ambiental e Sanitária", unidade: "Dourados", grau: "Bacharelado", inscritos: 24 },
  { codigo: "1314210", curso: "Engenharia de Alimentos", unidade: "Naviraí", grau: "Bacharelado", inscritos: 12 },
  { codigo: "105928", curso: "Física", unidade: "Dourados", grau: "Licenciatura", inscritos: 10 },
  { codigo: "150104", curso: "Geografia", unidade: "Campo Grande", grau: "Licenciatura", inscritos: 44 },
  { codigo: "105780", curso: "Geografia", unidade: "Jardim", grau: "Licenciatura", inscritos: 37 },
  { codigo: "5000475", curso: "Gestão Ambiental", unidade: "Mundo Novo", grau: "Tecnológico", inscritos: 19 },
  { codigo: "68265", curso: "História", unidade: "Amambaí", grau: "Licenciatura", inscritos: 10 },
  { codigo: "1613947", curso: "História", unidade: "Campo Grande", grau: "Licenciatura", inscritos: 13 },
  { codigo: "150105", curso: "Letras - Português e Espanhol", unidade: "Campo Grande", grau: "Licenciatura", inscritos: 26 },
  { codigo: "89022", curso: "Letras - Português e Espanhol", unidade: "Dourados", grau: "Licenciatura", inscritos: 17 },
  { codigo: "150106", curso: "Letras - Português e Inglês", unidade: "Campo Grande", grau: "Licenciatura", inscritos: 14 },
  { codigo: "89024", curso: "Letras - Português e Inglês", unidade: "Cassilândia", grau: "Licenciatura", inscritos: 14 },
  { codigo: "89018", curso: "Letras - Português e Inglês", unidade: "Dourados", grau: "Licenciatura", inscritos: 15 },
  { codigo: "89029", curso: "Letras - Português e Inglês", unidade: "Jardim", grau: "Licenciatura", inscritos: 24 },
  { codigo: "45701", curso: "Matemática", unidade: "Cassilândia", grau: "Licenciatura", inscritos: 9 },
  { codigo: "68313", curso: "Matemática", unidade: "Dourados", grau: "Licenciatura", inscritos: 9 },
  { codigo: "45703", curso: "Matemática", unidade: "Nova Andradina", grau: "Licenciatura", inscritos: 10 },
  { codigo: "1313341", curso: "Medicina (4º Ano)", unidade: "Campo Grande", grau: "Bacharelado", inscritos: 56 },
  { codigo: "1313341", curso: "Medicina (6º Ano)", unidade: "Campo Grande", grau: "Bacharelado", inscritos: 44 },
  { codigo: "113052", curso: "Pedagogia", unidade: "Campo Grande", grau: "Licenciatura", inscritos: 39 },
  { codigo: "113058", curso: "Pedagogia", unidade: "Dourados", grau: "Licenciatura", inscritos: 25 },
  { codigo: "113054", curso: "Pedagogia", unidade: "Maracaju", grau: "Licenciatura", inscritos: 19 },
  { codigo: "113056", curso: "Pedagogia", unidade: "Paranaíba", grau: "Licenciatura", inscritos: 5 },
  { codigo: "50935", curso: "Química", unidade: "Dourados", grau: "Licenciatura", inscritos: 4 },
  { codigo: "51044", curso: "Química", unidade: "Naviraí", grau: "Licenciatura", inscritos: 9 },
  { codigo: "95706", curso: "Sistemas de Informação", unidade: "Dourados", grau: "Bacharelado", inscritos: 15 },
  { codigo: "1585975", curso: "Sistemas de Informação", unidade: "Nova Andradina", grau: "Bacharelado", inscritos: 4 },
  { codigo: "1514401", curso: "Teatro", unidade: "Campo Grande", grau: "Licenciatura", inscritos: 17 },
  { codigo: "1642682", curso: "Ciências Sociais", unidade: "Vários municípios", grau: "Licenciatura", inscritos: 71, ead: true },
  { codigo: "1104085", curso: "Pedagogia", unidade: "Vários municípios", grau: "Licenciatura", inscritos: 71, ead: true },
];
