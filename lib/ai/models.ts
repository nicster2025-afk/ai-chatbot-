
export type ModelCapabilities = {
  tools: boolean;
  vision: boolean;
  reasoning: boolean;
};

export type ChatModel = {
  id: string;
  name: string;
  provider: string;
  description: string;
  gatewayOrder?: string[];
  reasoningEffort?: "none" | "minimal" | "low" | "medium" | "high";
};

export const DEFAULT_CHAT_MODEL = "openai/gpt-oss-120b";
export const VISION_CHAT_MODEL = "google/gemini-2.5-flash";
export const CODING_CHAT_MODEL = "alibaba/qwen3-coder-next";
export const REASONING_CHAT_MODEL = "deepseek/deepseek-v3.2";
export const WRITING_CHAT_MODEL = "anthropic/claude-sonnet-4.5";

export const titleModel: ChatModel = {
  id: "openai/gpt-oss-20b",
  name: "ARCH Swift",
  provider: "openai",
  description: "Fast title generation",
};

export const chatModels: ChatModel[] = [
  {
    id: "openai/gpt-oss-120b",
    name: "ARCH Titan",
    provider: "openai",
    description: "Your main assistant for general tasks and demanding work.",
  },
  {
    id: "deepseek/deepseek-v3.2",
    name: "ARCH DeepSeek",
    provider: "deepseek",
    description: "Technical reasoning, analysis and complex problem-solving.",
  },
  {
    id: "anthropic/claude-sonnet-4.5",
    name: "ARCH Muse",
    provider: "anthropic",
    description: "Writing, editing and careful analysis.",
  },
  {
    id: "google/gemini-2.5-flash",
    name: "ARCH Vision",
    provider: "google",
    description: "Image understanding and visual questions.",
  },
  {
    id: "google/gemini-2.5-flash-lite",
    name: "ARCH Flash",
    provider: "google",
    description: "Fast everyday assistance.",
  },
  {
    id: "alibaba/qwen3-coder-next",
    name: "ARCH Orbit",
    provider: "alibaba",
    description: "Software development and coding tasks.",
  },
  {
    id: "moonshotai/kimi-k2.5",
    name: "ARCH Kimi",
    provider: "moonshotai",
    description: "Long-context work and general reasoning.",
  },
  {
    id: "moonshotai/kimi-k2.6",
    name: "ARCH Kimi Plus",
    provider: "moonshotai",
    description: "Advanced long-context assistance.",
  },
  {
    id: "openai/gpt-oss-20b",
    name: "ARCH Swift",
    provider: "openai",
    description: "Quick responses and lightweight tasks.",
  },
];

const capabilityDefaults: Record<string, ModelCapabilities> = {
  "openai/gpt-oss-120b": {
    tools: true,
    vision: false,
    reasoning: true,
  },
  "openai/gpt-oss-20b": {
    tools: true,
    vision: false,
    reasoning: true,
  },
  "deepseek/deepseek-v3.2": {
    tools: true,
    vision: false,
    reasoning: true,
  },
  "anthropic/claude-sonnet-4.5": {
    tools: true,
    vision: true,
    reasoning: true,
  },
  "google/gemini-2.5-flash": {
    tools: true,
    vision: true,
    reasoning: true,
  },
  "google/gemini-2.5-flash-lite": {
    tools: true,
    vision: true,
    reasoning: false,
  },
  "alibaba/qwen3-coder-next": {
    tools: true,
    vision: false,
    reasoning: true,
  },
  "moonshotai/kimi-k2.5": {
    tools: true,
    vision: true,
    reasoning: true,
  },
  "moonshotai/kimi-k2.6": {
    tools: true,
    vision: true,
    reasoning: true,
  },
};

export async function getCapabilities(): Promise<
  Record<string, ModelCapabilities>
> {
  return capabilityDefaults;
}

export const isDemo = process.env.IS_DEMO === "1";

type GatewayModel = {
  id: string;
  name: string;
  type?: string;
  tags?: string[];
};

export type GatewayModelWithCapabilities = ChatModel & {
  capabilities: ModelCapabilities;
};

export async function getAllGatewayModels(): Promise<
  GatewayModelWithCapabilities[]
> {
  try {
    const response = await fetch("https://ai-gateway.vercel.sh/v1/models", {
      next: { revalidate: 3600 },
    });

    if (!response.ok) return [];

    const json = await response.json();

    return (json.data ?? [])
      .filter((model: GatewayModel) => model.type === "language")
      .map((model: GatewayModel) => ({
        id: model.id,
        name: model.name,
        provider: model.id.split("/")[0],
        description: "Additional model in the ARCH catalogue.",
        capabilities: {
          reasoning: model.tags?.includes("reasoning") ?? false,
          tools: model.tags?.includes("tool-use") ?? false,
          vision: model.tags?.includes("vision") ?? false,
        },
      }));
  } catch {
    return [];
  }
}

export function getActiveModels(): ChatModel[] {
  return chatModels;
}

export const allowedModelIds = new Set(chatModels.map((model) => model.id));

export const modelsByProvider = chatModels.reduce(
  (result, model) => {
    if (!result[model.provider]) result[model.provider] = [];
    result[model.provider].push(model);
    return result;
  },
  {} as Record<string, ChatModel[]>
);

export type ModelAvailability = "healthy" | "impacted" | "unknown";

type GatewayEndpoint = {
  provider_name?: string;
  status?: number;
  uptime_last_15m?: number;
  uptime_last_1h?: number;
  latency_last_1h?: {
    p50?: number;
    p95?: number;
  };
};

function isEndpointImpacted(endpoint: GatewayEndpoint) {
  return (
    (endpoint.status !== undefined && endpoint.status !== 0) ||
    (endpoint.uptime_last_15m !== undefined && endpoint.uptime_last_15m < 99) ||
    (endpoint.uptime_last_1h !== undefined && endpoint.uptime_last_1h < 99) ||
    (endpoint.latency_last_1h?.p50 !== undefined &&
      endpoint.latency_last_1h.p50 > 10000) ||
    (endpoint.latency_last_1h?.p95 !== undefined &&
      endpoint.latency_last_1h.p95 > 30000)
  );
}

export async function getModelAvailability(
  modelId: string
): Promise<ModelAvailability> {
  const model = chatModels.find((item) => item.id === modelId);
  if (!model) return "unknown";

  try {
    const response = await fetch(
      `https://ai-gateway.vercel.sh/v1/models/${model.id}/endpoints`,
      { next: { revalidate: 60 } }
    );

    if (!response.ok) return "unknown";

    const json = await response.json();
    const endpoints = (json.data?.endpoints ?? []) as GatewayEndpoint[];

    if (endpoints.length === 0) return "unknown";

    return endpoints.some(isEndpointImpacted) ? "impacted" : "healthy";
  } catch {
    return "unknown";
  }
}

/**
 * Automatically selects a specialist for clearly identifiable tasks.
 * Otherwise, the currently selected model is preserved.
 */
export function selectAutomaticModel(
  prompt: string,
  hasImage = false,
  currentModelId = DEFAULT_CHAT_MODEL
): string {
  if (hasImage) return VISION_CHAT_MODEL;

  const text = prompt.toLowerCase();

  const codingSignals =
    /\b(write|build|create|debug|fix|refactor|review|implement|program|code|typescript|javascript|python|react|next\.js|sql|api|function|component|repository|github|deployment|vercel)\b/;

  const reasoningSignals =
    /\b(prove|derive|solve|calculate|analyse|analyze|reason|logic puzzle|step by step|complex problem|mathematical|maths|mathematics)\b/;

  const writingSignals =
    /\b(write me|draft|rewrite|polish|proofread|essay|article|story|script|email|letter|proposal|blog post|caption)\b/;

  if (codingSignals.test(text)) return CODING_CHAT_MODEL;
  if (reasoningSignals.test(text)) return REASONING_CHAT_MODEL;
  if (writingSignals.test(text)) return WRITING_CHAT_MODEL;

  return currentModelId;
}
