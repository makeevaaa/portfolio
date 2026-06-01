# DevProfile Hub

Адаптивный карьерный хаб веб-разработчика — практическая часть магистерской ВКР.

## Стек

Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS 4, Framer Motion, Lucide React, transformers.js, Ollama.

## Возможности

- Профиль разработчика, навыки по категориям, проекты с фильтрацией по технологиям.
- Матрица «навык → проекты» — для каждого навыка показывает подтверждающие проекты.
- Семантический поиск проектов через локальные embeddings (`transformers.js`, модель `paraphrase-multilingual-MiniLM-L12-v2`) — работает в браузере.
- AI Match Score — анализ соответствия портфолио вакансии через локальный LLM (Ollama, модель `llama3.2:3b`) — работает только при локальном запуске.
- Адаптивный mobile-first интерфейс, lighthouse-показатели 100/96/100/100 desktop и 96/96/100/100 mobile.

## Запуск локально

```bash
npm install
npm run dev
# http://localhost:3000
```

Для модуля AI Match Score установите [Ollama](https://ollama.com) и модель:

```bash
ollama pull llama3.2:3b
ollama serve
```

Скопируйте файл `.env.example` в `.env.local` и при необходимости отредактируйте.

## Production-сборка

```bash
npm run build
npm run start
```

## Деплой на Vercel

См. [DEPLOY.md](./DEPLOY.md).

## Лицензия

Учебный проект. Используется в магистерской ВКР НИТУ МИСИС.
