import { NextResponse } from "next/server";
import { getAuthenticatedCmsSession } from "@/lib/auth";

export async function GET() {
  const session = await getAuthenticatedCmsSession();
  if (!session) {
    return NextResponse.json({ authenticated: false });
  }
  return NextResponse.json({
    authenticated: true,
    username: session.username,
    adminPath: session.adminPath,
  });
}
