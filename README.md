# Калькулятор посуточной аренды квартир

Виджет для расчёта чистого дохода от посуточной аренды квартиры: выручка,
комиссии площадок, налоги, высокий сезон, сравнение с долгосрочной арендой и
точка окупаемости в ночах.

Оформление — в фирменном стиле [JULS APART](https://julsapart.com/): тёмный
изумрудный фон, золотая фольга и тонкие линии, шрифты Prata и Manrope.

Спецификация: [plan/Spec.md](plan/Spec.md) · План: [plan/Plan.md](plan/Plan.md)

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
  токены (цвета, шрифты Prata/Manrope), `@font-face` и декоративные классы
  (`.dr-card`, `.dr-foil`, `.dr-grain`).
- `public/fonts/`, `public/logo-icon.png`, `public/favicon-32.png` — шрифты и
  иконки для оформления в стиле JULS APART.
- `src/calculator/` — типы, дефолты, чистые расчёты (`parse.ts`, `format.ts`, `calc.ts`, `model.ts`) и UI-компоненты.
- Рекомендуемое расширение для VS Code: `biomejs.biome`.
