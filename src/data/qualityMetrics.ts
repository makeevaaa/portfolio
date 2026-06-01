import type { QualityMetric } from "@/types/quality";

export const QUALITY_METRICS: QualityMetric[] = [
  {
    code: "performance",
    title: "Performance",
    description:
      "Скорость загрузки и отрисовки контента. Desktop: FCP 0.3 с, LCP 0.6 с, CLS 0. Mobile: FCP 0.9 с, LCP 2.8 с, CLS 0.",
    value: 100,
  },
  {
    code: "accessibility",
    title: "Accessibility",
    description:
      "Доступность интерфейса для пользователей с ограниченными возможностями. Контрастность WCAG AA, aria-атрибуты, семантическая разметка.",
    value: 96,
  },
  {
    code: "best_practices",
    title: "Best Practices",
    description:
      "Соответствие лучшим практикам современной веб-разработки: корректное использование API браузера, отсутствие критичных предупреждений.",
    value: 100,
  },
  {
    code: "seo",
    title: "SEO",
    description:
      "Поисковая оптимизация: метаданные, заголовки, доступность контента для индексирования, lang-атрибут.",
    value: 100,
  },
];

export const QUALITY_LAST_UPDATED = "2026-05-17";
