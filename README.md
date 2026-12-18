# Калькулятор посуточной аренды квартир

Виджет для расчёта чистого дохода от посуточной аренды квартиры: выручка,
комиссии площадок, налоги, высокий сезон, сравнение с долгосрочной арендой и
точка окупаемости в ночах.

## Стек

- React 19 + TypeScript
- Vite 8
- Tailwind CSS v4 (`@tailwindcss/vite`)
- Vitest + jsdom + Testing Library
- Biome — линтер, форматтер и организация импортов

## Запуск

```bash
npm install
npm run dev
```

## Скрипты

```bash
npm run dev         # dev-сервер
npm test            # тесты (vitest run)
npm run test:watch  # тесты в watch-режиме
npm run build       # проверка типов + production-сборка
npm run preview     # предпросмотр сборки
npm run typecheck   # проверка типов (tsc -b)
npm run lint        # biome check
npm run check:fix   # biome check --write (автоисправления)
npm run format      # biome format --write
```

## Настройка

- `biome.json` — конфиг Biome, включая сортировку Tailwind-классов и React-правила.
  Путь к стилям для Tailwind-правил: `./src/index.css`.
- `vite.config.ts` — плагины `@vitejs/plugin-react`, `@tailwindcss/vite` и настройки Vitest.
- `src/index.css` — точка входа Tailwind (`@import "tailwindcss";`), фирменные
  токены бренда Juls Apart (цвета, шрифты Jost/Manrope), `@font-face` и классы
  карточек (`.dr-card`, `.dr-card-core`).
- `src/calculator/` — типы, дефолты, чистые расчёты (`parse.ts`, `format.ts`, `calc.ts`, `model.ts`) и UI-компоненты.
- Рекомендуемое расширение для VS Code: `biomejs.biome`.
