
import type {
  UIMessage,
  UIMessagePart,
} from 'ai';
import { type ClassValue, clsx } from 'clsx';
import { formatISO } from 'date-fns';
import { twMerge } from 'tailwind-merge';
import type { DBMessage, Document } from '@/lib/db/schema';
import { ChatbotError, type ErrorCode } from './errors';
import type { ChatMessage, ChatTools, CustomUIDataTypes } from './types';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/**
 * Safely handles API error responses.
 * Some servers return plain text instead of JSON.
 */
async function handleErrorResponse(response: Response): Promise<never> {
  const rawBody = await response.clone().text();

  let payload: {
    code?: string;
    cause?: string;
    message?: string;
  } | null = null;

  try {
    payload = JSON.parse(rawBody);
  } catch {
    payload = null;
  }

  if (
    payload?.code &&
    /^[a-z_]+:[a-z_]+$/.test(payload.code)
  ) {
    throw new ChatbotError(
      payload.code as ErrorCode,
      payload.cause || payload.message || undefined,
    );
  }

  const detail = rawBody.trim()
    ? rawBody.trim().slice(0, 500)
    : response.statusText || 'No response body was returned.';

  throw new Error(
    `ARCH API error (${response.status}): ${detail}`,
  );
}

export const fetcher = async (url: string) => {
  const response = await fetch(url);

  if (!response.ok) {
    await handleErrorResponse(response);
  }

  return response.json();
};

export async function fetchWithErrorHandlers(
  input: RequestInfo | URL,
  init?: RequestInit,
) {
  try {
    const response = await fetch(input, init);

    if (!response.ok) {
      await handleErrorResponse(response);
    }

    return response;
  } catch (error: unknown) {
    if (typeof navigator !== 'undefined' && !navigator.onLine) {
      throw new ChatbotError('offline:chat');
    }

    throw error;
  }
}

export function generateUUID(): string {
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
    const r = (Math.random() * 16) | 0;
    const v = c === 'x' ? r : (r & 0x3) | 0x8;
    return v.toString(16);
  });
}

export function getDocumentTimestampByIndex(
  documents: Document[],
  index: number,
) {
  if (!documents) {
    return new Date();
  }

  if (index > documents.length) {
    return new Date();
  }

  return documents[index].createdAt;
}

export function sanitizeText(text: string) {
  return text.replace('<has_function_call>', '');
}

export function convertToUIMessages(messages: DBMessage[]): ChatMessage[] {
  return messages.map((message) => ({
    id: message.id,
    role: message.role as 'user' | 'assistant' | 'system',
    parts: message.parts as UIMessagePart<CustomUIDataTypes, ChatTools>[],
    metadata: {
      createdAt: formatISO(message.createdAt),
    },
  }));
}

export function getTextFromMessage(message: ChatMessage | UIMessage): string {
  return message.parts
    .filter((part) => part.type === 'text')
    .map((part) => (part as { type: 'text'; text: string }).text)
    .join('');
}
