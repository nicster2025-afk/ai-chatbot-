
import { get } from "@vercel/blob";
import { NextResponse } from "next/server";
import { auth } from "@/app/(auth)/auth";

export async function GET(request: Request) {
  const session = await auth();

  if (!session?.user?.id) {
    return NextResponse.json(
      { error: "Unauthorized" },
      { status: 401 }
    );
  }

  const { searchParams } = new URL(request.url);
  const pathname = searchParams.get("pathname");

  if (
    !pathname ||
    !pathname.startsWith(`${session.user.id}/`) ||
    pathname.includes("..")
  ) {
    return NextResponse.json(
      { error: "Forbidden" },
      { status: 403 }
    );
  }

  try {
    const result = await get(pathname, {
      access: "private",
    });

    if (!result || result.statusCode !== 200) {
      return new NextResponse("File not found", {
        status: 404,
      });
    }

    return new Response(result.stream, {
      headers: {
        "Content-Type": result.blob.contentType,
        "X-Content-Type-Options": "nosniff",
        "Cache-Control": "private, no-store",
      },
    });
  } catch {
    return new NextResponse("File not found", {
      status: 404,
    });
  }
}
