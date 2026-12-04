import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/admin-auth";
import { readAnalytics } from "@/lib/analytics-store";

export async function GET() {
  const authed = await isAdminAuthenticated();
  if (!authed) {
    return NextResponse.json(
      { error: "No autorizado" },
      { status: 401, headers: { "Cache-Control": "no-store, private" } }
    );
  }

  const data = await readAnalytics();
  return NextResponse.json(
    { data },
    {
      status: 200,
      headers: { "Cache-Control": "no-store, private" },
    }
  );
}
