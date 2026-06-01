export type QualityMetricCode =
  | "performance"
  | "accessibility"
  | "best_practices"
  | "seo";

export interface QualityMetric {
  code: QualityMetricCode;
  title: string;
  description: string;
    value: number;
}
