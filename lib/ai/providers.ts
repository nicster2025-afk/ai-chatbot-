
import { groq } from "@ai-sdk/groq";
import { customProvider, gateway } from "ai";
import { isTestEnvironment } from "../constants";
import { titleModel } from "./models";

export const myProvider = isTestEnvironment
  ? (() => {
      const {
        chatModel,
        titleModel: mockTitleModel,
      } = require("./models.mock");
      return customProvider({
        languageModels: {
          "chat-model": chatModel,
          "title-model": mockTitleModel,
        },
      });
    })()
  : null;

// These models will use Groq directly.
const groqModelIds = new Set([
  "openai/gpt-oss-20b",
  "openai/gpt-oss-120b",
]);

export function getLanguageModel(modelId: string) {
  if (isTestEnvironment && myProvider) {
    return myProvider.languageModel(modelId);
  }

  if (groqModelIds.has(modelId)) {
    return groq(modelId);
  }

  // All other models continue using Vercel AI Gateway.
  return gateway.languageModel(modelId);
}

export function getTitleModel() {
  if (isTestEnvironment && myProvider) {
    return myProvider.languageModel("title-model");
  }

  return gateway.languageModel(titleModel.id);
}
