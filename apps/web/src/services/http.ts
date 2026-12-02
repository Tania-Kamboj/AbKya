export class ApiRequestError extends Error {
  constructor(public status: number, public code: string, message: string, public fields: Record<string, string> = {}) {
    super(message);
  }
}

export async function api<T = { ok: true }>(path: string, method = "GET", body?: unknown): Promise<T> {
  let res: Response;
  try {
    res = await fetch(`/api/v1${path}`, {
      method,
      credentials: "same-origin",
      headers: { "X-Requested-With": "abkyakarun", ...(body ? { "Content-Type": "application/json" } : {}) },
      body: body ? JSON.stringify(body) : undefined,
    });
  } catch {
    throw new ApiRequestError(0, "offline", "Could not reach the server. Check your internet and try again.");
  }
  const data = await res.json().catch(() => null);
  if (!res.ok || !data) {
    throw new ApiRequestError(res.status, data?.error?.code ?? "error", data?.error?.message ?? "Something went wrong. Please try again.", data?.error?.fields);
  }
  return data as T;
}
