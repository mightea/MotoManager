import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({
  fetchFromBackend: vi.fn(),
  clearApiCache: vi.fn(),
}));

vi.mock("~/utils/backend", () => ({
  fetchFromBackend: mocks.fetchFromBackend,
  // The query cache is covered by its own tests; here every read hits the mock.
  cachedGet: (path: string, token?: string | null) => mocks.fetchFromBackend(path, {}, token),
}));

vi.mock("~/utils/query-client", () => ({
  clearApiCache: mocks.clearApiCache,
}));

import {
  createUser,
  getCurrentSession,
  registerFirstUser,
  setSessionToken,
  toPublicUser,
} from "~/services/auth";

const backendUser = {
  id: 7,
  email: "rider@example.com",
  username: "rider",
  name: "Test Rider",
  role: "admin",
  createdAt: "2026-07-20T00:00:00Z",
  updatedAt: "2026-07-20T00:00:00Z",
  lastLoginAt: null,
};

function stubLocalStorage() {
  const store = new Map<string, string>();
  vi.stubGlobal("localStorage", {
    getItem: (key: string) => store.get(key) ?? null,
    setItem: (key: string, value: string) => void store.set(key, String(value)),
    removeItem: (key: string) => void store.delete(key),
    clear: () => store.clear(),
    key: () => null,
    length: 0,
  } as Storage);
}

afterEach(() => {
  vi.unstubAllGlobals();
});

describe("auth session states", () => {
  beforeEach(() => {
    stubLocalStorage();
    localStorage.clear();
    mocks.fetchFromBackend.mockReset();
    mocks.clearApiCache.mockReset();
  });

  it("reports anonymous when no stored token exists", async () => {
    await expect(getCurrentSession()).resolves.toEqual({
      user: null,
      token: null,
      status: "anonymous",
    });
  });

  it("preserves a token when the backend is temporarily unavailable", async () => {
    setSessionToken("still-valid");
    mocks.fetchFromBackend.mockRejectedValueOnce(new Error("offline"));

    await expect(getCurrentSession()).resolves.toEqual({
      user: null,
      token: "still-valid",
      status: "unavailable",
    });
    expect(localStorage.getItem("moto_auth_token")).toBe("still-valid");
  });

  it("clears an expired session signalled by the backend redirect", async () => {
    setSessionToken("expired");
    mocks.fetchFromBackend.mockRejectedValueOnce(new Response(null, { status: 302 }));

    await expect(getCurrentSession()).resolves.toEqual({
      user: null,
      token: null,
      status: "anonymous",
    });
    expect(localStorage.getItem("moto_auth_token")).toBeNull();
  });
});

describe("auth account endpoints", () => {
  beforeEach(() => {
    stubLocalStorage();
    localStorage.clear();
    mocks.fetchFromBackend.mockReset();
    mocks.clearApiCache.mockReset();
  });

  it("uses public registration only for the initial account", async () => {
    mocks.fetchFromBackend.mockResolvedValueOnce({ user: backendUser, token: "new-token" });

    await expect(registerFirstUser({
      email: backendUser.email,
      username: backendUser.username,
      name: backendUser.name,
      password: "safe-password",
    })).resolves.toMatchObject({ token: "new-token" });

    expect(mocks.fetchFromBackend).toHaveBeenCalledWith("/auth/register", {
      method: "POST",
      body: JSON.stringify({
        email: backendUser.email,
        username: backendUser.username,
        name: backendUser.name,
        password: "safe-password",
        confirmPassword: "safe-password",
      }),
    });
  });

  it("uses the authenticated admin endpoint for subsequent users", async () => {
    mocks.fetchFromBackend.mockResolvedValueOnce({ user: backendUser });
    const input = {
      email: backendUser.email,
      username: backendUser.username,
      name: backendUser.name,
      password: "safe-password",
    };

    await createUser(input, "admin-token");

    expect(mocks.fetchFromBackend).toHaveBeenCalledWith(
      "/admin/users",
      { method: "POST", body: JSON.stringify(input) },
      "admin-token",
    );
  });
});

describe("toPublicUser", () => {
  it("preserves the reported iOS app version and build", () => {
    const user = toPublicUser({ ...backendUser, appVersion: "0.7.1", appBuild: 1021 });
    expect(user.appVersion).toBe("0.7.1");
    expect(user.appBuild).toBe(1021);
  });

  it("maps missing app version fields to null (webapp-only users)", () => {
    const user = toPublicUser(backendUser);
    expect(user.appVersion).toBeNull();
    expect(user.appBuild).toBeNull();
  });
});
