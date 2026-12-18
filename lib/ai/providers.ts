
import { groq } from "@ai-sdk/groq";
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

  return gateway.languageModel(modelId);
}

export function getTitleModel() {
  if (isTestEnvironment && myProvider) {
    return myProvider.languageModel("title-model");
  }

  return getLanguageModel(titleModel.id);
}
