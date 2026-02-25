const CONTEXT7_API_BASE_URL = "https://context7.com/api/v2";

type Context7Endpoint = "libs/search" | "context";

function getContext7Headers(): Record<string, string> {
  const token = process.env.CONTEXT7_API_KEY?.trim();
  const headers: Record<string, string> = {};

  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  return headers;
}

export async function callContext7Api(
  endpoint: Context7Endpoint,
  params: Record<string, string | number>,
): Promise<string> {
  const url = new URL(`${CONTEXT7_API_BASE_URL}/${endpoint}`);
  for (const [key, value] of Object.entries(params)) {
    url.searchParams.set(key, String(value));
  }

  const response = await fetch(url, {
    headers: getContext7Headers(),
  });

  const text = await response.text();
  if (!response.ok) {
    throw new Error(
      `Context7 API error (${response.status} ${response.statusText}): ${text}`,
    );
  }

  return text;
}

export function normaliseContext7LibraryId(libraryId: string): string {
  const normalised = libraryId.trim();
  if (normalised.startsWith("/")) {
    return normalised;
  }
  return `/${normalised}`;
}
