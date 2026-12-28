import { NextRequest, NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/admin-auth";
import { importSocialProfile } from "@/lib/social-importer";
import { getSupabaseAdmin, logAdminAudit } from "@/lib/supabase-admin";

const ALLOWED_STATUSES = new Set(["DRAFT", "APPROVED", "ARCHIVED"]);

export async function GET() {
  const authed = await isAdminAuthenticated();
  if (!authed) {
    return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  }

  const supabase = getSupabaseAdmin();
  if (!supabase) {
    return NextResponse.json({ configured: false, profiles: [] });
  }

  const { data, error } = await supabase
    .from("social_profiles")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) {
    return NextResponse.json(
      { configured: true, profiles: [], error: error.message },
      { status: 500 }
    );
  }

  return NextResponse.json({ configured: true, profiles: data || [] });
}

export async function POST(request: NextRequest) {
  const authed = await isAdminAuthenticated();
  if (!authed) {
    return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  }

  try {
    const body = await request.json();
    const url = typeof body?.url === "string" ? body.url.trim() : "";
    if (!url) {
      return NextResponse.json({ error: "Please provide a profile URL." }, { status: 400 });
    }

    const imported = await importSocialProfile(url);
    const supabase = getSupabaseAdmin();

    if (!supabase) {
      return NextResponse.json({
        configured: false,
        imported,
        saved: false,
        message: "Profile metadata parsed. Connect SUPABASE_SERVICE_ROLE_KEY to persist drafts.",
      });
    }

    const { data, error } = await supabase
      .from("social_profiles")
      .upsert(
        {
          platform: imported.platform,
          username: imported.username,
          profile_url: imported.profileUrl,
          display_name: imported.displayName,
          bio: imported.bio,
          avatar_url: imported.avatarUrl,
          status: "DRAFT",
          is_public: false,
          last_synced_at: new Date().toISOString(),
          sync_error: imported.syncError,
          updated_at: new Date().toISOString(),
        },
        { onConflict: "profile_url" }
      )
      .select()
      .single();

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    await logAdminAudit("social.import", imported.profileUrl, "ok", {
      platform: imported.platform,
    });

    return NextResponse.json({
      configured: true,
      imported,
      profile: data,
      saved: true,
    });
  } catch (err) {
    return NextResponse.json(
      {
        error: err instanceof Error ? err.message : "Invalid social URL.",
      },
      { status: 400 }
    );
  }
}

export async function PATCH(request: NextRequest) {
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
    const id = typeof body?.id === "string" ? body.id.trim() : "";
    if (!id) {
      return NextResponse.json({ error: "Missing profile id." }, { status: 400 });
    }

    const patch: Record<string, unknown> = {
      updated_at: new Date().toISOString(),
    };

    if (typeof body?.display_name === "string") {
      patch.display_name = body.display_name.trim().slice(0, 120);
    }
    if (typeof body?.bio === "string") {
      patch.bio = body.bio.trim().slice(0, 500);
    }
    if (typeof body?.status === "string") {
      const upper = body.status.trim().toUpperCase();
      if (!ALLOWED_STATUSES.has(upper)) {
        return NextResponse.json({ error: "Invalid status." }, { status: 400 });
      }
      patch.status = upper;
    }
    if (typeof body?.is_public === "boolean") {
      patch.is_public = body.is_public;
    }

    const { error } = await supabase
      .from("social_profiles")
      .update(patch)
      .eq("id", id);

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    await logAdminAudit("social.update", id, "ok", {
      status: patch.status,
      is_public: patch.is_public,
    });
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "Invalid payload." }, { status: 400 });
  }
}

export async function DELETE(request: NextRequest) {
  const authed = await isAdminAuthenticated();
  if (!authed) {
    return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  }

  const id = request.nextUrl.searchParams.get("id")?.trim();
  if (!id) {
    return NextResponse.json({ error: "Missing profile id." }, { status: 400 });
  }

  const supabase = getSupabaseAdmin();
  if (!supabase) {
    return NextResponse.json(
      { error: "Supabase is not configured." },
      { status: 503 }
    );
  }

  const { error } = await supabase
    .from("social_profiles")
    .delete()
    .eq("id", id);

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  await logAdminAudit("social.delete", id, "ok");
  return NextResponse.json({ ok: true });
}
