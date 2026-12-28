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
  LayoutDashboard,
  Loader2,
  Lock,
  LogOut,
  Mail,
  Radar,
  RefreshCw,
  Send,
  Server,
  Share2,
  Shield,
  ShieldCheck,
  Sliders,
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
  reference_id: string | null;
  name: string;
  email: string;
  phone: string | null;
  category: string;
  message: string;
  status: string;
  internal_notes: string | null;
  created_at: string;
}

interface AdminAuditLog {
  id: string;
  actor: string;
  action: string;
  target: string;
  result: string;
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
  auditLogs?: AdminAuditLog[];
  enquiriesError: string | null;
}

interface ProbeResult {
  path: string;
  status: number;
  ok: boolean;
  ms: number;
}

type AdminSection =
  | "overview"
  | "crm"
  | "social"
  | "google"
  | "cms"
  | "seo-media"
  | "security";
type RegistryTab = "projects" | "ventures" | "insights" | "ideas";

interface SocialProfileRow {
  id?: string;
  platform: string;
  username: string;
  profile_url: string;
  display_name: string | null;
  bio: string | null;
  avatar_url: string | null;
  status: string;
  is_public: boolean;
  sync_error: string | null;
}

interface GoogleServiceRow {
  id: string;
  name: string;
  purpose: string;
  status: "connected" | "verified" | "not_configured";
  requiredEnv: string[];
  notes: string;
}

const ENQUIRY_STATUSES = [
  "NEW",
  "REVIEWING",
  "RESPONDED",
  "CLOSED",
  "ARCHIVED",
] as const;

export default function AdminPage() {
  const [loading, setLoading] = useState(true);
  const [configured, setConfigured] = useState(false);
  const [authenticated, setAuthenticated] = useState(false);
  const [passcode, setPasscode] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const [section, setSection] = useState<AdminSection>("overview");
  const [overview, setOverview] = useState<OverviewData | null>(null);
  const [overviewLoading, setOverviewLoading] = useState(false);

  const [indexNowStatus, setIndexNowStatus] = useState<string>("");
  const [indexNowBusy, setIndexNowBusy] = useState(false);
  const [customUrl, setCustomUrl] = useState("");

  const [enquiryFilter, setEnquiryFilter] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("ALL");
  const [notesDraft, setNotesDraft] = useState<Record<string, string>>({});
  const [savingId, setSavingId] = useState<string>("");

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

  const [featureFlags, setFeatureFlags] = useState<Record<string, boolean>>({
    enableAssistant: true,
    enableLabPreviews: true,
    enableBilingualToggle: true,
  });
  const [settingsSaved, setSettingsSaved] = useState("");

  const [socialUrl, setSocialUrl] = useState("");
  const [socialBusy, setSocialBusy] = useState(false);
  const [socialMsg, setSocialMsg] = useState("");
  const [socialProfiles, setSocialProfiles] = useState<SocialProfileRow[]>([]);
  const [googleServices, setGoogleServices] = useState<GoogleServiceRow[]>([]);

  const loadOverview = useCallback(async () => {
    setOverviewLoading(true);
    try {
      const [ovRes, setRes, socRes, intRes] = await Promise.all([
        fetch("/api/admin/overview"),
        fetch("/api/admin/settings"),
        fetch("/api/admin/social"),
        fetch("/api/admin/integrations"),
      ]);
      if (ovRes.ok) {
        const data = (await ovRes.json()) as OverviewData;
        setOverview(data);
      }
      if (setRes.ok) {
        const sData = await setRes.json();
        if (sData?.settings?.feature_flags) {
          setFeatureFlags((prev) => ({
            ...prev,
            ...sData.settings.feature_flags,
          }));
        }
      }
      if (socRes.ok) {
        const socData = await socRes.json();
        setSocialProfiles(socData.profiles || []);
      }
      if (intRes.ok) {
        const intData = await intRes.json();
        setGoogleServices(intData.services || []);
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

  const handleUpdateEnquiry = async (
    id: string,
    patch: { status?: string; internal_notes?: string }
  ) => {
    setSavingId(id);
    try {
      const res = await fetch("/api/admin/enquiries", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, ...patch }),
      });
      if (res.ok) {
        setOverview((prev) =>
          prev
            ? {
                ...prev,
                enquiries: prev.enquiries.map((item) =>
                  item.id === id ? { ...item, ...patch } : item
                ),
              }
            : prev
        );
      }
    } finally {
      setSavingId("");
    }
  };

  const handleDeleteEnquiry = async (id: string) => {
    if (!window.confirm("Delete this enquiry permanently?")) return;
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
    const headers = [
      "id",
      "reference_id",
      "status",
      "name",
      "email",
      "phone",
      "category",
      "message",
      "internal_notes",
      "created_at",
    ];
    const escapeCsv = (val: string | null) =>
      `"${String(val ?? "").replace(/"/g, '""')}"`;
    const rows = [
      headers.join(","),
      ...overview.enquiries.map((e) =>
        [
          escapeCsv(e.id),
          escapeCsv(e.reference_id),
          escapeCsv(e.status),
          escapeCsv(e.name),
          escapeCsv(e.email),
          escapeCsv(e.phone),
          escapeCsv(e.category),
          escapeCsv(e.message),
          escapeCsv(e.internal_notes),
          escapeCsv(e.created_at),
        ].join(",")
      ),
    ];
    const blob = new Blob([rows.join("\n")], {
      type: "text/csv;charset=utf-8;",
    });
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

  const handleSaveFlags = async () => {
    setSettingsSaved("");
    const res = await fetch("/api/admin/settings", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ key: "feature_flags", value: featureFlags }),
    });
    if (res.ok) {
      setSettingsSaved("Feature flags saved to Supabase.");
      await loadOverview();
    } else {
      const data = await res.json().catch(() => ({}));
      setSettingsSaved(data.error || "Unable to save settings.");
    }
  };

  const handleImportSocial = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!socialUrl.trim()) return;
    setSocialBusy(true);
    setSocialMsg("");
    try {
      const res = await fetch("/api/admin/social", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url: socialUrl }),
      });
      const data = await res.json();
      if (!res.ok) {
        setSocialMsg(data.error || "Failed to import profile.");
        return;
      }
      setSocialUrl("");
      if (data.saved && data.profile) {
        setSocialProfiles((prev) => [
          data.profile,
          ...prev.filter((p) => p.profile_url !== data.profile.profile_url),
        ]);
        setSocialMsg(
          `Imported ${data.imported.platform} (@${data.imported.username}) as DRAFT.`
        );
      } else if (data.imported) {
        setSocialProfiles((prev) => [
          {
            platform: data.imported.platform,
            username: data.imported.username,
            profile_url: data.imported.profileUrl,
            display_name: data.imported.displayName,
            bio: data.imported.bio,
            avatar_url: data.imported.avatarUrl,
            status: "DRAFT",
            is_public: false,
            sync_error: data.imported.syncError,
          },
          ...prev,
        ]);
        setSocialMsg(
          data.message || "Parsed profile preview (connect SUPABASE_SERVICE_ROLE_KEY to save)."
        );
      }
    } catch {
      setSocialMsg("Network error importing profile.");
    } finally {
      setSocialBusy(false);
    }
  };

  const handleApproveSocial = async (
    id: string,
    patch: { status?: string; is_public?: boolean }
  ) => {
    const res = await fetch("/api/admin/social", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, ...patch }),
    });
    if (res.ok) {
      setSocialProfiles((prev) =>
        prev.map((p) => (p.id === id ? { ...p, ...patch } : p))
      );
    }
  };

  const handleDeleteSocial = async (id: string) => {
    if (!window.confirm("Remove this social profile?")) return;
    const res = await fetch(
      `/api/admin/social?id=${encodeURIComponent(id)}`,
      { method: "DELETE" }
    );
    if (res.ok) {
      setSocialProfiles((prev) => prev.filter((p) => p.id !== id));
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
              ? "Enter your server-configured admin passcode to access diagnostics, CRM enquiries, SEO controls, and audit logs."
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
    const matchesStatus =
      statusFilter === "ALL" || (item.status || "NEW") === statusFilter;
    const q = enquiryFilter.trim().toLowerCase();
    const matchesQuery =
      !q ||
      item.name.toLowerCase().includes(q) ||
      item.email.toLowerCase().includes(q) ||
      item.category.toLowerCase().includes(q) ||
      item.message.toLowerCase().includes(q) ||
      (item.reference_id || "").toLowerCase().includes(q);
    return matchesStatus && matchesQuery;
  });

  const capabilityRows = caps
    ? [
        { label: "Mail Delivery (Resend / SMTP)", ok: caps.mailConfigured },
        { label: "Supabase Lead & Settings DB", ok: caps.supabaseConfigured },
        { label: "Cloudflare Turnstile", ok: caps.turnstileConfigured },
        { label: "Gemini AI Assistant", ok: caps.geminiConfigured },
        { label: "IndexNow Endpoint", ok: caps.indexNowConfigured },
      ]
    : [];

  const navTabs: Array<{
    id: AdminSection;
    label: string;
    icon: typeof LayoutDashboard;
  }> = [
    { id: "overview", label: "Overview", icon: LayoutDashboard },
    { id: "crm", label: "Enquiries CRM", icon: Inbox },
    { id: "social", label: "Social Identity", icon: Share2 },
    { id: "google", label: "Google Ecosystem", icon: Globe },
    { id: "cms", label: "CMS Registry", icon: Layers },
    { id: "seo-media", label: "Media & Search", icon: Radar },
    { id: "security", label: "Security & Flags", icon: Shield },
  ];

  return (
    <div className="min-h-screen bg-[#050507] py-12 sm:py-16">
      <div className="mx-auto max-w-6xl space-y-6 px-4 sm:px-6">
        {/* Top Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/[0.06] pb-6">
          <div>
            <div className="flex items-center gap-2 text-[#14B8A6]">
              <ShieldCheck className="h-4 w-4" />
              <span className="font-mono text-xs uppercase tracking-[0.2em]">
                THOMU Admin OS · 8h HMAC Session
              </span>
            </div>
            <h1 className="mt-2 text-3xl font-semibold tracking-[-0.03em] text-[#F5F5F7]">
              Control Center
            </h1>
            <p className="mt-1 font-mono text-xs text-[#8E8E93]">
              Active origin: {activeOrigin}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <a
              href="https://vercel.com/georgesthomashobbies/personal-webby"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-10 items-center gap-1.5 rounded-xl border border-white/10 bg-white/[0.04] px-3 py-2 text-xs font-medium text-[#F5F5F7] transition hover:border-[#38BDF8]/40"
            >
              Vercel
              <ExternalLink className="h-3 w-3 text-[#38BDF8]" />
            </a>
            <a
              href="https://supabase.com/dashboard/project/hyvvalfwyicckoyraqrc"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-10 items-center gap-1.5 rounded-xl border border-white/10 bg-white/[0.04] px-3 py-2 text-xs font-medium text-[#F5F5F7] transition hover:border-[#14B8A6]/40"
            >
              Supabase
              <ExternalLink className="h-3 w-3 text-[#14B8A6]" />
            </a>
            <a
              href="https://search.google.com/search-console"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-10 items-center gap-1.5 rounded-xl border border-white/10 bg-white/[0.04] px-3 py-2 text-xs font-medium text-[#F5F5F7] transition hover:border-[#38BDF8]/40"
            >
              Search Console
              <ExternalLink className="h-3 w-3 text-[#38BDF8]" />
            </a>
            <button
              type="button"
              onClick={loadOverview}
              disabled={overviewLoading}
              className="inline-flex min-h-10 items-center gap-1.5 rounded-xl border border-white/10 bg-white/[0.04] px-3 py-2 text-xs font-medium text-[#F5F5F7] transition hover:border-white/25 disabled:opacity-50"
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
              className="inline-flex min-h-10 items-center gap-1.5 rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-2 text-xs font-medium text-[#8E8E93] transition hover:border-red-400/40 hover:text-[#F5F5F7]"
            >
              <LogOut className="h-3.5 w-3.5" />
              Lock
            </button>
          </div>
        </div>

        {/* Module Navigation */}
        <nav
          aria-label="Admin Modules"
          className="flex flex-wrap gap-2 border-b border-white/[0.06] pb-4"
        >
          {navTabs.map((tab) => {
            const Icon = tab.icon;
            const active = section === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setSection(tab.id)}
                className={`inline-flex min-h-10 items-center gap-2 rounded-xl px-4 py-2 text-xs font-medium transition ${
                  active
                    ? "border border-[#38BDF8]/45 bg-[#38BDF8]/15 text-[#F5F5F7]"
                    : "border border-white/[0.08] bg-white/[0.02] text-[#8E8E93] hover:text-[#F5F5F7]"
                }`}
              >
                <Icon
                  className={`h-3.5 w-3.5 ${
                    active ? "text-[#38BDF8]" : "text-[#8E8E93]"
                  }`}
                />
                {tab.label}
              </button>
            );
          })}
        </nav>

        {/* OVERVIEW SECTION */}
        {section === "overview" && (
          <div className="space-y-6">
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {[
                { icon: Layers, color: "text-[#38BDF8]", count: PROJECTS.length, label: "Projects" },
                { icon: Compass, color: "text-[#D6B36A]", count: VENTURES.length, label: "Ventures" },
                { icon: FileText, color: "text-[#14B8A6]", count: ARTICLES.length, label: "Insights" },
                { icon: Cpu, color: "text-[#38BDF8]", count: IDEAS.length, label: "Lab Ideas" },
              ].map((card) => {
                const Icon = card.icon;
                return (
                  <div key={card.label} className="liquid-glass rounded-2xl p-5">
                    <Icon className={`h-5 w-5 ${card.color}`} />
                    <p className="mt-3 text-2xl font-semibold text-[#F5F5F7]">
                      {card.count}
                    </p>
                    <p className="text-xs text-[#8E8E93]">{card.label}</p>
                  </div>
                );
              })}
            </div>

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
                    Enquiry target:{" "}
                    <span className="text-[#F5F5F7]">{overview.contactToEmail}</span>
                  </p>
                )}
              </div>
            </div>

            {/* Live Route & Feed Probe + AI Tester */}
            <div className="grid gap-6 lg:grid-cols-2">
              <div className="liquid-glass rounded-2xl p-6">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-2 text-[#38BDF8]">
                    <Radar className="h-4 w-4" />
                    <h2 className="text-base font-semibold text-[#F5F5F7]">
                      Live Route &amp; Feed Probe
                    </h2>
                  </div>
                  <button
                    type="button"
                    onClick={handleRunProbe}
                    disabled={probeBusy}
                    className="inline-flex min-h-9 items-center gap-2 rounded-xl border border-[#38BDF8]/45 bg-[#38BDF8]/15 px-3.5 py-1.5 text-xs font-medium text-[#F5F5F7] transition hover:border-[#38BDF8] disabled:opacity-50"
                  >
                    {probeBusy ? (
                      <Loader2 className="h-3.5 w-3.5 animate-spin text-[#38BDF8]" />
                    ) : (
                      <Radar className="h-3.5 w-3.5 text-[#38BDF8]" />
                    )}
                    {probeBusy ? "Probing..." : "Run Probe"}
                  </button>
                </div>

                {probeResults.length > 0 && (
                  <div className="mt-4 space-y-2">
                    <div className="grid gap-2 sm:grid-cols-2">
                      {probeResults.map((item) => (
                        <div
                          key={item.path}
                          className="flex items-center justify-between rounded-xl border border-white/[0.06] bg-[#050507]/70 px-3 py-2"
                        >
                          <span className="truncate font-mono text-[11px] text-[#F5F5F7]">
                            {item.path}
                          </span>
                          <span
                            className={`rounded-full px-2 py-0.5 font-mono text-[10px] ${
                              item.ok
                                ? "text-[#14B8A6]"
                                : "text-red-400"
                            }`}
                          >
                            {item.status || "ERR"} · {item.ms}ms
                          </span>
                        </div>
                      ))}
                    </div>
                    {probeTimestamp && (
                      <p className="font-mono text-[10px] text-[#8E8E93]">
                        Last probed: {new Date(probeTimestamp).toLocaleString()}
                      </p>
                    )}
                  </div>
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
          </div>
        )}

        {/* CRM ENQUIRIES SECTION */}
        {section === "crm" && (
          <div className="liquid-glass rounded-2xl p-6">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/[0.06] pb-4">
              <div className="flex items-center gap-2 text-[#14B8A6]">
                <Inbox className="h-4 w-4" />
                <h2 className="text-base font-semibold text-[#F5F5F7]">
                  Contact Enquiries CRM
                </h2>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {caps?.supabaseConfigured && (
                  <>
                    <select
                      value={statusFilter}
                      onChange={(e) => setStatusFilter(e.target.value)}
                      className="rounded-xl border border-white/10 bg-[#050507] px-3 py-1.5 text-xs text-[#F5F5F7] outline-none focus:border-[#38BDF8]/60"
                    >
                      <option value="ALL">All Statuses</option>
                      {ENQUIRY_STATUSES.map((st) => (
                        <option key={st} value={st}>
                          {st}
                        </option>
                      ))}
                    </select>
                    <input
                      type="search"
                      value={enquiryFilter}
                      onChange={(e) => setEnquiryFilter(e.target.value)}
                      placeholder="Search name, email, ref..."
                      className="w-full rounded-xl border border-white/10 bg-[#050507] px-3.5 py-1.5 text-xs text-[#F5F5F7] placeholder-[#8E8E93]/60 outline-none focus:border-[#38BDF8]/60 sm:w-56"
                    />
                  </>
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
              <div className="mt-4 space-y-2 text-sm text-[#8E8E93]">
                <p>
                  Supabase schema (<code className="font-mono text-[#38BDF8]">contact_enquiries</code>,{" "}
                  <code className="font-mono text-[#38BDF8]">website_settings</code>,{" "}
                  <code className="font-mono text-[#38BDF8]">website_audit_logs</code>) is migrated on project{" "}
                  <code className="font-mono text-[#F5F5F7]">hyvvalfwyicckoyraqrc</code>.
                </p>
                <p>
                  Add <code className="font-mono text-[#38BDF8]">SUPABASE_SERVICE_ROLE_KEY</code> in Vercel (or link the Supabase integration to <code className="font-mono text-[#F5F5F7]">personal-webby</code>) to view and manage live enquiries here.
                </p>
              </div>
            ) : overview?.enquiriesError ? (
              <p className="mt-4 text-xs text-red-400">{overview.enquiriesError}</p>
            ) : filteredEnquiries.length === 0 ? (
              <p className="mt-4 text-sm text-[#8E8E93]">No enquiries match your filter.</p>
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
                        {item.reference_id && (
                          <span className="font-mono text-[10px] text-[#8E8E93]">
                            {item.reference_id}
                          </span>
                        )}
                        <span className="rounded-full border border-[#38BDF8]/30 bg-[#38BDF8]/10 px-2.5 py-0.5 font-mono text-[10px] text-[#38BDF8]">
                          {item.category}
                        </span>
                        {item.phone && (
                          <span className="font-mono text-xs text-[#8E8E93]">
                            {item.phone}
                          </span>
                        )}
                      </div>
                      <div className="flex flex-wrap items-center gap-2">
                        <select
                          value={item.status || "NEW"}
                          disabled={savingId === item.id}
                          onChange={(e) =>
                            handleUpdateEnquiry(item.id, { status: e.target.value })
                          }
                          className="rounded-lg border border-white/10 bg-[#050507] px-2 py-1 font-mono text-[10px] text-[#F5F5F7]"
                        >
                          {ENQUIRY_STATUSES.map((st) => (
                            <option key={st} value={st}>
                              {st}
                            </option>
                          ))}
                        </select>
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
                    <div className="mt-3 flex flex-col gap-2 sm:flex-row">
                      <input
                        type="text"
                        value={
                          notesDraft[item.id] ?? item.internal_notes ?? ""
                        }
                        onChange={(e) =>
                          setNotesDraft((prev) => ({
                            ...prev,
                            [item.id]: e.target.value,
                          }))
                        }
                        placeholder="Add internal CRM note..."
                        className="flex-1 rounded-lg border border-white/10 bg-[#050507] px-3 py-1.5 text-xs text-[#F5F5F7] placeholder-[#8E8E93]/50 outline-none focus:border-[#38BDF8]/50"
                      />
                      <button
                        type="button"
                        disabled={savingId === item.id}
                        onClick={() =>
                          handleUpdateEnquiry(item.id, {
                            internal_notes:
                              notesDraft[item.id] ?? item.internal_notes ?? "",
                          })
                        }
                        className="rounded-lg border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs text-[#F5F5F7] hover:border-[#38BDF8]/40 disabled:opacity-50"
                      >
                        Save Note
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* SOCIAL IDENTITY MANAGER */}
        {section === "social" && (
          <div className="space-y-6">
            <div className="liquid-glass rounded-2xl p-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="text-base font-semibold text-[#F5F5F7]">
                    Social Identity URL Importer
                  </h2>
                  <p className="mt-1 text-xs text-[#8E8E93]">
                    Paste any public profile URL (GitHub, Instagram, LinkedIn, YouTube, X, Threads, TikTok, Facebook). Imported entries remain DRAFT until approved.
                  </p>
                </div>
                <Link
                  href="/links"
                  target="_blank"
                  className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs text-[#F5F5F7] hover:border-[#38BDF8]/40"
                >
                  Open /links Hub
                  <ExternalLink className="h-3 w-3 text-[#38BDF8]" />
                </Link>
              </div>

              <form onSubmit={handleImportSocial} className="mt-4 flex flex-col gap-2 sm:flex-row">
                <input
                  type="url"
                  required
                  value={socialUrl}
                  onChange={(e) => setSocialUrl(e.target.value)}
                  placeholder="https://github.com/gptthomu-cmd or https://instagram.com/..."
                  className="flex-1 rounded-xl border border-white/10 bg-[#050507] px-3.5 py-2 text-xs text-[#F5F5F7] placeholder-[#8E8E93]/60 outline-none focus:border-[#38BDF8]/60"
                />
                <button
                  type="submit"
                  disabled={socialBusy}
                  className="inline-flex min-h-10 items-center justify-center gap-2 rounded-xl border border-[#38BDF8]/45 bg-[#38BDF8]/15 px-4 py-2 text-xs font-medium text-[#F5F5F7] transition hover:border-[#38BDF8] disabled:opacity-50"
                >
                  {socialBusy ? (
                    <Loader2 className="h-3.5 w-3.5 animate-spin text-[#38BDF8]" />
                  ) : (
                    <Send className="h-3.5 w-3.5 text-[#38BDF8]" />
                  )}
                  Detect &amp; Import
                </button>
              </form>
              {socialMsg && (
                <p className="mt-3 text-xs text-[#14B8A6]">{socialMsg}</p>
              )}
            </div>

            <div className="liquid-glass rounded-2xl p-6">
              <h3 className="text-sm font-semibold text-[#F5F5F7]">
                Imported &amp; Managed Profiles ({socialProfiles.length})
              </h3>
              {socialProfiles.length === 0 ? (
                <p className="mt-3 text-xs text-[#8E8E93]">
                  No imported profiles yet. Paste a URL above to detect platform, extract handle, and preview metadata.
                </p>
              ) : (
                <div className="mt-4 space-y-3">
                  {socialProfiles.map((profile, idx) => (
                    <div
                      key={profile.id || profile.profile_url + idx}
                      className="rounded-xl border border-white/[0.06] bg-[#050507]/70 p-4"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="rounded-full border border-[#38BDF8]/30 bg-[#38BDF8]/10 px-2.5 py-0.5 font-mono text-[10px] text-[#38BDF8]">
                            {profile.platform}
                          </span>
                          <span className="text-sm font-medium text-[#F5F5F7]">
                            {profile.display_name || profile.username}
                          </span>
                          <span className="font-mono text-xs text-[#8E8E93]">
                            @{profile.username}
                          </span>
                        </div>
                        {profile.id && (
                          <div className="flex flex-wrap items-center gap-2">
                            <button
                              type="button"
                              onClick={() =>
                                handleApproveSocial(profile.id!, {
                                  status:
                                    profile.status === "APPROVED"
                                      ? "DRAFT"
                                      : "APPROVED",
                                  is_public: profile.status !== "APPROVED",
                                })
                              }
                              className={`rounded-lg border px-2.5 py-1 font-mono text-[10px] ${
                                profile.status === "APPROVED" && profile.is_public
                                  ? "border-[#14B8A6]/40 bg-[#14B8A6]/15 text-[#14B8A6]"
                                  : "border-white/10 bg-white/[0.04] text-[#F5F5F7]"
                              }`}
                            >
                              {profile.status === "APPROVED" && profile.is_public
                                ? "PUBLIC · APPROVED"
                                : "APPROVE & PUBLISH"}
                            </button>
                            <button
                              type="button"
                              onClick={() => handleDeleteSocial(profile.id!)}
                              className="rounded-lg border border-white/10 bg-white/[0.04] p-1.5 text-[#8E8E93] hover:text-red-400"
                              aria-label="Delete social profile"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        )}
                      </div>
                      {profile.bio && (
                        <p className="mt-2 text-xs text-[#8E8E93]">{profile.bio}</p>
                      )}
                      {profile.sync_error && (
                        <p className="mt-2 font-mono text-[11px] text-[#D6B36A]">
                          {profile.sync_error}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* GOOGLE CONNECT ECOSYSTEM */}
        {section === "google" && (
          <div className="liquid-glass rounded-2xl p-6">
            <div className="flex items-center gap-2 text-[#38BDF8]">
              <Globe className="h-4 w-4" />
              <h2 className="text-base font-semibold text-[#F5F5F7]">
                Google Connect Ecosystem
              </h2>
            </div>
            <p className="mt-1 text-xs text-[#8E8E93]">
              Live configuration status for Google services. Unconfigured services are explicitly marked until OAuth or API credentials are added in Vercel.
            </p>

            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              {googleServices.map((svc) => (
                <div
                  key={svc.id}
                  className="rounded-xl border border-white/[0.06] bg-[#050507]/70 p-4"
                >
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-sm font-medium text-[#F5F5F7]">
                      {svc.name}
                    </p>
                    <span
                      className={`rounded-full px-2.5 py-0.5 font-mono text-[10px] uppercase ${
                        svc.status === "connected" || svc.status === "verified"
                          ? "border border-[#14B8A6]/35 bg-[#14B8A6]/12 text-[#14B8A6]"
                          : "border border-white/10 bg-white/[0.04] text-[#8E8E93]"
                      }`}
                    >
                      {svc.status.replace("_", " ")}
                    </span>
                  </div>
                  <p className="mt-1.5 text-xs text-[#8E8E93]">{svc.purpose}</p>
                  <p className="mt-2 font-mono text-[10px] text-[#8E8E93]">
                    Env: {svc.requiredEnv.join(", ")}
                  </p>
                  <p className="mt-1 text-[11px] text-[#8E8E93]/80">{svc.notes}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* CMS REGISTRY SECTION */}
        {section === "cms" && (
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
        )}

        {/* SEO, MEDIA LINKS & SEARCH CONSOLE SECTION */}
        {section === "seo-media" && (
          <div className="space-y-6">
            <div className="liquid-glass rounded-2xl p-6">
              <div className="flex items-center gap-2 text-[#38BDF8]">
                <Globe className="h-4 w-4" />
                <h2 className="text-base font-semibold text-[#F5F5F7]">
                  Search Console &amp; IndexNow Control
                </h2>
              </div>
              <p className="mt-2 text-xs text-[#8E8E93]">
                Verified SEO feeds, Google Search Console links, and instant IndexNow submission.
              </p>

              <div className="mt-4 flex flex-wrap gap-2">
                {[
                  { label: "GSC Overview", href: "https://search.google.com/search-console" },
                  { label: "GSC Sitemaps", href: "https://search.google.com/search-console/sitemaps" },
                  { label: "sitemap.xml", href: "/sitemap.xml" },
                  { label: "rss.xml", href: "/rss.xml" },
                  { label: "robots.txt", href: "/robots.txt" },
                  { label: "llms.txt", href: "/llms.txt" },
                  { label: "Media Hub", href: "/media" },
                  { label: "Creator Studio", href: "/creator" },
                ].map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 rounded-lg border border-white/10 bg-white/[0.03] px-3 py-1.5 font-mono text-[11px] text-[#8E8E93] transition hover:border-[#38BDF8]/40 hover:text-[#F5F5F7]"
                  >
                    {link.label}
                    <ExternalLink className="h-3 w-3" />
                  </a>
                ))}
              </div>

              <div className="mt-5 flex flex-col gap-2 sm:flex-row">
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
                <div className="mt-3 flex items-center gap-2 rounded-xl border border-[#14B8A6]/35 bg-[#14B8A6]/10 px-3.5 py-2 text-xs text-[#14B8A6]">
                  <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />
                  <span>{indexNowStatus}</span>
                </div>
              )}
            </div>

            <div className="liquid-glass rounded-2xl p-6">
              <h2 className="text-base font-semibold text-[#F5F5F7]">
                Verified Media &amp; Social Profiles (Indexed in JSON-LD `sameAs`)
              </h2>
              <div className="mt-4 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
                {[
                  { key: "email", label: "Official Email", value: SITE_LINKS.email },
                  { key: "vcard", label: "vCard URL", value: `${activeOrigin}/api/vcard` },
                  { key: "linkedin", label: "LinkedIn", value: SITE_LINKS.socials.linkedin },
                  { key: "instagram", label: "Instagram", value: SITE_LINKS.socials.instagram },
                  { key: "youtube", label: "YouTube (@thomudidnot)", value: SITE_LINKS.socials.youtube },
                  { key: "github", label: "GitHub", value: "https://github.com/gptthomu-cmd" },
                  { key: "x", label: "X (@thomudidnot)", value: "https://x.com/thomudidnot" },
                  { key: "facebook", label: "Facebook", value: SITE_LINKS.socials.facebook },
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
          </div>
        )}

        {/* SECURITY, FEATURE FLAGS & AUDIT LOGS SECTION */}
        {section === "security" && (
          <div className="grid gap-6 lg:grid-cols-2">
            <div className="liquid-glass rounded-2xl p-6">
              <div className="flex items-center gap-2 text-[#38BDF8]">
                <Sliders className="h-4 w-4" />
                <h2 className="text-base font-semibold text-[#F5F5F7]">
                  Feature Flags (Supabase `website_settings`)
                </h2>
              </div>
              <div className="mt-4 space-y-3">
                {[
                  { key: "enableAssistant", label: "Public AI Assistant (/api/assistant)" },
                  { key: "enableLabPreviews", label: "THOMU Lab Experimental Previews" },
                  { key: "enableBilingualToggle", label: "EN / മലയാളം Language Toggle" },
                ].map((flag) => (
                  <label
                    key={flag.key}
                    className="flex cursor-pointer items-center justify-between rounded-xl border border-white/[0.06] bg-[#050507]/70 px-4 py-3 text-xs text-[#F5F5F7]"
                  >
                    <span>{flag.label}</span>
                    <input
                      type="checkbox"
                      checked={Boolean(featureFlags[flag.key])}
                      onChange={(e) =>
                        setFeatureFlags((prev) => ({
                          ...prev,
                          [flag.key]: e.target.checked,
                        }))
                      }
                      className="h-4 w-4 accent-[#38BDF8]"
                    />
                  </label>
                ))}
              </div>
              <div className="mt-4 flex items-center gap-3">
                <button
                  type="button"
                  onClick={handleSaveFlags}
                  className="rounded-xl border border-[#38BDF8]/45 bg-[#38BDF8]/15 px-4 py-2 text-xs font-medium text-[#F5F5F7] transition hover:border-[#38BDF8]"
                >
                  Save Flags
                </button>
                {settingsSaved && (
                  <span className="text-xs text-[#8E8E93]">{settingsSaved}</span>
                )}
              </div>
            </div>

            <div className="liquid-glass rounded-2xl p-6">
              <div className="flex items-center gap-2 text-[#14B8A6]">
                <Shield className="h-4 w-4" />
                <h2 className="text-base font-semibold text-[#F5F5F7]">
                  Append-Only Audit Log (`website_audit_logs`)
                </h2>
              </div>
              {!caps?.supabaseConfigured ? (
                <p className="mt-4 text-xs text-[#8E8E93]">
                  Connect <code className="font-mono text-[#38BDF8]">SUPABASE_SERVICE_ROLE_KEY</code> in Vercel to view persistent admin audit records.
                </p>
              ) : !overview?.auditLogs?.length ? (
                <p className="mt-4 text-xs text-[#8E8E93]">
                  No audit events recorded yet.
                </p>
              ) : (
                <div className="mt-4 space-y-2">
                  {overview.auditLogs.map((log) => (
                    <div
                      key={log.id}
                      className="flex items-center justify-between rounded-xl border border-white/[0.06] bg-[#050507]/70 px-3.5 py-2 text-xs"
                    >
                      <div className="min-w-0 pr-2">
                        <span className="font-mono text-[#38BDF8]">{log.action}</span>{" "}
                        <span className="text-[#8E8E93]">→ {log.target}</span>
                      </div>
                      <span className="shrink-0 font-mono text-[10px] text-[#8E8E93]">
                        {new Date(log.created_at).toLocaleTimeString()}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
