"use client";

import { Search, Sparkles } from "lucide-react";
import { useState } from "react";

import { SectionTitle } from "@/components/ui/SectionTitle";
import { SkillBadge } from "@/components/ui/SkillBadge";
import { PROJECTS } from "@/data/projects";
import {
  cosineSimilarity,
  embedText,
  similarityToMatchPercent,
} from "@/lib/embeddings";
import { projectToSearchText } from "@/lib/projectIndex";
import { cn } from "@/lib/utils";

interface RankedProject {
  id: string;
  title: string;
  similarity: number;
  matchPercent: number;
  stack: string[];
}

export function SemanticSearchSection() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<RankedProject[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [stage, setStage] = useState<string>("");

  async function handleSearch() {
    if (query.trim().length < 5) {
      setError("Запрос должен содержать не менее 5 символов.");
      return;
    }
    setError(null);
    setIsLoading(true);
    setStage("Загрузка модели (~118 МБ при первом запросе)…");

    try {
      const queryEmbedding = await embedText(query);
      setStage("Вычисление сходства с проектами…");
      const ranked: RankedProject[] = [];
      for (const project of PROJECTS) {
        const projectEmbedding = await embedText(projectToSearchText(project));
        const similarity = cosineSimilarity(queryEmbedding, projectEmbedding);
        ranked.push({
          id: project.id,
          title: project.title,
          similarity,
          matchPercent: similarityToMatchPercent(similarity),
          stack: project.stack,
        });
      }
      ranked.sort((a, b) => b.similarity - a.similarity);
      setResults(ranked);
      setStage("");
    } catch (e) {
      setError(`Ошибка обработки запроса: ${(e as Error).message}`);
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <section id="search" className="bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-6xl xl:max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionTitle
          eyebrow="Семантический поиск"
          title="Найти проект по смыслу запроса"
          description="Семантический поиск использует локальные векторные представления текстов (embeddings), вычисленные в браузере. Введите запрос или фрагмент описания вакансии — система отсортирует проекты по близости смысла."
        />

        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <label
            htmlFor="semantic-query"
            className="block text-sm font-medium text-slate-700"
          >
            Запрос или описание вакансии
          </label>
          <textarea
            id="semantic-query"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Например: разработка адаптивного интерфейса на React с фильтрацией и доступностью."
            className="mt-2 min-h-24 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-base text-slate-900 focus:border-violet-500 focus:outline-none focus:ring-2 focus:ring-violet-500/20"
          />
          <div className="mt-4 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={handleSearch}
              disabled={isLoading}
              className={cn(
                "inline-flex items-center gap-2 rounded-full px-6 py-2.5 text-sm font-medium transition-colors",
                isLoading
                  ? "bg-slate-200 text-slate-500"
                  : "bg-violet-600 text-white hover:bg-violet-700",
              )}
            >
              <Search size={16} aria-hidden />
              {isLoading ? "Обработка…" : "Найти релевантные проекты"}
            </button>
            {isLoading && stage && (
              <span className="text-xs text-slate-500">{stage}</span>
            )}
          </div>
          {error && (
            <p className="mt-4 rounded-lg bg-rose-50 px-3 py-2 text-sm text-rose-800">
              {error}
            </p>
          )}
        </div>

        {results.length > 0 && (
          <div className="mt-8">
            <p className="mb-4 flex items-center gap-2 text-sm font-medium uppercase tracking-wider text-violet-600">
              <Sparkles size={14} aria-hidden /> Ранжированные результаты
            </p>
            <ul className="space-y-3">
              {results.map((row, idx) => (
                <li
                  key={row.id}
                  className={cn(
                    "rounded-xl border p-4",
                    idx === 0
                      ? "border-violet-200 bg-violet-50"
                      : "border-slate-200 bg-slate-50",
                  )}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="font-semibold text-slate-900">
                      {idx + 1}. {row.title}
                    </p>
                    <p
                      className={cn(
                        "text-sm font-medium",
                        row.matchPercent >= 70
                          ? "text-emerald-700"
                          : row.matchPercent >= 40
                            ? "text-amber-700"
                            : "text-slate-500",
                      )}
                    >
                      Match {row.matchPercent}% · cos {row.similarity.toFixed(3)}
                    </p>
                  </div>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {row.stack.map((tech) => (
                      <SkillBadge key={tech}>{tech}</SkillBadge>
                    ))}
                  </div>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-xs text-slate-500">
              Модель: paraphrase-multilingual-MiniLM-L12-v2 (Sentence Transformers). Метрика: cosine similarity нормализованных векторов. Результаты вычислены полностью в браузере без обращений к внешним сервисам.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
