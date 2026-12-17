
export const DEFAULT_CHAT_MODEL = "openai/gpt-6.3-astra";

export const titleModel: ChatModel = {
  description: "ARCH's title generation model",
  id: "moonshotai/kimi-k2.5",
  name: "ARCH Kimi",
  provider: "moonshotai",
};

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

export const chatModels: ChatModel[] = [
  {
    id: "openai/gpt-6.3-astra",
    name: "ARCH Astra",
    provider: "openai",
    description:
      "Frontier intelligence for complex reasoning, difficult problems and ambitious projects.",
  },
  {
    id: "anthropic/claude-opus-5.5",
    name: "ARCH Muse",
    provider: "anthropic",
    description:
      "Deep analysis, sophisticated writing and complex creative work.",
  },
  {
    id: "anthropic/claude-sonnet-5",
    name: "ARCH Sage",
    provider: "anthropic",
    description:
      "A balanced assistant for research, coding, writing and everyday work.",
  },
  {
    id: "google/gemini-3.8-flash-lite",
    name: "ARCH Nova",
    provider: "google",
    description:
      "Quick, efficient assistance for everyday questions and tasks.",
  },
  {
    id: "spacexai/grok-4.6",
    name: "ARCH Orbit",
    provider: "spacexai",
    description:
      "A versatile model for exploring ideas and solving problems.",
  },
  {
    id: "deepseek/deepseek-v3.2",
    name: "ARCH DeepSeek",
    provider: "deepseek",
    description:
      "Strong coding, structured reasoning and technical problem-solving.",
  },
  {
    id: "moonshotai/kimi-k2.5",
    name: "ARCH Kimi",
    provider: "moonshotai",
    description:
      "A capable all-rounder for long tasks, research and creative work.",
  },
  {
    id: "openai/gpt-oss-20b",
    name: "ARCH Swift",
    provider: "openai",
    description:
      "Lightweight intelligence for quick questions and simpler coding tasks.",
    reasoningEffort: "low",
  },
  {
    id: "openai/gpt-oss-120b",
    name: "ARCH Titan",
    provider: "openai",
    description:
      "A larger open model for demanding reasoning and technical work.",
    reasoningEffort: "low",
  },
  {
    id: "xai/grok-4.1-fast-non-reasoning",
    name: "ARCH Flash",
    provider: "xai",
    description:
      "Fast responses when speed matters most.",
  },
];

export async function getCapabilities(): Promise<
  Record<string, ModelCapabilities>
> {
  const results = await Promise.all(
    chatModels.map(async (model) => {
      try {
        const response = await fetch(
          `https://ai-gateway.vercel.sh/v1/models/${model.id}/endpoints`,
          { next: { revalidate: 86_400 } }
        );

        if (!response.ok) {
          return [
            model.id,
            { reasoning: false, tools: false, vision: false },
          ];
        }

        const json = await response.json();
        const endpoints = json.data?.endpoints ?? [];

        const parameters = new Set(
          endpoints.flatMap(
            (endpoint: { supported_parameters?: string[] }) =>
              endpoint.supported_parameters ?? []
          )
        );

        const modalities = new Set(
          json.data?.architecture?.input_modalities ?? []
        );

        return [
          model.id,
          {
            reasoning: parameters.has("reasoning"),
            tools: parameters.has("tools"),
            vision: modalities.has("image"),
          },
        ];
      } catch {
        return [
          model.id,
          { reasoning: false, tools: false, vision: false },
        ];
      }
    })
  );

  return Object.fromEntries(results);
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
      next: { revalidate: 86_400 },
    });

    if (!response.ok) return [];

    const json = await response.json();

    return (json.data ?? [])
      .filter((model: GatewayModel) => model.type === "language")
      .map((model: GatewayModel) => ({
        id: model.id,
        name: model.name,
        provider: model.id.split("/")[0],
        description:
          "Additional language model listed in the ARCH model catalogue.",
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

export const allowedModelIds = new Set(
  chatModels.map((model) => model.id)
);

export const modelsByProvider = chatModels.reduce(
  (result, model) => {
    if (!result[model.provider]) {
      result[model.provider] = [];
    }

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
    (endpoint.uptime_last_15m !== undefined &&
      endpoint.uptime_last_15m < 99) ||
    (endpoint.uptime_last_1h !== undefined &&
      endpoint.uptime_last_1h < 99) ||
    (endpoint.latency_last_1h?.p50 !== undefined &&
      endpoint.latency_last_1h.p50 > 10_000) ||
    (endpoint.latency_last_1h?.p95 !== undefined &&
      endpoint.latency_last_1h.p95 > 30_000)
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
