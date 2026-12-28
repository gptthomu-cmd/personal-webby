import { NextRequest, NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/admin-auth";
import { getSupabaseAdmin, logAdminAudit } from "@/lib/supabase-admin";

export async function GET() {
  const authed = await isAdminAuthenticated();
  if (!authed) {
    return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  }

  const supabase = getSupabaseAdmin();
  if (!supabase) {
    return NextResponse.json({ configured: false, settings: {} });
  }

  const { data, error } = await supabase
    .from("website_settings")
    .select("key, value, updated_at");

  if (error) {
    return NextResponse.json(
      { configured: true, settings: {}, error: error.message },
      { status: 500 }
    );
  }

  const settings: Record<string, unknown> = {};
  for (const row of data || []) {
    settings[row.key] = row.value;
  }

  return NextResponse.json({ configured: true, settings });
}

export async function POST(request: NextRequest) {
  const authed = await isAdminAuthenticated();
  if (!authed) {
    return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  }

  const supabase = getSupabaseAdmin();
  if (!supabase) {
    return NextResponse.json(
      { error: "Supabase is not configured." },
      { status: 503 }
    );
  }

  try {
    const body = await request.json();
    const key = typeof body?.key === "string" ? body.key.trim().slice(0, 80) : "";
    if (!key) {
      return NextResponse.json({ error: "Missing setting key." }, { status: 400 });
    }

    const { error } = await supabase.from("website_settings").upsert(
      {
        key,
        value: body?.value ?? {},
        updated_at: new Date().toISOString(),
      },
      { onConflict: "key" }
    );

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    await logAdminAudit("settings.upsert", key, "ok");
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "Invalid payload." }, { status: 400 });
  }
}
