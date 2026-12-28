"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import {
  Activity,
  Check,
  CheckCircle2,
  Compass,
  Copy,
  Cpu,
  Download,
  ExternalLink,
  FileText,
  Globe,
  Inbox,
  Layers,
  Loader2,
  Lock,
  LogOut,
  Mail,
  Radar,
  RefreshCw,
  Send,
  Server,
  ShieldCheck,
  Sparkles,
  Trash2,
} from "lucide-react";
import { PROJECTS } from "@/data/projects";
import { ARTICLES } from "@/data/insights";
import { IDEAS } from "@/data/ideas";
import { VENTURES } from "@/data/ventures";
import { SITE_LINKS } from "@/data/site-content";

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
  contactToEmail?: string;
  deployment?: {
    env: string;
    region: string;
    commitSha: string;
    commitRef: string;
    commitMessage: string;
    nodeVersion: string;
  };
  capabilities: Capabilities;
  enquiries: AdminEnquiry[];
  enquiriesError: string | null;
}

interface ProbeResult {
  path: string;
  status: number;
  ok: boolean;
  ms: number;
}

type RegistryTab = "projects" | "ventures" | "insights" | "ideas";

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

  const [probeBusy, setProbeBusy] = useState(false);
  const [probeResults, setProbeResults] = useState<ProbeResult[]>([]);
  const [probeTimestamp, setProbeTimestamp] = useState<string>("");
  const [registryTab, setRegistryTab] = useState<RegistryTab>("projects");
  const [copiedKey, setCopiedKey] = useState<string>("");
  const [aiQuestion, setAiQuestion] = useState("What is NKT Charge Hub?");
  const [aiAnswer, setAiAnswer] = useState("");
  const [aiMode, setAiMode] = useState("");
  const [aiBusy, setAiBusy] = useState(false);
  const [testMailBusy, setTestMailBusy] = useState(false);
  const [testMailStatus, setTestMailStatus] = useState("");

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
    setProbeResults([]);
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

  const handleRunProbe = async () => {
    setProbeBusy(true);
    try {
      const res = await fetch("/api/admin/probe");
      if (res.ok) {
        const data = await res.json();
        setProbeResults(data.results || []);
        setProbeTimestamp(data.checkedAt || "");
      }
    } finally {
      setProbeBusy(false);
    }
  };

  const handleDeleteEnquiry = async (id: string) => {
    const res = await fetch(
      `/api/admin/enquiries?id=${encodeURIComponent(id)}`,
      { method: "DELETE" }
    );
    if (res.ok) {
      setOverview((prev) =>
        prev
          ? {
              ...prev,
              enquiries: prev.enquiries.filter((e) => e.id !== id),
            }
          : prev
      );
    }
  };

  const handleExportCsv = () => {
    if (!overview?.enquiries.length) return;
    const headers = ["id", "name", "email", "phone", "category", "message", "created_at"];
    const escapeCsv = (val: string | null) =>
      `"${String(val ?? "").replace(/"/g, '""')}"`;
    const rows = [
      headers.join(","),
      ...overview.enquiries.map((e) =>
        [
          escapeCsv(e.id),
          escapeCsv(e.name),
          escapeCsv(e.email),
          escapeCsv(e.phone),
          escapeCsv(e.category),
          escapeCsv(e.message),
          escapeCsv(e.created_at),
        ].join(",")
      ),
    ];
    const blob = new Blob([rows.join("\n")], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `thomu-enquiries-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleCopy = async (key: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(""), 1800);
    } catch {}
  };

  const handleTestAssistant = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!aiQuestion.trim()) return;
    setAiBusy(true);
    setAiAnswer("");
    setAiMode("");
    try {
      const res = await fetch("/api/assistant", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question: aiQuestion }),
      });
      const data = await res.json();
      setAiAnswer(data.answer || data.error || "No response.");
      setAiMode(data.mode || (res.ok ? "ok" : "error"));
    } catch {
      setAiAnswer("Network error while testing assistant.");
      setAiMode("error");
    } finally {
      setAiBusy(false);
    }
  };

  const handleTestEmail = async () => {
    setTestMailBusy(true);
    setTestMailStatus("");
    try {
      const res = await fetch("/api/admin/test-email", { method: "POST" });
      const data = await res.json();
      if (res.ok && data.ok) {
        setTestMailStatus(`Test email sent via ${data.driver} to ${data.to}.`);
      } else {
        setTestMailStatus(data.error || "Unable to send test email.");
      }
    } catch {
      setTestMailStatus("Network error while testing email delivery.");
    } finally {
      setTestMailBusy(false);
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
  const activeOrigin = overview?.siteUrl || SITE_LINKS.canonicalDomain;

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
            <p className="mt-1 font-mono text-xs text-[#8E8E93]">
              Active origin: {activeOrigin}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <a
              href="https://vercel.com/georgesthomashobbies/personal-webby"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-10 items-center gap-1.5 rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-2 text-xs font-medium text-[#F5F5F7] transition hover:border-[#38BDF8]/40"
            >
              Vercel
              <ExternalLink className="h-3 w-3 text-[#38BDF8]" />
            </a>
            <a
              href="https://supabase.com/dashboard/project/hyvvalfwyicckoyraqrc"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-10 items-center gap-1.5 rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-2 text-xs font-medium text-[#F5F5F7] transition hover:border-[#14B8A6]/40"
            >
              Supabase
              <ExternalLink className="h-3 w-3 text-[#14B8A6]" />
            </a>
            <a
              href="https://github.com/gptthomu-cmd/personal-webby"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-10 items-center gap-1.5 rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-2 text-xs font-medium text-[#F5F5F7] transition hover:border-white/25"
            >
              GitHub
              <ExternalLink className="h-3 w-3 text-[#8E8E93]" />
            </a>
            <a
              href="https://search.google.com/search-console"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-10 items-center gap-1.5 rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-2 text-xs font-medium text-[#F5F5F7] transition hover:border-[#38BDF8]/40"
            >
              Search Console
              <ExternalLink className="h-3 w-3 text-[#38BDF8]" />
            </a>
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

        {/* Content Inventory Metrics (Clickable to Switch Registry Tab) */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              key: "projects" as const,
              icon: Layers,
              color: "text-[#38BDF8]",
              count: PROJECTS.length,
              label: "Projects in Schema",
            },
            {
              key: "ventures" as const,
              icon: Compass,
              color: "text-[#D6B36A]",
              count: VENTURES.length,
              label: "Ventures Configured",
            },
            {
              key: "insights" as const,
              icon: FileText,
              color: "text-[#14B8A6]",
              count: ARTICLES.length,
              label: "Published Insights",
            },
            {
              key: "ideas" as const,
              icon: Cpu,
              color: "text-[#38BDF8]",
              count: IDEAS.length,
              label: "Ideas in Lab",
            },
          ].map((card) => {
            const Icon = card.icon;
            const active = registryTab === card.key;
            return (
              <button
                key={card.key}
                type="button"
                onClick={() => setRegistryTab(card.key)}
                className={`liquid-glass rounded-2xl p-5 text-left transition ${
                  active
                    ? "border-[#38BDF8]/45 bg-[#38BDF8]/[0.06]"
                    : "hover:border-white/25"
                }`}
              >
                <Icon className={`h-5 w-5 ${card.color}`} />
                <p className="mt-3 text-2xl font-semibold text-[#F5F5F7]">
                  {card.count}
                </p>
                <p className="text-xs text-[#8E8E93]">{card.label}</p>
              </button>
            );
          })}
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

            <div className="mt-4 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={handleTestEmail}
                disabled={testMailBusy}
                className="inline-flex min-h-9 items-center gap-1.5 rounded-xl border border-[#38BDF8]/40 bg-[#38BDF8]/12 px-3.5 py-1.5 text-xs font-medium text-[#F5F5F7] transition hover:border-[#38BDF8] disabled:opacity-50"
              >
                {testMailBusy ? (
                  <Loader2 className="h-3.5 w-3.5 animate-spin text-[#38BDF8]" />
                ) : (
                  <Mail className="h-3.5 w-3.5 text-[#38BDF8]" />
                )}
                Send Test Email
              </button>
              {testMailStatus && (
                <span className="text-xs text-[#8E8E93]">{testMailStatus}</span>
              )}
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
                  { label: "vCard (.vcf)", href: "/api/vcard" },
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

        {/* Live Endpoint & Feed Probe */}
        <div className="liquid-glass rounded-2xl p-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 text-[#38BDF8]">
                <Radar className="h-4 w-4" />
                <h2 className="text-base font-semibold text-[#F5F5F7]">
                  Live Route &amp; Feed Probe
                </h2>
              </div>
              <p className="mt-1 text-xs text-[#8E8E93]">
                Test HTTP status and latency across core pages, sitemaps, feeds, and API endpoints.
              </p>
            </div>

            <button
              type="button"
              onClick={handleRunProbe}
              disabled={probeBusy}
              className="inline-flex min-h-10 items-center gap-2 rounded-xl border border-[#38BDF8]/45 bg-[#38BDF8]/15 px-4 py-2 text-xs font-medium text-[#F5F5F7] transition hover:border-[#38BDF8] disabled:opacity-50"
            >
              {probeBusy ? (
                <Loader2 className="h-3.5 w-3.5 animate-spin text-[#38BDF8]" />
              ) : (
                <Radar className="h-3.5 w-3.5 text-[#38BDF8]" />
              )}
              {probeBusy ? "Probing..." : "Run Full Probe"}
            </button>
          </div>

          {probeResults.length > 0 && (
            <div className="mt-5 space-y-3">
              <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
                {probeResults.map((item) => (
                  <div
                    key={item.path}
                    className="flex items-center justify-between rounded-xl border border-white/[0.06] bg-[#050507]/70 px-3.5 py-2.5"
                  >
                    <span className="truncate font-mono text-xs text-[#F5F5F7]">
                      {item.path}
                    </span>
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-[10px] text-[#8E8E93]">
                        {item.ms}ms
                      </span>
                      <span
                        className={`rounded-full px-2 py-0.5 font-mono text-[10px] ${
                          item.ok
                            ? "border border-[#14B8A6]/35 bg-[#14B8A6]/12 text-[#14B8A6]"
                            : "border border-red-500/35 bg-red-500/12 text-red-400"
                        }`}
                      >
                        {item.status || "ERR"}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
              {probeTimestamp && (
                <p className="font-mono text-[11px] text-[#8E8E93]">
                  Last probed: {new Date(probeTimestamp).toLocaleString()}
                </p>
              )}
            </div>
          )}
        </div>

        {/* Content & Venture Registry Explorer */}
        <div className="liquid-glass rounded-2xl p-6">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/[0.06] pb-4">
            <h2 className="text-base font-semibold text-[#F5F5F7]">
              Content &amp; Venture Registry
            </h2>
            <div className="flex flex-wrap gap-2">
              {(["projects", "ventures", "insights", "ideas"] as const).map(
                (tab) => (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setRegistryTab(tab)}
                    className={`rounded-lg px-3 py-1.5 font-mono text-[11px] uppercase transition ${
                      registryTab === tab
                        ? "border border-[#38BDF8]/40 bg-[#38BDF8]/15 text-[#F5F5F7]"
                        : "border border-white/10 bg-white/[0.03] text-[#8E8E93] hover:text-[#F5F5F7]"
                    }`}
                  >
                    {tab}
                  </button>
                )
              )}
            </div>
          </div>

          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {registryTab === "projects" &&
              PROJECTS.map((p) => (
                <Link
                  key={p.slug}
                  href={`/projects/${p.slug}`}
                  className="flex items-center justify-between rounded-xl border border-white/[0.06] bg-[#050507]/70 px-4 py-3 transition hover:border-[#38BDF8]/40"
                >
                  <div className="min-w-0 pr-3">
                    <p className="truncate text-sm font-medium text-[#F5F5F7]">
                      {p.name}
                    </p>
                    <p className="truncate text-xs text-[#8E8E93]">
                      {p.category} · {p.status}
                    </p>
                  </div>
                  <ExternalLink className="h-3.5 w-3.5 shrink-0 text-[#8E8E93]" />
                </Link>
              ))}

            {registryTab === "ventures" &&
              VENTURES.map((v) => (
                <Link
                  key={v.id}
                  href="/ventures"
                  className="flex items-center justify-between rounded-xl border border-white/[0.06] bg-[#050507]/70 px-4 py-3 transition hover:border-[#38BDF8]/40"
                >
                  <div className="min-w-0 pr-3">
                    <p className="truncate text-sm font-medium text-[#F5F5F7]">
                      {v.name}
                    </p>
                    <p className="truncate text-xs text-[#8E8E93]">
                      {v.sector} · {v.status}
                    </p>
                  </div>
                  <ExternalLink className="h-3.5 w-3.5 shrink-0 text-[#8E8E93]" />
                </Link>
              ))}

            {registryTab === "insights" &&
              ARTICLES.map((a) => (
                <Link
                  key={a.slug}
                  href={`/insights/${a.slug}`}
                  className="flex items-center justify-between rounded-xl border border-white/[0.06] bg-[#050507]/70 px-4 py-3 transition hover:border-[#38BDF8]/40"
                >
                  <div className="min-w-0 pr-3">
                    <p className="truncate text-sm font-medium text-[#F5F5F7]">
                      {a.title}
                    </p>
                    <p className="truncate text-xs text-[#8E8E93]">
                      {a.category} · {a.publishedAt}
                    </p>
                  </div>
                  <ExternalLink className="h-3.5 w-3.5 shrink-0 text-[#8E8E93]" />
                </Link>
              ))}

            {registryTab === "ideas" &&
              IDEAS.map((idea) => (
                <Link
                  key={idea.id}
                  href="/ideas"
                  className="flex items-center justify-between rounded-xl border border-white/[0.06] bg-[#050507]/70 px-4 py-3 transition hover:border-[#38BDF8]/40"
                >
                  <div className="min-w-0 pr-3">
                    <p className="truncate text-sm font-medium text-[#F5F5F7]">
                      {idea.title}
                    </p>
                    <p className="truncate text-xs text-[#8E8E93]">
                      {idea.category} · {idea.status}
                    </p>
                  </div>
                  <ExternalLink className="h-3.5 w-3.5 shrink-0 text-[#8E8E93]" />
                </Link>
              ))}
          </div>
        </div>

        {/* Quick Copy Identity & Links Kit */}
        <div className="liquid-glass rounded-2xl p-6">
          <h2 className="text-base font-semibold text-[#F5F5F7]">
            Quick Copy Identity &amp; Endpoints
          </h2>
          <div className="mt-4 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
            {[
              { key: "email", label: "Official Email", value: SITE_LINKS.email },
              { key: "origin", label: "Active Origin", value: activeOrigin },
              { key: "vcard", label: "vCard URL", value: `${activeOrigin}/api/vcard` },
              { key: "linkedin", label: "LinkedIn", value: SITE_LINKS.socials.linkedin },
              { key: "github", label: "GitHub", value: "https://github.com/gptthomu-cmd" },
              { key: "x", label: "X (Twitter)", value: "https://x.com/thomudidnot" },
            ].map((item) => (
              <button
                key={item.key}
                type="button"
                onClick={() => handleCopy(item.key, item.value)}
                className="flex items-center justify-between rounded-xl border border-white/[0.06] bg-[#050507]/70 px-3.5 py-2.5 text-left transition hover:border-[#38BDF8]/40"
              >
                <div className="min-w-0 pr-2">
                  <p className="font-mono text-[10px] uppercase text-[#8E8E93]">
                    {item.label}
                  </p>
                  <p className="truncate text-xs text-[#F5F5F7]">{item.value}</p>
                </div>
                {copiedKey === item.key ? (
                  <Check className="h-3.5 w-3.5 shrink-0 text-[#14B8A6]" />
                ) : (
                  <Copy className="h-3.5 w-3.5 shrink-0 text-[#8E8E93]" />
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Deployment Runtime + AI Assistant Diagnostics */}
        <div className="grid gap-6 lg:grid-cols-2">
          <div className="liquid-glass rounded-2xl p-6">
            <div className="flex items-center gap-2 text-[#14B8A6]">
              <Server className="h-4 w-4" />
              <h2 className="text-base font-semibold text-[#F5F5F7]">
                Runtime &amp; Deployment Metadata
              </h2>
            </div>
            <div className="mt-4 grid grid-cols-2 gap-3">
              {[
                { label: "Environment", value: overview?.deployment?.env || "production" },
                { label: "Region", value: overview?.deployment?.region || "iad1" },
                {
                  label: "Git Commit",
                  value: `${overview?.deployment?.commitRef || "main"} @ ${
                    overview?.deployment?.commitSha || "local"
                  }`,
                },
                { label: "Node Runtime", value: overview?.deployment?.nodeVersion || "v22" },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-xl border border-white/[0.06] bg-[#050507]/70 px-3.5 py-2.5"
                >
                  <p className="font-mono text-[10px] uppercase text-[#8E8E93]">
                    {stat.label}
                  </p>
                  <p className="mt-0.5 truncate font-mono text-xs text-[#F5F5F7]">
                    {stat.value}
                  </p>
                </div>
              ))}
            </div>
            {overview?.deployment?.commitMessage && (
              <p className="mt-3 truncate rounded-xl border border-white/[0.06] bg-[#050507]/70 px-3.5 py-2 font-mono text-[11px] text-[#8E8E93]">
                {overview.deployment.commitMessage}
              </p>
            )}
            {overview?.contactToEmail && (
              <p className="mt-2 font-mono text-[11px] text-[#8E8E93]">
                Enquiry route target:{" "}
                <span className="text-[#F5F5F7]">{overview.contactToEmail}</span>
              </p>
            )}
          </div>

          <div className="liquid-glass rounded-2xl p-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-[#38BDF8]">
                <Sparkles className="h-4 w-4" />
                <h2 className="text-base font-semibold text-[#F5F5F7]">
                  Public AI Assistant Tester
                </h2>
              </div>
              {aiMode && (
                <span className="rounded-full border border-[#38BDF8]/30 bg-[#38BDF8]/10 px-2.5 py-0.5 font-mono text-[10px] uppercase text-[#38BDF8]">
                  mode: {aiMode}
                </span>
              )}
            </div>
            <form onSubmit={handleTestAssistant} className="mt-4 flex gap-2">
              <input
                type="text"
                value={aiQuestion}
                onChange={(e) => setAiQuestion(e.target.value)}
                placeholder="Ask a test question..."
                className="flex-1 rounded-xl border border-white/10 bg-[#050507] px-3.5 py-2 text-xs text-[#F5F5F7] placeholder-[#8E8E93]/60 outline-none focus:border-[#38BDF8]/60"
              />
              <button
                type="submit"
                disabled={aiBusy}
                className="inline-flex min-h-10 items-center gap-1.5 rounded-xl border border-[#38BDF8]/45 bg-[#38BDF8]/15 px-4 py-2 text-xs font-medium text-[#F5F5F7] transition hover:border-[#38BDF8] disabled:opacity-50"
              >
                {aiBusy ? (
                  <Loader2 className="h-3.5 w-3.5 animate-spin text-[#38BDF8]" />
                ) : (
                  <Send className="h-3.5 w-3.5 text-[#38BDF8]" />
                )}
                Test
              </button>
            </form>
            {aiAnswer && (
              <p className="mt-3 rounded-xl border border-white/[0.06] bg-[#050507]/70 p-3 text-xs leading-relaxed text-[#8E8E93]">
                {aiAnswer}
              </p>
            )}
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

            <div className="flex flex-wrap items-center gap-2">
              {caps?.supabaseConfigured && (
                <input
                  type="search"
                  value={enquiryFilter}
                  onChange={(e) => setEnquiryFilter(e.target.value)}
                  placeholder="Filter enquiries..."
                  className="w-full rounded-xl border border-white/10 bg-[#050507] px-3.5 py-1.5 text-xs text-[#F5F5F7] placeholder-[#8E8E93]/60 outline-none focus:border-[#38BDF8]/60 sm:w-56"
                />
              )}
              {Boolean(overview?.enquiries.length) && (
                <button
                  type="button"
                  onClick={handleExportCsv}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs font-medium text-[#F5F5F7] transition hover:border-[#38BDF8]/40"
                >
                  <Download className="h-3.5 w-3.5 text-[#38BDF8]" />
                  Export CSV
                </button>
              )}
            </div>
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
                    <div className="flex items-center gap-2">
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
                      <button
                        type="button"
                        onClick={() => handleDeleteEnquiry(item.id)}
                        aria-label={`Delete enquiry from ${item.name}`}
                        className="inline-flex items-center rounded-lg border border-white/10 bg-white/[0.04] p-1.5 text-[#8E8E93] transition hover:border-red-400/40 hover:text-red-400"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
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
