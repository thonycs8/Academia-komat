# Academia KOMAT

Plataforma de formação técnica independente, em português de Portugal, para apoiar a aprendizagem sobre divisórias, componentes, portas, processos de fábrica e montagem em obra.

## Funcionalidades
- React 19 + TypeScript + Vite; interface responsiva.
- 7 módulos e 26 lições estruturadas.
- Progresso de aprendizagem e checklists guardados no dispositivo.
- Glossário pesquisável e teste de conhecimentos com correcção.
- Biblioteca de documentação pública KOMAT.
- Workflow de publicação automática no GitHub Pages.

## Módulos
1. Fundamentos e segurança
2. Perfis e componentes
3. Sistema KT80 Mono
4. Outros sistemas KOMAT: Simple Elegance, Elegance Glass, Elegance Wood, Linear e paredes móveis
5. Portas e ferragens
6. Processos de fábrica
7. Montagem em obra

## Executar localmente
```bash
npm install
npm run dev
```

## Validar
```bash
npm run build
npm run preview
```

## GitHub Pages
O workflow `.github/workflows/deploy.yml` compila e publica quando há alterações na branch `main`. Em Settings > Pages, seleccionar GitHub Actions como origem de publicação, se ainda não estiver configurada.

URL esperada: https://thonycs8.github.io/Academia-komat/

## Rigor técnico
A aplicação distingue informação de catálogo, boas práticas gerais e assuntos que exigem validação. Os catálogos públicos consultados incluem materiais de anos anteriores; confirmar sempre a versão e especificação actual.

O KT80 Mono está incluído como módulo de estudo, mas não são inventadas secções, encaixes, fixações, tolerâncias nem sequências que não estejam confirmadas em documentação técnica específica.

Os conteúdos genéricos não substituem desenhos aprovados, fichas técnicas, instruções internas, formação de segurança ou instruções de operação de máquinas. Não extrapolar procedimentos entre sistemas.

## Fontes
- https://www.komat.pt/pt/departamentos/divisorias
- https://www.komat.pt/pt/media
- Catálogo de Divisórias KOMAT
- Portefólio Divisórias e Paredes Móveis KOMAT (2021)

Versão 0.2.1 — diagramas conceptuais e revisão do pipeline de publicação.
