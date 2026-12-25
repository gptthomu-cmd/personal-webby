"use client";

import { useState } from "react";
import { Loader2, Send, Sparkles, X } from "lucide-react";

export function AskThomuWidget() {
  const [open, setOpen] = useState(false);
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [loading, setLoading] = useState(false);

  const handleAsk = async (e: React.FormEvent) => {
    e.preventDefault();
    const q = question.trim();
    if (!q || loading) return;

    setLoading(true);
    setAnswer("");
    try {
      const res = await fetch("/api/assistant", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question: q }),
      });
      const data = await res.json();
      setAnswer(data.answer || data.error || "Unable to respond right now.");
    } catch {
      setAnswer("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed bottom-6 left-6 z-30">
      {open ? (
        <div className="glass-panel w-80 overflow-hidden rounded-2xl border border-white/15 bg-[#11161D]/95 shadow-2xl sm:w-96">
          <div className="flex items-center justify-between border-b border-white/[0.08] px-4 py-3">
            <div className="flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-[#00D9FF]" />
              <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#F5F7FA]">
                Ask THOMU AI
              </span>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close assistant"
              className="rounded-lg p-1 text-[#929DAA] hover:bg-white/[0.06] hover:text-[#F5F7FA]"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="space-y-3 p-4">
            <p className="text-xs leading-relaxed text-[#929DAA]">
              Ask anything about THOMU, George S. Thomas, projects, NKT Groups, or public profiles.
            </p>

            {answer && (
              <div className="max-h-48 overflow-y-auto rounded-xl border border-white/[0.06] bg-[#0D0F12]/80 p-3 text-xs leading-relaxed text-[#F5F7FA]">
                {answer}
              </div>
            )}

            <form onSubmit={handleAsk} className="flex gap-2">
              <input
                type="text"
                value={question}
                onChange={(e) => setQuestion(e.target.value)}
                placeholder="Ask about projects, NKT Groups..."
                maxLength={500}
                className="flex-1 rounded-xl border border-white/10 bg-[#0D0F12] px-3 py-2 text-xs text-[#F5F7FA] placeholder-[#929DAA] outline-none focus:border-[#00D9FF]/50"
              />
              <button
                type="submit"
                disabled={loading || !question.trim()}
                aria-label="Send question"
                className="flex items-center justify-center rounded-xl border border-[#00D9FF]/40 bg-[#00D9FF]/15 px-3 text-[#00D9FF] transition hover:border-[#00D9FF] disabled:opacity-50"
              >
                {loading ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <Send className="h-4 w-4" />
                )}
              </button>
            </form>
          </div>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="inline-flex items-center gap-2 rounded-full border border-[#00D9FF]/35 bg-[#11161D]/90 px-4 py-2.5 text-xs font-medium text-[#F5F7FA] shadow-lg backdrop-blur-md transition hover:border-[#00D9FF] hover:bg-[#151C24]"
        >
          <Sparkles className="h-3.5 w-3.5 text-[#00D9FF]" />
          <span>Ask THOMU</span>
        </button>
      )}
    </div>
  );
}
