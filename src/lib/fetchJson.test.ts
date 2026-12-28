import { afterEach, expect, mock, test } from "bun:test";
import { fetchJson, HttpError } from "./fetchJson";

const realFetch = globalThis.fetch;
afterEach(() => {
  globalThis.fetch = realFetch;
});

// A fetch that never answers on its own, only rejects when its signal aborts.
const hangingFetch = mock(
  (_url: string, init?: RequestInit) =>
    new Promise<Response>((_, reject) =>
      init?.signal?.addEventListener("abort", () => reject(init.signal!.reason))
    )
);

test("parses JSON from a 2xx response", async () => {
  globalThis.fetch = mock(async () => Response.json({ ok: 1 })) as unknown as typeof fetch;
  expect(await fetchJson<{ ok: number }>("/x", { timeoutMs: 1000 })).toEqual({ ok: 1 });
});

test("throws HttpError carrying the status", async () => {
  globalThis.fetch = mock(
    async () => new Response("slow down", { status: 429, statusText: "Too Many Requests" })
  ) as unknown as typeof fetch;
  const error = await fetchJson("/x", { timeoutMs: 1000 }).catch((e) => e);
  expect(error).toBeInstanceOf(HttpError);
  expect(error.status).toBe(429);
});

test("aborts after timeoutMs with a TimeoutError", async () => {
  globalThis.fetch = hangingFetch as unknown as typeof fetch;
  const error = await fetchJson("/x", { timeoutMs: 10 }).catch((e) => e);
  expect(error.name).toBe("TimeoutError");
});

test("aborts when the caller's signal aborts", async () => {
  globalThis.fetch = hangingFetch as unknown as typeof fetch;
  const caller = new AbortController();
  const pending = fetchJson("/x", { signal: caller.signal, timeoutMs: 10_000 }).catch((e) => e);
  caller.abort(new DOMException("superseded", "AbortError"));
  expect((await pending).name).toBe("AbortError");
});
