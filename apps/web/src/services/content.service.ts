import { ApiRequestError } from "./http";

export async function getData<T>(path: string): Promise<T> {
  const res = await fetch(`/data/${path}`);
  if (!res.ok || !res.headers.get("content-type")?.includes("json")) throw new ApiRequestError(res.status === 200 ? 404 : res.status, "not_found", "Not found");
  return res.json();
}
