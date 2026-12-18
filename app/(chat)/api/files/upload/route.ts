
import { put } from "@vercel/blob";
import { NextResponse } from "next/server";
import { z } from "zod";

import { auth } from "@/app/(auth)/auth";

const MAX_FILE_SIZE = 5 * 1024 * 1024;
const ALLOWED_TYPES = ["image/jpeg", "image/png"];

const FileSchema = z.object({
  file: z
    .instanceof(Blob)
    .refine((file) => file.size <= MAX_FILE_SIZE, {
      message: "File size must be below 5 MB",
    })
    .refine((file) => ALLOWED_TYPES.includes(file.type), {
      message: "Only JPEG and PNG images are supported",
    }),
});

export async function POST(request: Request) {
  try {
    const session = await auth();

    if (!session?.user?.id) {
      return NextResponse.json(
        { error: "Unauthorized" },
        { status: 401 }
      );
    }

    const formData = await request.formData();
    const fileEntry = formData.get("file");

    if (!(fileEntry instanceof File)) {
      return NextResponse.json(
        { error: "No valid file uploaded" },
        { status: 400 }
      );
    }

    const validation = FileSchema.safeParse({
      file: fileEntry,
    });

    if (!validation.success) {
      return NextResponse.json(
        {
          error: validation.error.issues
            .map((issue) => issue.message)
            .join(", "),
        },
        { status: 400 }
      );
    }

    const extension =
      fileEntry.type === "image/png" ? "png" : "jpg";

    const pathname =
      `${session.user.id}/${crypto.randomUUID()}.${extension}`;

    const blob = await put(pathname, fileEntry, {
      access: "private",
      contentType: fileEntry.type,
      addRandomSuffix: false,
    });

    const url = new URL("/api/files", request.url);
    url.searchParams.set("pathname", blob.pathname);

    return NextResponse.json({
      url: url.toString(),
      pathname: blob.pathname,
      contentType: fileEntry.type,
    });
  } catch (error) {
    console.error("[ARCH] Private image upload failed", {
      errorName:
        error instanceof Error ? error.name : "UnknownError",
    });

    return NextResponse.json(
      { error: "Private image upload failed." },
      { status: 500 }
    );
  }
}
