import { render, cleanup } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

const auth = vi.hoisted(() => ({ provider: vi.fn(), useAuth: vi.fn() }));
vi.mock("@/lib/auth", () => ({ AuthProvider: auth.provider, useAuth: auth.useAuth }));
vi.mock("@/components/PWAUpdatePrompt", () => ({ PWAUpdatePrompt: () => null }));
import App from "@/App";

afterEach(() => { cleanup(); vi.clearAllMocks(); });

describe("app-wide freeze", () => {
  it.each(["/auth", "/setup", "/admin", "/creator", "/admin/creators/test", "/creator/videos/test"])("blocks workspace and login mounting at %s", (path) => {
    window.history.replaceState({}, "", path);
    const view = render(<App />);
    expect(view.container.querySelector("main")).not.toBeNull();
    expect(auth.provider).not.toHaveBeenCalled();
    expect(auth.useAuth).not.toHaveBeenCalled();
    expect(view.container.querySelector("input[type='password']")).toBeNull();
  });
});