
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
      message: "File size should be less than 5MB",
    })
    .refine((file) => ALLOWED_TYPES.includes(file.type), {
      message: "File type should be JPEG or PNG",
    }),
});

export async function POST(request: Request) {
  try {
    const session = await auth();

    if (!session) {
      return NextResponse.json(
        { error: "Unauthorized" },
        { status: 401 }
      );
    }

    if (!request.body) {
      return NextResponse.json(
        { error: "Request body is empty" },
        { status: 400 }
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

    const validatedFile = FileSchema.safeParse({
      file: fileEntry,
    });

    if (!validatedFile.success) {
      const errorMessage = validatedFile.error.issues
        .map((issue) => issue.message)
        .join(", ");

      return NextResponse.json(
        { error: errorMessage },
        { status: 400 }
      );
    }

    if (!process.env.BLOB_READ_WRITE_TOKEN) {
      console.error(
        "ARCH upload error: BLOB_READ_WRITE_TOKEN is missing."
      );

      return NextResponse.json(
        { error: "Image storage is not configured on the server." },
        { status: 500 }
      );
    }

    const safeName = fileEntry.name.replace(
      /[^a-zA-Z0-9._-]/g,
      "_"
    );

    const fileBuffer = await fileEntry.arrayBuffer();

    try {
      const data = await put(safeName, fileBuffer, {
        access: "public",
        contentType: fileEntry.type,
        addRandomSuffix: true,
      });

      return NextResponse.json(data);
    } catch (error) {
      console.error("ARCH Vercel Blob upload error:", error);

      return NextResponse.json(
        {
          error: "Upload failed. Check the Vercel function logs.",
        },
        { status: 500 }
      );
    }
  } catch (error) {
    console.error("ARCH file upload request error:", error);

    return NextResponse.json(
      { error: "Failed to process upload request." },
      { status: 500 }
    );
  }
}
