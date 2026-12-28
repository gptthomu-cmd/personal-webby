export type SocialPlatform =
  | "GitHub"
  | "Instagram"
  | "LinkedIn"
  | "YouTube"
  | "X"
  | "Facebook"
  | "Threads"
  | "TikTok"
  | "Medium"
  | "Substack"
  | "Website";

export interface ImportedSocialProfile {
  platform: SocialPlatform;
  username: string;
  profileUrl: string;
  displayName: string;
  bio: string;
  avatarUrl: string;
  syncError: string | null;
}

function isPrivateHost(hostname: string): boolean {
  const host = hostname.toLowerCase();
  if (
    host === "localhost" ||
    host === "127.0.0.1" ||
    host === "::1" ||
    host.endsWith(".local") ||
    host.startsWith("10.") ||
    host.startsWith("192.168.") ||
    host.startsWith("169.254.") ||
    /^172\.(1[6-9]|2\d|3[01])\./.test(host)
  ) {
    return true;
  }
  return false;
}

export function detectSocialPlatform(rawUrl: string): {
  platform: SocialPlatform;
  username: string;
  profileUrl: string;
} {
  const parsed = new URL(rawUrl.trim());
  if (parsed.protocol !== "https:" && parsed.protocol !== "http:") {
    throw new Error("Only http/https URLs are supported.");
  }
  if (isPrivateHost(parsed.hostname)) {
    throw new Error("Private or local network URLs are not allowed.");
  }

  const host = parsed.hostname.replace(/^www\./, "").toLowerCase();
  const segments = parsed.pathname.split("/").filter(Boolean);
  const first = (segments[0] || "").replace(/^@/, "");

  if (host === "github.com") {
    return {
      platform: "GitHub",
      username: first || host,
      profileUrl: parsed.toString(),
    };
  }
  if (host === "instagram.com") {
    return {
      platform: "Instagram",
      username: first || host,
      profileUrl: parsed.toString(),
    };
  }
  if (host === "linkedin.com" || host.endsWith(".linkedin.com")) {
    const handle =
      segments[0] === "in" || segments[0] === "company"
        ? segments[1] || first
        : first;
    return {
      platform: "LinkedIn",
      username: handle || host,
      profileUrl: parsed.toString(),
    };
  }
  if (host === "youtube.com" || host === "youtu.be" || host === "m.youtube.com") {
    return {
      platform: "YouTube",
      username: first || host,
      profileUrl: parsed.toString(),
    };
  }
  if (host === "x.com" || host === "twitter.com") {
    return {
      platform: "X",
      username: first || host,
      profileUrl: parsed.toString(),
    };
  }
  if (host === "facebook.com" || host === "m.facebook.com" || host === "fb.com") {
    return {
      platform: "Facebook",
      username: parsed.searchParams.get("id") || first || host,
      profileUrl: parsed.toString(),
    };
  }
  if (host === "threads.net" || host === "threads.com") {
    return {
      platform: "Threads",
      username: first || host,
      profileUrl: parsed.toString(),
    };
  }
  if (host === "tiktok.com") {
    return {
      platform: "TikTok",
      username: first || host,
      profileUrl: parsed.toString(),
    };
  }
  if (host === "medium.com") {
    return {
      platform: "Medium",
      username: first || host,
      profileUrl: parsed.toString(),
    };
  }
  if (host.endsWith("substack.com")) {
    return {
      platform: "Substack",
      username: host.split(".")[0] || first || host,
      profileUrl: parsed.toString(),
    };
  }

  return {
    platform: "Website",
    username: host,
    profileUrl: parsed.toString(),
  };
}

function extractMeta(html: string, key: string): string {
  const escaped = key.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const patterns = [
    new RegExp(
      `<meta[^>]+(?:property|name)=["']${escaped}["'][^>]+content=["']([^"']+)["']`,
      "i"
    ),
    new RegExp(
      `<meta[^>]+content=["']([^"']+)["'][^>]+(?:property|name)=["']${escaped}["']`,
      "i"
    ),
  ];
  for (const re of patterns) {
    const match = html.match(re);
    if (match?.[1]) return match[1].trim();
  }
  return "";
}

export async function importSocialProfile(
  rawUrl: string
): Promise<ImportedSocialProfile> {
  const detected = detectSocialPlatform(rawUrl);

  if (detected.platform === "GitHub" && detected.username) {
    try {
      const res = await fetch(
        `https://api.github.com/users/${encodeURIComponent(detected.username)}`,
        {
          headers: {
            Accept: "application/vnd.github+json",
            "User-Agent": "THOMU-Digital-HQ",
          },
          signal: AbortSignal.timeout(4000),
        }
      );
      if (res.ok) {
        const data = await res.json();
        return {
          ...detected,
          displayName: data.name || data.login || detected.username,
          bio: data.bio || "",
          avatarUrl: data.avatar_url || "",
          syncError: null,
        };
      }
      return {
        ...detected,
        displayName: detected.username,
        bio: "",
        avatarUrl: "",
        syncError: `GitHub API returned HTTP ${res.status}.`,
      };
    } catch {
      return {
        ...detected,
        displayName: detected.username,
        bio: "",
        avatarUrl: "",
        syncError: "GitHub API request timed out.",
      };
    }
  }

  try {
    const res = await fetch(detected.profileUrl, {
      headers: {
        "User-Agent": "Mozilla/5.0 (compatible; THOMUBot/1.0)",
        Accept: "text/html,application/xhtml+xml",
      },
      redirect: "follow",
      signal: AbortSignal.timeout(4000),
    });

    if (!res.ok) {
      return {
        ...detected,
        displayName: detected.username,
        bio: "",
        avatarUrl: "",
        syncError: `HTTP ${res.status} — platform blocked automated metadata fetch; edit manually before approving.`,
      };
    }

    const html = (await res.text()).slice(0, 120_000);
    const ogTitle = extractMeta(html, "og:title");
    const ogDesc =
      extractMeta(html, "og:description") || extractMeta(html, "description");
    const ogImage = extractMeta(html, "og:image");
    const titleTag = html.match(/<title[^>]*>([^<]+)<\/title>/i)?.[1]?.trim() || "";

    return {
      ...detected,
      displayName: ogTitle || titleTag || detected.username,
      bio: ogDesc,
      avatarUrl: ogImage,
      syncError: null,
    };
  } catch {
    return {
      ...detected,
      displayName: detected.username,
      bio: "",
      avatarUrl: "",
      syncError:
        "Could not fetch public metadata automatically; edit details manually before approving.",
    };
  }
}
