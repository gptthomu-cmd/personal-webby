export const INDEXNOW_KEY = "7f9c4e2a8b1d6f03a5c7e9b2d4f6a801";

export async function pingIndexNow(urls: string[], baseUrl: string) {
  const cleanBase = baseUrl.replace(/\/$/, "");
  const host = new URL(cleanBase).host;

  const response = await fetch("https://api.indexnow.org/indexnow", {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify({
      host,
      key: INDEXNOW_KEY,
      keyLocation: `${cleanBase}/${INDEXNOW_KEY}.txt`,
      urlList: urls,
    }),
  });

  return {
    ok: response.ok,
    status: response.status,
  };
}
