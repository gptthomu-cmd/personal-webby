import { createClient, type SupabaseClient } from "@supabase/supabase-js";

export function getSupabaseAdmin(): SupabaseClient | null {
  const url =
    process.env.NEXT_PUBLIC_SUPABASE_URL || process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) return null;
  return createClient(url, key, {
    auth: { persistSession: false },
  });
}

export async function logAdminAudit(
  action: string,
  target: string,
  result: "ok" | "error" = "ok",
  metadata: Record<string, unknown> = {}
) {
  const supabase = getSupabaseAdmin();
  if (!supabase) return;
  try {
    await supabase.from("website_audit_logs").insert({
      actor: "admin",
      action,
      target,
      result,
      metadata,
    });
  } catch {
    // Non-blocking audit log
  }
}
