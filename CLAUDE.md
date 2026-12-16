@AGENTS.md

# Portal de Indicadores de Ensino (UEMS)

Painel publicado em https://diges-uems.github.io/indicadores/ (GitHub Pages, export estático com basePath `/indicadores`). O deploy roda pelo workflow "Deploy to GitHub Pages" a cada push na `main`.

## Pendente: planilha mãe

Criar uma **planilha mãe** que seja a fonte única dos dados e atualize o site. Hoje os dados são digitados à mão nos arquivos `.ts` de `src/data/`. A ideia é:

1. Uma planilha (xlsx ou Google Sheets) com uma aba por conjunto de dados: ENADE por ano, IDD, CPC, médias nacionais, grau dos cursos e cursos extintos.
2. Um script que lê a planilha e gera os arquivos de `src/data/` (sem editar à mão).
3. Atualizar o site = preencher a planilha, rodar o script e fazer push na `main`.

Antes de começar, confirmar com o usuário o formato (xlsx no repositório ou Google Sheets) e o layout das abas.

## Onde ficam os dados

- `src/data/enade-2025-data.ts`: ENADE 2025 por curso (conceito, inscritos, participantes, `percentualAcimaPadrao1` nas licenciaturas e Medicina, `conceitoContinuo` nos bacharelados, `extinto`, `observacao`).
- `src/data/course-data.ts`: histórico por curso (`enade`, `idd`, `cpc` de 2021, 2022, 2023 e 2025), usado nos modais.
- `src/data/grau-map.ts`: grau de cada código de curso (Licenciatura, Bacharelado, Tecnológico).
- `src/data/ranking-ms.ts`: ranking estadual (MS) por área, usado na aba "Comparativo MS" do modal (sub-abas 2026 e 2025). Bacharelados (Administração, Ciências Contábeis, Ciências Econômicas, Direito) e licenciaturas de 2025, Medicina (Enamed 2025 e 2026). Gerado das planilhas do INEP. A conta de "quantos alunos faltam" fica em `src/lib/sinaes/faixa.ts`.
- `src/data/national-benchmarks.ts`: médias nacionais por área (ainda do ciclo 2021-2023).

## Regras do ENADE 2025

- Licenciaturas: proporção de concluintes no Básico ou acima, de 0 a 1 (INEP, Nota Técnica nº 8/2026).
- Medicina (Enamed): proporção de concluintes Proficientes, de 0 a 1, mínimo de 10 participantes (INEP, Nota Técnica nº 40/2025).
- Faixas para as duas: 1 < 0,400; 2 até 0,599; 3 até 0,749; 4 até 0,899; 5 a partir de 0,900.
- Bacharelados e tecnológicos: conceito contínuo de 0 a 5 padronizado por área. Faixas: 0,945 / 1,945 / 2,945 / 3,945.
- 2024 não terá nota divulgada e foi retirado do portal.
- IDD e CPC de 2025 ainda não saíram; o modal mostra os do ciclo 2021-2023 com aviso.
- As notas do ciclo 2021-2023 usam outra metodologia e não devem ser comparadas com 2025 (por isso não há coluna de variação nos modais).

## Fluxo de trabalho

- Verificar com `npx tsc --noEmit` e `npx eslint <arquivo>` antes de commitar.
- `next dev` reescreve o `AGENTS.md`; desfazer com `git checkout -- AGENTS.md` antes de commitar.
- Mudanças vão por PR para a `main`, e o merge só acontece com o ok do usuário.
