/** A non-2xx HTTP response. `status` lets callers decide whether a retry makes sense. */
export class HttpError extends Error {
  status: number;

  constructor(status: number, statusText: string) {
    super(`HTTP ${status} ${statusText}`.trim());
    this.name = "HttpError";
    this.status = status;
  }
}

/**
 * GET a URL and parse JSON.
 * Aborts when `signal` aborts (TanStack Query passes one, so a superseded request is cancelled)
 * or after `timeoutMs`, whichever comes first.
 */
export async function fetchJson<T>(
  url: string,
  { signal, timeoutMs }: { signal?: AbortSignal; timeoutMs: number }
): Promise<T> {
  // Manual wiring instead of AbortSignal.any(), which Safari only has from 17.4.
  const controller = new AbortController();
  const abort = () => controller.abort(signal?.reason);
  if (signal?.aborted) abort();
  signal?.addEventListener("abort", abort);
  const timer = setTimeout(
    () => controller.abort(new DOMException("Request timed out", "TimeoutError")),
    timeoutMs
  );

  try {
    const response = await fetch(url, { signal: controller.signal });
    if (!response.ok) throw new HttpError(response.status, response.statusText);
    return (await response.json()) as T;
  } finally {
    clearTimeout(timer);
    signal?.removeEventListener("abort", abort);
  }
}
