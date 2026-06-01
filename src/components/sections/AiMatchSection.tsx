"use client";

import { Brain, CheckCircle, XCircle } from "lucide-react";
import { useState } from "react";

import { SectionTitle } from "@/components/ui/SectionTitle";
import { PROFILE } from "@/data/profile";
import { PROJECTS } from "@/data/projects";
import { SKILLS } from "@/data/skills";
import { cn } from "@/lib/utils";
import type { AiMatchRequest, AiMatchResponse } from "@/app/api/ai-match/route";

export function AiMatchSection() {
  const [jobDescription, setJobDescription] = useState("");
  const [result, setResult] = useState<AiMatchResponse | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  async function handleAnalyze() {
    if (jobDescription.trim().length < 30) {
      setResult({
        ok: false,
        error: "Описание вакансии слишком короткое (нужно минимум 30 символов).",
      });
      return;
    }
    setIsLoading(true);
    setResult(null);
    const payload: AiMatchRequest = {
      jobDescription,
      profile: {
        name: PROFILE.name,
        role: PROFILE.role,
        primaryStack: PROFILE.primaryStack,
      },
      projects: PROJECTS.map((p) => ({
        id: p.id,
        title: p.title,
        stack: p.stack,
        skills: p.skills,
      })),
      skills: SKILLS.map((s) => ({ id: s.id, name: s.name, category: s.category })),
    };
    try {
      const response = await fetch("/api/ai-match", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = (await response.json()) as AiMatchResponse;
      setResult(data);
    } catch (error) {
      setResult({ ok: false, error: `Ошибка запроса: ${(error as Error).message}` });
    } finally {
      setIsLoading(false);
    }
  }

  const matchedSkills = result?.matchedSkills ?? [];
  const missingSkills = result?.missingSkills ?? [];
  const topProjects = result?.topProjects ?? [];
  const matchColor = (result?.matchPercent ?? 0) >= 70
    ? "text-emerald-700"
    : (result?.matchPercent ?? 0) >= 40
      ? "text-amber-700"
      : "text-rose-700";

  return (
    <section id="ai-match" className="bg-gradient-to-br from-violet-50 via-white to-sky-50 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl xl:max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionTitle
          eyebrow="AI Match Score"
          title="Анализ соответствия вакансии через локальный ИИ"
          description="Вставьте описание вакансии — локальный LLM-агент (Ollama, llama3.2:3b) проанализирует требования и подберёт релевантные проекты из портфолио. Все обращения проходят через локальный сервер; данные не покидают компьютер."
        />

        {process.env.NEXT_PUBLIC_OLLAMA_AVAILABLE !== "true" && (
          <div className="mb-6 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900">
            <p className="font-medium">Модуль работает только при локальном запуске.</p>
            <p className="mt-1">
              На публичном деплое (Vercel) LLM недоступен. Чтобы попробовать модуль, склонируйте репозиторий, установите Ollama и запустите команды:{" "}
              <code className="rounded bg-amber-100 px-1 py-0.5">ollama pull llama3.2:3b</code>{" "}
              и{" "}
              <code className="rounded bg-amber-100 px-1 py-0.5">ollama serve</code>, затем поднимите приложение командой{" "}
              <code className="rounded bg-amber-100 px-1 py-0.5">npm run dev</code>.
            </p>
          </div>
        )}

        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <label
            htmlFor="ai-match-jd"
            className="block text-sm font-medium text-slate-700"
          >
            Описание вакансии
          </label>
          <textarea
            id="ai-match-jd"
            value={jobDescription}
            onChange={(e) => setJobDescription(e.target.value)}
            placeholder="Пример: Ищем Frontend-разработчика на React/Next.js с опытом TypeScript, адаптивной вёрстки, доступности и SEO. Опыт работы с Tailwind CSS приветствуется."
            className="mt-2 min-h-32 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-base text-slate-900 focus:border-violet-500 focus:outline-none focus:ring-2 focus:ring-violet-500/20"
          />
          <button
            type="button"
            onClick={handleAnalyze}
            disabled={isLoading}
            className={cn(
              "mt-4 inline-flex items-center gap-2 rounded-full px-6 py-2.5 text-sm font-medium transition-colors",
              isLoading
                ? "bg-slate-200 text-slate-500"
                : "bg-violet-600 text-white hover:bg-violet-700",
            )}
          >
            <Brain size={16} aria-hidden />
            {isLoading ? "Анализ через Ollama…" : "Проанализировать вакансию"}
          </button>
        </div>

        {result && !result.ok && (
          <div className="mt-6 rounded-lg bg-rose-50 px-4 py-3 text-sm text-rose-800">
            <p className="font-medium">Не удалось получить ответ от модели.</p>
            <p className="mt-1">{result.error}</p>
            <p className="mt-2 text-xs">
              Подготовка к запуску: установите Ollama и модель командой <code className="rounded bg-rose-100 px-1 py-0.5">ollama pull llama3.2:3b</code>, затем запустите Ollama командой <code className="rounded bg-rose-100 px-1 py-0.5">ollama serve</code>.
            </p>
          </div>
        )}

        {result?.ok && (
          <div className="mt-8 grid gap-4 lg:grid-cols-2">
            <div className="rounded-2xl border border-slate-200 bg-white p-6">
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                Общая оценка соответствия
              </p>
              <p className={cn("mt-2 text-6xl font-semibold tabular-nums", matchColor)}>
                {result.matchPercent ?? 0}
              </p>
              {result.summary && (
                <p className="mt-4 text-sm leading-relaxed text-slate-700">{result.summary}</p>
              )}
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-6">
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                Совпавшие и недостающие навыки
              </p>
              <div className="mt-3">
                <p className="flex items-center gap-1 text-xs font-medium text-emerald-700">
                  <CheckCircle size={14} aria-hidden /> Match
                </p>
                <ul className="mt-1 flex flex-wrap gap-1.5">
                  {matchedSkills.length === 0 && (
                    <li className="text-sm text-slate-500">—</li>
                  )}
                  {matchedSkills.map((s) => (
                    <li
                      key={s}
                      className="inline-flex items-center rounded-full bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-700"
                    >
                      {s}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-4">
                <p className="flex items-center gap-1 text-xs font-medium text-rose-700">
                  <XCircle size={14} aria-hidden /> Gap
                </p>
                <ul className="mt-1 flex flex-wrap gap-1.5">
                  {missingSkills.length === 0 && (
                    <li className="text-sm text-slate-500">—</li>
                  )}
                  {missingSkills.map((s) => (
                    <li
                      key={s}
                      className="inline-flex items-center rounded-full bg-rose-50 px-3 py-1 text-xs font-medium text-rose-700"
                    >
                      {s}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {topProjects.length > 0 && (
              <div className="lg:col-span-2 rounded-2xl border border-slate-200 bg-white p-6">
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Топ-{topProjects.length} наиболее релевантных проектов
                </p>
                <ul className="mt-3 space-y-3">
                  {topProjects.map((p, idx) => {
                    const project = PROJECTS.find((it) => it.id === p.id);
                    return (
                      <li key={p.id} className="rounded-xl bg-slate-50 p-4">
                        <p className="font-semibold text-slate-900">
                          {idx + 1}. {project?.title ?? p.id}
                        </p>
                        <p className="mt-1 text-sm text-slate-700">{p.reason}</p>
                      </li>
                    );
                  })}
                </ul>
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
