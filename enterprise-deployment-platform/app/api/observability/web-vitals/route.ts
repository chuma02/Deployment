import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  try {
    const payload = await request.json();
    console.log("Web vitals event", payload);
    return NextResponse.json({ accepted: true }, { status: 202 });
  } catch {
    return NextResponse.json(
      { accepted: false, reason: "invalid_payload" },
      { status: 400 },
    );
  }
}
