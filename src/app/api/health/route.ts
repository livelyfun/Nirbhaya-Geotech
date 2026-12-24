import { NextResponse } from "next/server";
import { getSql, isAwsRdsConfigured } from "@/lib/db";

export async function GET() {
  try {
    const sql = getSql();
    await sql`SELECT 1 AS ok`;
    return NextResponse.json({
      ok: true,
      db: "connected",
      provider: isAwsRdsConfigured() ? "aws-aurora-postgresql" : "postgres",
    });
  } catch (err) {
    return NextResponse.json(
      { ok: false, error: err instanceof Error ? err.message : "DB error" },
      { status: 500 }
    );
  }
}
