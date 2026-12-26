"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import {
  Activity,
  CheckCircle2,
  Compass,
  Cpu,
  ExternalLink,
  FileText,
  Globe,
  Inbox,
  Layers,
  Loader2,
  Lock,
  LogOut,
  Mail,
  RefreshCw,
  Send,
  ShieldCheck,
} from "lucide-react";
import { PROJECTS } from "@/data/projects";
import { ARTICLES } from "@/data/insights";
import { IDEAS } from "@/data/ideas";
import { VENTURES } from "@/data/ventures";

interface Capabilities {
  mailConfigured: boolean;
  supabaseConfigured: boolean;
  turnstileConfigured: boolean;
  geminiConfigured: boolean;
  indexNowConfigured: boolean;
}

interface AdminEnquiry {
  id: string;
  name: string;
  email: string;
  phone: string | null;
  category: string;
  message: string;
  created_at: string;
}

interface OverviewData {
  siteUrl: string;
  capabilities: Capabilities;
  enquiries: AdminEnquiry[];
  enquiriesError: string | null;
}

export default function AdminPage() {
  const [loading, setLoading] = useState(true);
  const [configured, setConfigured] = useState(false);
  const [authenticated, setAuthenticated] = useState(false);
  const [passcode, setPasscode] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const [overview, setOverview] = useState<OverviewData | null>(null);
  const [overviewLoading, setOverviewLoading] = useState(false);
  const [indexNowStatus, setIndexNowStatus] = useState<string>("");
  const [indexNowBusy, setIndexNowBusy] = useState(false);
  const [customUrl, setCustomUrl] = useState("");
  const [enquiryFilter, setEnquiryFilter] = useState("");

  const loadOverview = useCallback(async () => {
    setOverviewLoading(true);
    try {
      const res = await fetch("/api/admin/overview");
      if (res.ok) {
        const data = (await res.json()) as OverviewData;
        setOverview(data);
      }
    } finally {
      setOverviewLoading(false);
    }
  }, []);

  useEffect(() => {
    fetch("/api/admin/session")
      .then((r) => r.json())
      .then((data) => {
        setConfigured(Boolean(data.configured));
        const authed = Boolean(data.authenticated);
        setAuthenticated(authed);
        if (authed) {
          loadOverview();
        }
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [loadOverview]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSubmitting(true);
    try {
      const res = await fetch("/api/admin/session", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ passcode }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Authentication failed.");
        return;
      }
      setAuthenticated(true);
      setPasscode("");
      await loadOverview();
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleLogout = async () => {
    await fetch("/api/admin/session", { method: "DELETE" });
    setAuthenticated(false);
    setOverview(null);
  };

  const handlePingIndexNow = async (urls?: string[]) => {
    setIndexNowBusy(true);
    setIndexNowStatus("");
    try {
      const res = await fetch("/api/admin/indexnow", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(urls ? { urls } : {}),
      });
      const data = await res.json();
      if (!res.ok) {
        setIndexNowStatus(data.error || "IndexNow ping failed.");
        return;
      }
      setIndexNowStatus(
        `IndexNow HTTP ${data.status} — submitted ${data.submittedCount} URL(s).`
      );
      if (urls) setCustomUrl("");
    } catch {
      setIndexNowStatus("Network error while pinging IndexNow.");
    } finally {
      setIndexNowBusy(false);
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-[70vh] items-center justify-center bg-[#050507] text-sm text-[#8E8E93]">
        Verifying admin session...
      </div>
    );
  }

  if (!authenticated) {
    return (
      <div className="flex min-h-[75vh] items-center justify-center bg-[#050507] px-4 py-20">
        <div className="liquid-glass w-full max-w-md rounded-2xl p-6 sm:p-8">
          <div className="flex items-center gap-2 text-[#38BDF8]">
            <Lock className="h-4 w-4" />
            <span className="font-mono text-xs uppercase tracking-[0.2em]">
              THOMU Private Console
            </span>
          </div>
          <h1 className="mt-3 text-2xl font-semibold tracking-[-0.02em] text-[#F5F5F7]">
            Admin Authentication
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-[#8E8E93]">
            {configured
              ? "Enter your server-configured admin passcode to access diagnostics, IndexNow controls, and enquiry logs."
              : "Admin access is currently disabled. Set ADMIN_PASSCODE in your environment variables to enable."}
          </p>

          <form onSubmit={handleLogin} className="mt-6 space-y-4">
            <input
              type="password"
              value={passcode}
              onChange={(e) => setPasscode(e.target.value)}
              disabled={!configured || submitting}
              placeholder="Admin passcode"
              className="w-full rounded-xl border border-white/10 bg-[#050507] px-4 py-2.5 text-sm text-[#F5F5F7] placeholder-[#8E8E93]/60 outline-none transition focus:border-[#38BDF8]/60 disabled:opacity-50"
            />
            {error && <p className="text-xs text-red-400">{error}</p>}
            <button
              type="submit"
              disabled={!configured || !passcode || submitting}
              className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl border border-[#38BDF8]/50 bg-[#38BDF8]/15 py-2.5 text-sm font-medium text-[#F5F5F7] transition hover:border-[#38BDF8] disabled:opacity-50"
            >
              {submitting ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin text-[#38BDF8]" />
                  Verifying...
                </>
              ) : (
                "Unlock Console"
              )}
            </button>
          </form>
        </div>
      </div>
    );
  }

  const caps = overview?.capabilities;
  const filteredEnquiries = (overview?.enquiries || []).filter((item) => {
    const q = enquiryFilter.trim().toLowerCase();
    if (!q) return true;
    return (
      item.name.toLowerCase().includes(q) ||
      item.email.toLowerCase().includes(q) ||
      item.category.toLowerCase().includes(q) ||
      item.message.toLowerCase().includes(q)
    );
  });

  const capabilityRows = caps
    ? [
        { label: "Mail Delivery (Resend / SMTP)", ok: caps.mailConfigured },
        { label: "Supabase Enquiry Backup", ok: caps.supabaseConfigured },
        { label: "Cloudflare Turnstile", ok: caps.turnstileConfigured },
        { label: "Gemini AI Assistant", ok: caps.geminiConfigured },
        { label: "IndexNow Endpoint", ok: caps.indexNowConfigured },
      ]
    : [];

  return (
    <div className="min-h-screen bg-[#050507] py-16 sm:py-20">
      <div className="mx-auto max-w-6xl space-y-8 px-4 sm:px-6">
        {/* Top Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/[0.06] pb-6">
          <div>
            <div className="flex items-center gap-2 text-[#14B8A6]">
              <ShieldCheck className="h-4 w-4" />
              <span className="font-mono text-xs uppercase tracking-[0.2em]">
                Authenticated Session · 8h TTL
              </span>
            </div>
            <h1 className="mt-2 text-3xl font-semibold tracking-[-0.03em] text-[#F5F5F7]">
              THOMU Control Console
            </h1>
            {overview?.siteUrl && (
              <p className="mt-1 font-mono text-xs text-[#8E8E93]">
                Active origin: {overview.siteUrl}
              </p>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={loadOverview}
              disabled={overviewLoading}
              className="inline-flex min-h-10 items-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-2 text-xs font-medium text-[#F5F5F7] transition hover:border-white/25 disabled:opacity-50"
            >
              <RefreshCw
                className={`h-3.5 w-3.5 text-[#38BDF8] ${
                  overviewLoading ? "animate-spin" : ""
                }`}
              />
              Refresh
            </button>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex min-h-10 items-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-4 py-2 text-xs font-medium text-[#8E8E93] transition hover:border-red-400/40 hover:text-[#F5F5F7]"
            >
              <LogOut className="h-3.5 w-3.5" />
              Lock Session
            </button>
          </div>
        </div>

        {/* Content Inventory Metrics */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Link
            href="/projects"
            className="liquid-glass rounded-2xl p-5 transition hover:border-white/25"
          >
            <Layers className="h-5 w-5 text-[#38BDF8]" />
            <p className="mt-3 text-2xl font-semibold text-[#F5F5F7]">
              {PROJECTS.length}
            </p>
            <p className="text-xs text-[#8E8E93]">Projects in Schema</p>
          </Link>
          <Link
            href="/ventures"
            className="liquid-glass rounded-2xl p-5 transition hover:border-white/25"
          >
            <Compass className="h-5 w-5 text-[#D6B36A]" />
            <p className="mt-3 text-2xl font-semibold text-[#F5F5F7]">
              {VENTURES.length}
            </p>
            <p className="text-xs text-[#8E8E93]">Ventures Configured</p>
          </Link>
          <Link
            href="/insights"
            className="liquid-glass rounded-2xl p-5 transition hover:border-white/25"
          >
            <FileText className="h-5 w-5 text-[#14B8A6]" />
            <p className="mt-3 text-2xl font-semibold text-[#F5F5F7]">
              {ARTICLES.length}
            </p>
            <p className="text-xs text-[#8E8E93]">Published Insights</p>
          </Link>
          <Link
            href="/ideas"
            className="liquid-glass rounded-2xl p-5 transition hover:border-white/25"
          >
            <Cpu className="h-5 w-5 text-[#38BDF8]" />
            <p className="mt-3 text-2xl font-semibold text-[#F5F5F7]">
              {IDEAS.length}
            </p>
            <p className="text-xs text-[#8E8E93]">Ideas in Lab</p>
          </Link>
        </div>

        {/* System Health + IndexNow Controls */}
        <div className="grid gap-6 lg:grid-cols-2">
          <div className="liquid-glass rounded-2xl p-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-[#38BDF8]">
                <Activity className="h-4 w-4" />
                <h2 className="text-base font-semibold text-[#F5F5F7]">
                  System &amp; Integration Status
                </h2>
              </div>
              <a
                href="/api/health"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-mono text-[11px] text-[#8E8E93] hover:text-[#38BDF8]"
              >
                /api/health
                <ExternalLink className="h-3 w-3" />
              </a>
            </div>

            <div className="mt-5 space-y-2.5">
              {capabilityRows.map((row) => (
                <div
                  key={row.label}
                  className="flex items-center justify-between rounded-xl border border-white/[0.06] bg-[#050507]/70 px-4 py-2.5"
                >
                  <span className="text-xs text-[#F5F5F7]">{row.label}</span>
                  <span
                    className={`rounded-full px-2.5 py-0.5 font-mono text-[10px] uppercase ${
                      row.ok
                        ? "border border-[#14B8A6]/35 bg-[#14B8A6]/12 text-[#14B8A6]"
                        : "border border-white/10 bg-white/[0.04] text-[#8E8E93]"
                    }`}
                  >
                    {row.ok ? "Active" : "Not Set"}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="liquid-glass flex flex-col justify-between rounded-2xl p-6">
            <div>
              <div className="flex items-center gap-2 text-[#38BDF8]">
                <Globe className="h-4 w-4" />
                <h2 className="text-base font-semibold text-[#F5F5F7]">
                  Search &amp; IndexNow Control
                </h2>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-[#8E8E93]">
                Notify Bing, Yandex, and IndexNow partners immediately after publishing new content or updates.
              </p>

              <div className="mt-4 flex flex-wrap gap-2">
                {[
                  { label: "sitemap.xml", href: "/sitemap.xml" },
                  { label: "rss.xml", href: "/rss.xml" },
                  { label: "robots.txt", href: "/robots.txt" },
                  { label: "llms.txt", href: "/llms.txt" },
                ].map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 rounded-lg border border-white/10 bg-white/[0.03] px-2.5 py-1 font-mono text-[11px] text-[#8E8E93] transition hover:border-[#38BDF8]/40 hover:text-[#F5F5F7]"
                  >
                    {link.label}
                    <ExternalLink className="h-3 w-3" />
                  </a>
                ))}
              </div>
            </div>

            <div className="mt-5 space-y-3">
              <div className="flex flex-col gap-2 sm:flex-row">
                <input
                  type="url"
                  value={customUrl}
                  onChange={(e) => setCustomUrl(e.target.value)}
                  placeholder="Optional specific URL on this domain..."
                  className="flex-1 rounded-xl border border-white/10 bg-[#050507] px-3.5 py-2 text-xs text-[#F5F5F7] placeholder-[#8E8E93]/60 outline-none focus:border-[#38BDF8]/60"
                />
                <button
                  type="button"
                  disabled={indexNowBusy}
                  onClick={() =>
                    handlePingIndexNow(
                      customUrl.trim() ? [customUrl.trim()] : undefined
                    )
                  }
                  className="inline-flex min-h-10 items-center justify-center gap-2 rounded-xl border border-[#38BDF8]/45 bg-[#38BDF8]/15 px-4 py-2 text-xs font-medium text-[#F5F5F7] transition hover:border-[#38BDF8] disabled:opacity-50"
                >
                  {indexNowBusy ? (
                    <Loader2 className="h-3.5 w-3.5 animate-spin text-[#38BDF8]" />
                  ) : (
                    <Send className="h-3.5 w-3.5 text-[#38BDF8]" />
                  )}
                  {customUrl.trim() ? "Ping URL" : "Ping Core Pages"}
                </button>
              </div>

              {indexNowStatus && (
                <div className="flex items-center gap-2 rounded-xl border border-[#14B8A6]/35 bg-[#14B8A6]/10 px-3.5 py-2 text-xs text-[#14B8A6]">
                  <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />
                  <span>{indexNowStatus}</span>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Contact Enquiries Inbox */}
        <div className="liquid-glass rounded-2xl p-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-2 text-[#14B8A6]">
              <Inbox className="h-4 w-4" />
              <h2 className="text-base font-semibold text-[#F5F5F7]">
                Contact Enquiries Inbox
              </h2>
            </div>

            {caps?.supabaseConfigured && (
              <input
                type="search"
                value={enquiryFilter}
                onChange={(e) => setEnquiryFilter(e.target.value)}
                placeholder="Filter enquiries..."
                className="w-full rounded-xl border border-white/10 bg-[#050507] px-3.5 py-1.5 text-xs text-[#F5F5F7] placeholder-[#8E8E93]/60 outline-none focus:border-[#38BDF8]/60 sm:w-64"
              />
            )}
          </div>

          {!caps?.supabaseConfigured ? (
            <p className="mt-4 text-sm text-[#8E8E93]">
              Supabase lead backup is not configured yet. Add{" "}
              <code className="font-mono text-[#38BDF8]">NEXT_PUBLIC_SUPABASE_URL</code>{" "}
              and{" "}
              <code className="font-mono text-[#38BDF8]">SUPABASE_SERVICE_ROLE_KEY</code>{" "}
              to store and view incoming contact form enquiries here.
            </p>
          ) : overview?.enquiriesError ? (
            <p className="mt-4 text-xs text-red-400">
              {overview.enquiriesError}
            </p>
          ) : filteredEnquiries.length === 0 ? (
            <p className="mt-4 text-sm text-[#8E8E93]">
              No enquiries found.
            </p>
          ) : (
            <div className="mt-4 space-y-3">
              {filteredEnquiries.map((item) => (
                <div
                  key={item.id}
                  className="rounded-xl border border-white/[0.06] bg-[#050507]/70 p-4"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-sm font-medium text-[#F5F5F7]">
                        {item.name}
                      </span>
                      <span className="rounded-full border border-[#38BDF8]/30 bg-[#38BDF8]/10 px-2.5 py-0.5 font-mono text-[10px] text-[#38BDF8]">
                        {item.category}
                      </span>
                      {item.phone && (
                        <span className="font-mono text-xs text-[#8E8E93]">
                          {item.phone}
                        </span>
                      )}
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-[11px] text-[#8E8E93]">
                        {new Date(item.created_at).toLocaleString()}
                      </span>
                      <a
                        href={`mailto:${item.email}`}
                        className="inline-flex items-center gap-1 rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1 text-xs text-[#F5F5F7] hover:border-[#38BDF8]/40"
                      >
                        <Mail className="h-3 w-3 text-[#38BDF8]" />
                        Reply
                      </a>
                    </div>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-[#8E8E93]">
                    {item.message}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
