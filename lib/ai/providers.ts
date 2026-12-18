import { createGroq } from "@ai-sdk/groq";
import { customProvider, gateway } from "ai";
import { isTestEnvironment } from "../constants";
import { chatModels, titleModel } from "./models";

export const myProvider = isTestEnvironment
  ? (() => {
      const {
        chatModel,
        titleModel: mockTitleModel,
      } = require("./models.mock");

      const languageModels: Record<string, typeof chatModel> = {
        "chat-model": chatModel,
        "title-model": mockTitleModel,
      };

      for (const model of chatModels) {
        languageModels[model.id] = chatModel;
      }

      return customProvider({ languageModels });
    })()
  : null;

/** Models that run directly on Groq (no AI Gateway / no credit card). */
const GROQ_MODEL_IDS = new Set([
  "openai/gpt-oss-20b",
  "openai/gpt-oss-120b",
]);

function getGroqProvider() {
  const apiKey = process.env.GROQ_API_KEY;

  if (!apiKey) {
    console.error(
      "[ARCH] GROQ_API_KEY is missing. ARCH Titan and ARCH Swift cannot run."
    );
  }

  return createGroq({
    apiKey: apiKey ?? undefined,
  });
}

const groqProvider = getGroqProvider();

export function isGroqModel(modelId: string): boolean {
  return GROQ_MODEL_IDS.has(modelId);
}

export function getLanguageModel(modelId: string) {
  if (isTestEnvironment && myProvider) {
    return myProvider.languageModel(modelId);
  }

  if (isGroqModel(modelId)) {
    return groqProvider(modelId);
  }

  // All other catalogue models go through Vercel AI Gateway.
  // These require a payment method on the Vercel team.
  return gateway.languageModel(modelId);
}

export function getTitleModel() {
  if (isTestEnvironment && myProvider) {
    return myProvider.languageModel("title-model");
  }

  return getLanguageModel(titleModel.id);
}