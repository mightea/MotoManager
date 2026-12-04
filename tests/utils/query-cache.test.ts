import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { cachedGet, fetchFromBackend, prefetchGet } from "~/utils/backend";
import { DEFAULT_STALE_TIME_MS, clearApiCache } from "~/utils/query-client";

function stubFetch() {
  const fn = vi.fn().mockImplementation(async () => ({
    ok: true,
    status: 200,
    statusText: "OK",
    json: async () => ({ ok: true }),
  }));
  vi.stubGlobal("fetch", fn);
  return fn;
}

describe("cachedGet", () => {
  beforeEach(() => {
    vi.useFakeTimers();
    clearApiCache();
  });

  afterEach(() => {
    vi.useRealTimers();
    vi.unstubAllGlobals();
    clearApiCache();
  });

  it("reuses a response inside the stale time", async () => {
    const fetchMock = stubFetch();

    await cachedGet("/parts", "token");
    vi.advanceTimersByTime(DEFAULT_STALE_TIME_MS - 1);
    await cachedGet("/parts", "token");

    expect(fetchMock).toHaveBeenCalledTimes(1);
  });

  it("refetches once the response is stale", async () => {
    const fetchMock = stubFetch();

    await cachedGet("/parts", "token");
    vi.advanceTimersByTime(DEFAULT_STALE_TIME_MS + 1);
    await cachedGet("/parts", "token");

    expect(fetchMock).toHaveBeenCalledTimes(2);
  });

  it("honours a longer stale time", async () => {
    const fetchMock = stubFetch();

    await cachedGet("/currencies", null, { staleTime: 5 * DEFAULT_STALE_TIME_MS });
    vi.advanceTimersByTime(2 * DEFAULT_STALE_TIME_MS);
    await cachedGet("/currencies", null, { staleTime: 5 * DEFAULT_STALE_TIME_MS });

    expect(fetchMock).toHaveBeenCalledTimes(1);
  });

  it("shares one request between concurrent callers", async () => {
    const fetchMock = stubFetch();

    await Promise.all([cachedGet("/parts", "token"), cachedGet("/parts", "token")]);

    expect(fetchMock).toHaveBeenCalledTimes(1);
  });

  it("keeps paths and sessions apart", async () => {
    const fetchMock = stubFetch();

    await cachedGet("/parts", "token");
    await cachedGet("/part-stocks", "token");
    await cachedGet("/parts", "other-token");

    expect(fetchMock).toHaveBeenCalledTimes(3);
  });

  it("always refetches when asked for fresh data", async () => {
    const fetchMock = stubFetch();

    await cachedGet("/part-consumptions", "token");
    await cachedGet("/part-consumptions", "token", { fresh: true });

    expect(fetchMock).toHaveBeenCalledTimes(2);
  });

  it("does not cache failures", async () => {
    const fetchMock = stubFetch();
    fetchMock.mockRejectedValueOnce(new TypeError("offline"));

    await expect(cachedGet("/parts", "token")).rejects.toThrow("Netzwerkfehler");
    await expect(cachedGet("/parts", "token")).resolves.toEqual({ ok: true });

    expect(fetchMock).toHaveBeenCalledTimes(2);
  });

  it("refetches everything after a write", async () => {
    const fetchMock = stubFetch();

    await cachedGet("/parts", "token");
    await cachedGet("/motorcycles/6", "token");
    await fetchFromBackend("/motorcycles/6/issues", { method: "POST", body: "{}" }, "token");
    await cachedGet("/parts", "token");
    await cachedGet("/motorcycles/6", "token");

    expect(fetchMock).toHaveBeenCalledTimes(5);
  });

  it("refetches after a write that failed on the network", async () => {
    const fetchMock = stubFetch();

    await cachedGet("/parts", "token");
    fetchMock.mockRejectedValueOnce(new TypeError("offline"));
    await expect(
      fetchFromBackend("/parts", { method: "POST", body: "{}" }, "token"),
    ).rejects.toThrow("Netzwerkfehler");
    await cachedGet("/parts", "token");

    expect(fetchMock).toHaveBeenCalledTimes(3);
  });

  it("keeps the session lookup across writes", async () => {
    const fetchMock = stubFetch();

    await cachedGet("/auth/me", "token");
    await fetchFromBackend("/parts", { method: "POST", body: "{}" }, "token");
    await cachedGet("/auth/me", "token");

    expect(fetchMock).toHaveBeenCalledTimes(2);
  });

  it("keeps the cache across plain reads", async () => {
    const fetchMock = stubFetch();

    await cachedGet("/parts", "token");
    await fetchFromBackend("/model-series", {}, "token");
    await cachedGet("/parts", "token");

    expect(fetchMock).toHaveBeenCalledTimes(2);
  });
});

describe("prefetchGet", () => {
  beforeEach(() => {
    clearApiCache();
  });

  afterEach(() => {
    vi.unstubAllGlobals();
    clearApiCache();
  });

  it("warms the cache for the loader", async () => {
    const fetchMock = stubFetch();

    await prefetchGet("/parts", "token");
    await cachedGet("/parts", "token");

    expect(fetchMock).toHaveBeenCalledTimes(1);
  });

  it("swallows failures", async () => {
    const fetchMock = stubFetch();
    fetchMock.mockRejectedValueOnce(new TypeError("offline"));

    await expect(prefetchGet("/parts", "token")).resolves.toBeUndefined();
  });
});
