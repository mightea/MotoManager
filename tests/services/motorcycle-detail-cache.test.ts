import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { fetchFromBackend } from "~/utils/backend";
import { fetchMotorcycleDetailResponse } from "~/services/motorcycles";
import { clearRequestCache } from "~/utils/request-cache";

function stubFetch() {
  const fn = vi.fn().mockImplementation(async () => ({
    ok: true,
    status: 200,
    statusText: "OK",
    json: async () => ({ motorcycle: { id: 6 } }),
  }));
  vi.stubGlobal("fetch", fn);
  return fn;
}

describe("fetchMotorcycleDetailResponse", () => {
  beforeEach(() => {
    clearRequestCache();
  });

  afterEach(() => {
    vi.unstubAllGlobals();
    clearRequestCache();
  });

  it("shares one request across the bike's tabs", async () => {
    const fetchMock = stubFetch();

    await fetchMotorcycleDetailResponse("token", 6);
    await fetchMotorcycleDetailResponse("token", 6);

    expect(fetchMock).toHaveBeenCalledTimes(1);
  });

  it("keeps bikes and sessions apart", async () => {
    const fetchMock = stubFetch();

    await fetchMotorcycleDetailResponse("token", 6);
    await fetchMotorcycleDetailResponse("token", 7);
    await fetchMotorcycleDetailResponse("other-token", 6);

    expect(fetchMock).toHaveBeenCalledTimes(3);
  });

  it("refetches after any write to the backend", async () => {
    const fetchMock = stubFetch();

    await fetchMotorcycleDetailResponse("token", 6);
    await fetchFromBackend("/motorcycles/6/issues", { method: "POST", body: "{}" }, "token");
    await fetchMotorcycleDetailResponse("token", 6);

    expect(fetchMock).toHaveBeenCalledTimes(3);
  });

  it("refetches after a write that failed on the network", async () => {
    const fetchMock = stubFetch();

    await fetchMotorcycleDetailResponse("token", 6);
    fetchMock.mockRejectedValueOnce(new TypeError("offline"));
    await expect(
      fetchFromBackend("/motorcycles/6/issues", { method: "POST", body: "{}" }, "token"),
    ).rejects.toThrow("Netzwerkfehler");
    await fetchMotorcycleDetailResponse("token", 6);

    expect(fetchMock).toHaveBeenCalledTimes(3);
  });

  it("keeps the cache across reads", async () => {
    const fetchMock = stubFetch();

    await fetchMotorcycleDetailResponse("token", 6);
    await fetchFromBackend("/model-series", {}, "token");
    await fetchMotorcycleDetailResponse("token", 6);

    expect(fetchMock).toHaveBeenCalledTimes(2);
  });
});
