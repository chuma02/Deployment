import { NextResponse } from "next/server";

export const runtime = "edge";

export async function GET() {
  return NextResponse.json(
    {
      status: "ok",
      timestamp: new Date().toISOString(),
      service: "enterprise-deployment-platform",
      environment: process.env.NEXT_PUBLIC_APP_ENV ?? "development",
    },
    { status: 200 },
  );
}
