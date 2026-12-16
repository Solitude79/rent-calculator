# Rent Calculator

Шаблон на React + TypeScript + Vite с Tailwind CSS v4 и Biome.

## Стек

- React 19 + TypeScript
- Vite 8
- Tailwind CSS v4 (`@tailwindcss/vite`)
- Biome — линтер, форматтер и организация импортов

## Настройка

- `biome.json` — конфиг Biome, включая сортировку Tailwind-классов и React-правила.
  Путь к стилям для Tailwind-правил: `./src/index.css`.
- `vite.config.ts` — подключены плагины `@vitejs/plugin-react` и `@tailwindcss/vite`.
- `src/index.css` — точка входа Tailwind (`@import "tailwindcss";`).
- `tsconfig.app.json` / `tsconfig.node.json` — строгий TypeScript (`strict: true`).
- Рекомендуемое расширение для VS Code: `biomejs.biome` (форматирование при сохранении).
