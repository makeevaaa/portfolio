
import { NextResponse } from "next/server";

const OLLAMA_URL = process.env.OLLAMA_URL ?? "http://localhost:11434";
const OLLAMA_MODEL = process.env.OLLAMA_MODEL ?? "llama3.2:3b";

export interface AiMatchRequest {
  jobDescription: string;
  profile: {
    name: string;
    role: string;
    primaryStack: string[];
  };
  projects: Array<{
    id: string;
    title: string;
    stack: string[];
    skills: string[];
  }>;
  skills: Array<{ id: string; name: string; category: string }>;
}

export interface AiMatchResponse {
  ok: boolean;
  matchPercent?: number;
  matchedSkills?: string[];
  missingSkills?: string[];
  topProjects?: Array<{ id: string; reason: string }>;
  summary?: string;
  error?: string;
}

const SYSTEM_PROMPT = `Ты — ассистент-карьерный консультант. Тебе передают описание вакансии и портфолио веб-разработчика (профиль, проекты, навыки).
Твоя задача — оценить соответствие портфолио вакансии и вернуть СТРОГО валидный JSON-объект следующей структуры:
{
  "matchPercent": <число от 0 до 100>,
  "matchedSkills": [<массив навыков из портфолио, которые соответствуют требованиям вакансии>],
  "missingSkills": [<массив навыков из вакансии, отсутствующих в портфолио>],
  "topProjects": [
    { "id": "<идентификатор проекта>", "reason": "<краткое обоснование 1 предложение, почему именно этот проект релевантен>" }
  ],
  "summary": "<краткий вывод в 2–3 предложения о пригодности кандидата>"
}
Отвечай только JSON, без дополнительного текста, без \`\`\`json\`\`\` обрамления.
Топ-проекты: не более 3 штук, наиболее релевантные.
Идентификаторы проектов используй ТОЛЬКО из переданного списка (поле id).`;

function buildUserPrompt(req: AiMatchRequest): string {
  const profileBlock = `Профиль:\n- Имя: ${req.profile.name}\n- Специализация: ${req.profile.role}\n- Основной стек: ${req.profile.primaryStack.join(", ")}`;
  const skillsBlock =
    "Навыки портфолио:\n" +
    req.skills.map((s) => `- ${s.name} (${s.category})`).join("\n");
  const projectsBlock =
    "Проекты портфолио:\n" +
    req.projects
      .map((p) => {
        const skillNames = p.skills
          .map((id) => req.skills.find((s) => s.id === id)?.name)
          .filter(Boolean)
          .join(", ");
        return `- id=${p.id}; ${p.title}; стек: ${p.stack.join(", ")}; навыки: ${skillNames}`;
      })
      .join("\n");
  return `${profileBlock}\n\n${skillsBlock}\n\n${projectsBlock}\n\nОписание вакансии:\n${req.jobDescription}\n\nВерни JSON.`;
}

export async function POST(request: Request): Promise<NextResponse<AiMatchResponse>> {
  let body: AiMatchRequest;
  try {
    body = (await request.json()) as AiMatchRequest;
  } catch {
    return NextResponse.json({ ok: false, error: "Некорректный JSON в запросе." }, { status: 400 });
  }

  if (!body.jobDescription || body.jobDescription.trim().length < 10) {
    return NextResponse.json(
      { ok: false, error: "Описание вакансии слишком короткое (минимум 10 символов)." },
      { status: 400 },
    );
  }

  const ollamaResponse = await fetch(`${OLLAMA_URL}/api/chat`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      model: OLLAMA_MODEL,
      stream: false,
      format: "json",
      messages: [
        { role: "system", content: SYSTEM_PROMPT },
        { role: "user", content: buildUserPrompt(body) },
      ],
      options: {
        temperature: 0.2,
        num_ctx: 4096,
      },
    }),
  }).catch((error: unknown) => {
    return new Response(
      JSON.stringify({ error: `Не удалось подключиться к Ollama: ${(error as Error).message}` }),
      { status: 503 },
    );
  });

  if (!ollamaResponse.ok) {
    const text = await ollamaResponse.text().catch(() => "");
    return NextResponse.json(
      {
        ok: false,
        error: `Ollama вернула ошибку (${ollamaResponse.status}). Проверьте, что Ollama запущен (\`ollama serve\`) и модель ${OLLAMA_MODEL} установлена (\`ollama pull ${OLLAMA_MODEL}\`). ${text.slice(0, 200)}`,
      },
      { status: 503 },
    );
  }

  const payload = (await ollamaResponse.json()) as { message?: { content?: string } };
  const content = payload.message?.content ?? "";

  let parsed: Omit<AiMatchResponse, "ok"> = {};
  try {
    parsed = JSON.parse(content) as Omit<AiMatchResponse, "ok">;
  } catch {
    return NextResponse.json(
      {
        ok: false,
        error: `Не удалось распарсить JSON от модели. Сырой ответ: ${content.slice(0, 300)}`,
      },
      { status: 502 },
    );
  }

  return NextResponse.json({ ok: true, ...parsed });
}
