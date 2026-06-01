
const MODEL_ID = "Xenova/paraphrase-multilingual-MiniLM-L12-v2";

type Extractor = (text: string, options: { pooling: "mean"; normalize: boolean }) => Promise<{
  data: ArrayLike<number>;
}>;

let extractorPromise: Promise<Extractor> | null = null;

const TRANSFORMERS_CDN = "https://cdn.jsdelivr.net/npm/@xenova/transformers@2.17.2";

export function getExtractor(): Promise<Extractor> {
  if (!extractorPromise) {
    extractorPromise = (async () => {
      const dynamicImport = new Function("url", "return import(url)") as (
        url: string,
      ) => Promise<{
        env: { allowLocalModels: boolean; useBrowserCache: boolean };
        pipeline: (task: string, model: string) => Promise<Extractor>;
      }>;
      const transformers = await dynamicImport(TRANSFORMERS_CDN);
      transformers.env.allowLocalModels = false;
      transformers.env.useBrowserCache = true;
      const pipe = await transformers.pipeline("feature-extraction", MODEL_ID);
      return pipe;
    })();
  }
  return extractorPromise;
}

export async function embedText(text: string): Promise<number[]> {
  const extractor = await getExtractor();
  const output = await extractor(text, { pooling: "mean", normalize: true });
  return Array.from(output.data) as number[];
}

export function cosineSimilarity(a: number[], b: number[]): number {
  if (a.length !== b.length) {
    throw new Error("Vectors must have the same length");
  }
  let dot = 0;
  for (let i = 0; i < a.length; i += 1) {
    dot += a[i] * b[i];
  }
  return dot;
}

export function similarityToMatchPercent(similarity: number): number {
  const min = 0.2;
  const max = 0.65;
  const normalized = (similarity - min) / (max - min);
  const clamped = Math.max(0, Math.min(1, normalized));
  return Math.round(clamped * 100);
}
