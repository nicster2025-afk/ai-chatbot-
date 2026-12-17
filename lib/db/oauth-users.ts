
import "server-only";

import { sql } from "drizzle-orm";
import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import { ChatbotError } from "@/lib/errors";
import { user } from "./schema";

const client = postgres(process.env.POSTGRES_URL ?? "");
const db = drizzle(client);

export async function getOrCreateGoogleUser({
  email,
  name,
  image,
}: {
  email: string;
  name?: string | null;
  image?: string | null;
}) {
  const normalizedEmail = email.trim().toLowerCase();

  if (!normalizedEmail) {
    throw new ChatbotError("bad_request:database");
  }

  try {
    return await db.transaction(async (tx) => {
      await tx.execute(
        sql`select pg_advisory_xact_lock(hashtext(${normalizedEmail})::bigint)`
      );

      const [existingUser] = await tx
        .select({
          id: user.id,
          email: user.email,
        })
        .from(user)
        .where(sql`lower(${user.email}) = ${normalizedEmail}`)
        .limit(1);

      if (existingUser) {
        return existingUser;
      }

      const [createdUser] = await tx
        .insert(user)
        .values({
          email: normalizedEmail,
          emailVerified: true,
          image: image ?? null,
          isAnonymous: false,
          name: name ?? null,
          password: null,
        })
        .returning({
          id: user.id,
          email: user.email,
        });

      return createdUser;
    });
  } catch (error) {
    throw new ChatbotError("bad_request:database", {
      cause: error,
    });
  }
}
