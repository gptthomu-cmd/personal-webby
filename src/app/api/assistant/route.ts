import { NextRequest, NextResponse } from "next/server";
import { SITE_CONFIG, SOCIAL_LINKS } from "@/data/site";
import { PROJECTS } from "@/data/projects";
import { VENTURES } from "@/data/ventures";
import { NOW_DATA } from "@/data/now";

const WINDOW_MS = 5 * 60 * 1000;
const MAX_REQ = 10;
const ipHits = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const hits = (ipHits.get(ip) || []).filter((t) => now - t < WINDOW_MS);
  if (hits.length >= MAX_REQ) {
    ipHits.set(ip, hits);
    return true;
  }
  hits.push(now);
  ipHits.set(ip, hits);
  return false;
}

function buildPublicContext(): string {
  const projectList = PROJECTS.map(
    (p) => `- ${p.name} (${p.category}, Status: ${p.status}): ${p.tagline}`
  ).join("\n");

  const ventureList = VENTURES.map(
    (v) => `- ${v.name} (${v.sector}): ${v.summary}`
  ).join("\n");

  const socials = SOCIAL_LINKS.filter((s) => s.url)
    .map((s) => `- ${s.name}: ${s.url} (${s.handle})`)
    .join("\n");

  return `
Brand: ${SITE_CONFIG.brandName}
Full Name: ${SITE_CONFIG.fullName}
Handle: ${SITE_CONFIG.handle}
Location: ${SITE_CONFIG.location}
Philosophy: ${SITE_CONFIG.philosophy}
Positioning: ${SITE_CONFIG.heroSubheadline}
Summary: ${SITE_CONFIG.heroDescription}

Ventures (Public Overview):
${ventureList}

Projects:
${projectList}

Current Focus (${NOW_DATA.lastUpdated}):
${NOW_DATA.headline}

Public Profiles:
${socials}
`.trim();
}

function localFallbackAnswer(question: string): string {
  const q = question.toLowerCase();
  if (q.includes("nkt") || q.includes("venture") || q.includes("thodupuzha") || q.includes("business")) {
    return "Nedumpurath Group / NKT Groups is the business ecosystem based in Thodupuzha, Kerala, encompassing NKT Vessels House (retail), Nedumpurath Towers (commercial property), and the NKT Charge Hub EV infrastructure initiative. Visit /ventures for the public overview.";
  }
  if (q.includes("project") || q.includes("life os") || q.includes("ai") || q.includes("cfo")) {
    return "THOMU builds interconnected systems including THOMU Life OS, THOMU AI CFO, Apex Creator OS, My_AI_OS, THOMU Second Brain, THOMU LAB, NKT Group OS, and the THOMU Digital Ecosystem. Explore all of them at /projects.";
  }
  if (q.includes("contact") || q.includes("social") || q.includes("github") || q.includes("instagram") || q.includes("linkedin")) {
    return "You can reach George S. Thomas (THOMU) via the /contact page or connect on Instagram (@george.s.thomas), LinkedIn, GitHub (@gptthomu-cmd), and X (@thomudidnot).";
  }
  return `THOMU is the personal digital headquarters of ${SITE_CONFIG.fullName} (${SITE_CONFIG.location}) — Entrepreneur, Technology Builder, AI Orchestrator, and Creator. Guided by: "${SITE_CONFIG.philosophy}"`;
}

export async function POST(request: NextRequest) {
  try {
    const ip =
      request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
    if (isRateLimited(ip)) {
      return NextResponse.json(
        { error: "Rate limit reached. Please wait a few minutes." },
        { status: 429 }
      );
    }

    const body = await request.json();
    const rawQuestion = typeof body?.question === "string" ? body.question : "";
    const question = rawQuestion.replace(/[\u0000-\u001F\u007F]/g, " ").trim().slice(0, 500);

    if (question.length < 2) {
      return NextResponse.json(
        { error: "Please enter a question." },
        { status: 400 }
      );
    }

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return NextResponse.json({
        answer: localFallbackAnswer(question),
        mode: "public-index",
      });
    }

    const systemInstruction = `You are the public AI assistant for THOMU (George S. Thomas). Answer concisely and professionally using ONLY the verified public context below. Never invent achievements, revenue, qualifications, or private family/financial details.\n\n${buildPublicContext()}`;

    const res = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(
        apiKey
      )}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          systemInstruction: { parts: [{ text: systemInstruction }] },
          contents: [{ role: "user", parts: [{ text: question }] }],
          generationConfig: {
            temperature: 0.3,
            maxOutputTokens: 320,
          },
        }),
      }
    );

    if (!res.ok) {
      return NextResponse.json({
        answer: localFallbackAnswer(question),
        mode: "public-index",
      });
    }

    const data = await res.json();
    const answer =
      data?.candidates?.[0]?.content?.parts?.[0]?.text?.trim() ||
      localFallbackAnswer(question);

    return NextResponse.json({ answer, mode: "gemini" });
  } catch {
    return NextResponse.json(
      { error: "Unable to answer right now." },
      { status: 500 }
    );
  }
}
