
import { createClient } from "redis";

import { isProductionEnvironment } from "@/lib/constants";
import { ChatbotError } from "@/lib/errors";

const MAX_MESSAGES_PER_IP_PER_HOUR = 120;
const TTL_SECONDS = 60 * 60;

let client: ReturnType<typeof createClient> | null = null;
let connection: Promise<unknown> | null = null;

async function getClient() {
  if (!process.env.REDIS_URL) {
    return null;
  }

  if (!client) {
    client = createClient({ url: process.env.REDIS_URL });
    client.on("error", () => undefined);

    connection = client.connect();
  }

  try {
    await connection;
    return client?.isReady ? client : null;
  } catch {
    client = null;
    connection = null;
    return null;
  }
}

export async function checkIpRateLimit(ip: string | undefined) {
  if (!isProductionEnvironment || !ip) {
    return;
  }

  const redis = await getClient();

  if (!redis) {
    return;
  }

  try {
    const key = `arch:ip-rate-limit:${ip}`;
    const count = await redis.incr(key);

    if (count === 1) {
      await redis.expire(key, TTL_SECONDS);
    }

    if (count > MAX_MESSAGES_PER_IP_PER_HOUR) {
      throw new ChatbotError("rate_limit:chat");
    }
  } catch (error) {
    if (error instanceof ChatbotError) {
      throw error;
    }
  }
}
