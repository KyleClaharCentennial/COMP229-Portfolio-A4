import { describe, it, expect, beforeEach } from "vitest";
import { saveAuth, getAuth, clearAuth, authHeaders, isAdmin } from "../auth";

// Unit tests for the auth helpers that store the signed-in user in the browser
describe("auth helpers", () => {
  beforeEach(() => localStorage.clear());

  it("returns null when nobody is signed in", () => {
    expect(getAuth()).toBeNull();
  });

  it("saves and reads back the token and user", () => {
    saveAuth({ token: "abc123", user: { name: "Kyle", role: "user" } });
    expect(getAuth().token).toBe("abc123");
    expect(getAuth().user.name).toBe("Kyle");
  });

  it("adds the Bearer token to request headers", () => {
    saveAuth({ token: "abc123", user: { name: "Kyle", role: "user" } });
    expect(authHeaders().Authorization).toBe("Bearer abc123");
  });

  it("recognises an admin user", () => {
    saveAuth({ token: "abc123", user: { name: "Kyle", role: "admin" } });
    expect(isAdmin()).toBe(true);
  });

  it("clears the user on sign out", () => {
    saveAuth({ token: "abc123", user: { name: "Kyle", role: "user" } });
    clearAuth();
    expect(getAuth()).toBeNull();
    expect(isAdmin()).toBe(false);
  });
});
