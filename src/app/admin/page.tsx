"use client";

import { useEffect, useState } from "react";
import { Lock, LogOut, ShieldCheck, Layers, Cpu, FileText, Compass } from "lucide-react";
import { PROJECTS } from "@/data/projects";
import { ARTICLES } from "@/data/insights";
import { IDEAS } from "@/data/ideas";
import { VENTURES } from "@/data/ventures";

export default function AdminPage() {
  const [loading, setLoading] = useState(true);
  const [configured, setConfigured] = useState(false);
  const [authenticated, setAuthenticated] = useState(false);
  const [passcode, setPasscode] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    fetch("/api/admin/session")
      .then((r) => r.json())
      .then((data) => {
        setConfigured(Boolean(data.configured));
        setAuthenticated(Boolean(data.authenticated));
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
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
  };

  const handleLogout = async () => {
    await fetch("/api/admin/session", { method: "DELETE" });
    setAuthenticated(false);
  };

  if (loading) {
    return (
      <div className="flex min-h-[70vh] items-center justify-center bg-[#0D0F12] text-sm text-[#929DAA]">
        Verifying admin session...
      </div>
    );
  }

  if (!authenticated) {
    return (
      <div className="flex min-h-[75vh] items-center justify-center bg-[#0D0F12] px-4 py-20">
        <div className="glass-panel w-full max-w-md rounded-2xl p-6 sm:p-8">
          <div className="flex items-center gap-2 text-[#00D9FF]">
            <Lock className="h-4 w-4" />
            <span className="font-mono text-xs uppercase tracking-[0.2em]">
              THOMU Private Console
            </span>
          </div>
          <h1 className="mt-3 text-2xl font-semibold text-[#F5F7FA]">
            Admin Authentication
          </h1>
          <p className="mt-2 text-sm text-[#929DAA]">
            {configured
              ? "Enter your server-configured admin passcode to access the content management foundation."
              : "Admin access is currently disabled. Set ADMIN_PASSCODE in your environment variables to enable."}
          </p>

          <form onSubmit={handleLogin} className="mt-6 space-y-4">
            <input
              type="password"
              value={passcode}
              onChange={(e) => setPasscode(e.target.value)}
              disabled={!configured}
              placeholder="Admin passcode"
              className="w-full rounded-xl border border-white/10 bg-[#0D0F12] px-4 py-2.5 text-sm text-[#F5F7FA] outline-none focus:border-[#00D9FF]/60 disabled:opacity-50"
            />
            {error && (
              <p className="text-xs text-red-400">{error}</p>
            )}
            <button
              type="submit"
              disabled={!configured || !passcode}
              className="w-full rounded-xl border border-[#00D9FF]/50 bg-[#00D9FF]/15 py-2.5 text-sm font-medium text-[#F5F7FA] transition hover:border-[#00D9FF] disabled:opacity-50"
            >
              Unlock Console
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#0D0F12] py-16 sm:py-20">
      <div className="mx-auto max-w-6xl space-y-8 px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/[0.06] pb-6">
          <div>
            <div className="flex items-center gap-2 text-[#00BFA6]">
              <ShieldCheck className="h-4 w-4" />
              <span className="font-mono text-xs uppercase tracking-[0.2em]">
                Authenticated Session
              </span>
            </div>
            <h1 className="mt-2 text-3xl font-semibold text-[#F5F7FA]">
              THOMU Control Foundation
            </h1>
          </div>

          <button
            type="button"
            onClick={handleLogout}
            className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-[#121820] px-4 py-2 text-xs font-medium text-[#929DAA] hover:text-[#F5F7FA]"
          >
            <LogOut className="h-3.5 w-3.5" />
            Lock Session
          </button>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          <div className="glass-panel rounded-2xl p-5">
            <Layers className="h-5 w-5 text-[#00D9FF]" />
            <p className="mt-3 text-2xl font-semibold text-[#F5F7FA]">{PROJECTS.length}</p>
            <p className="text-xs text-[#929DAA]">Projects in Schema</p>
          </div>
          <div className="glass-panel rounded-2xl p-5">
            <Compass className="h-5 w-5 text-[#D6B46A]" />
            <p className="mt-3 text-2xl font-semibold text-[#F5F7FA]">{VENTURES.length}</p>
            <p className="text-xs text-[#929DAA]">Ventures Configured</p>
          </div>
          <div className="glass-panel rounded-2xl p-5">
            <FileText className="h-5 w-5 text-[#00BFA6]" />
            <p className="mt-3 text-2xl font-semibold text-[#F5F7FA]">{ARTICLES.length}</p>
            <p className="text-xs text-[#929DAA]">Published Insights</p>
          </div>
          <div className="glass-panel rounded-2xl p-5">
            <Cpu className="h-5 w-5 text-[#00D9FF]" />
            <p className="mt-3 text-2xl font-semibold text-[#F5F7FA]">{IDEAS.length}</p>
            <p className="text-xs text-[#929DAA]">Ideas in Lab</p>
          </div>
        </div>

        <div className="glass-panel rounded-2xl p-6">
          <h2 className="text-lg font-semibold text-[#F5F7FA]">
            Modular CMS &amp; Private Layer Status
          </h2>
          <p className="mt-2 text-sm text-[#929DAA]">
            Content is currently served from typed schemas in <code className="text-[#00D9FF]">src/data/</code>. Connect PostgreSQL and your self-hosted Ubuntu API endpoints when ready to enable live CRUD editing and THOMU AI Core integrations.
          </p>
        </div>
      </div>
    </div>
  );
}
