import { NextRequest, NextResponse } from "next/server";

export async function parseJsonBody(
  req: NextRequest
): Promise<
  | { data: unknown; errorResponse?: never }
  | { data?: never; errorResponse: NextResponse }
> {
  try {
    const data = await req.json();
    return { data };
  } catch {
    return {
      errorResponse: NextResponse.json(
        { error: "Invalid JSON payload." },
        { status: 400 }
      ),
    };
  }
}
