// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import type { SearchEntry } from "@/lib/docs/search";
import { DocsSearch, DocsSearchButton } from "./docs-search";

const push = vi.fn();
vi.mock("next/navigation", () => ({ useRouter: () => ({ push }) }));

const entries: SearchEntry[] = [
  { slug: "vault", page: "Vault", section: "Secure", id: "", heading: "", text: "Keep every key once." },
  { slug: "vault", page: "Vault", section: "Secure", id: "add-a-secret", heading: "Add a secret", text: "Open Vault and press Add secret." },
  { slug: "rollback", page: "Promote and roll back", section: "Ship", id: "roll-back", heading: "Roll back", text: "Put an earlier version back." },
];

describe("docs search", () => {
  beforeEach(() => {
    push.mockClear();
    Element.prototype.scrollIntoView = vi.fn();
    vi.stubGlobal("fetch", vi.fn(async () => Response.json(entries)));
  });
  afterEach(() => {
    cleanup();
    vi.unstubAllGlobals();
  });

  it("opens from the button, finds a heading and goes to it with Enter", async () => {
    render(
      <>
        <DocsSearchButton />
        <DocsSearch />
      </>,
    );
    fireEvent.click(screen.getByRole("button", { name: /search the docs/i }));
    const field = await screen.findByRole("combobox");
    fireEvent.change(field, { target: { value: "roll back" } });
    await waitFor(() => expect(screen.getAllByRole("option")).toHaveLength(1));
    fireEvent.keyDown(field, { key: "Enter" });
    expect(push).toHaveBeenCalledWith("/docs/rollback#roll-back");
  });

  it("opens with Ctrl K, moves with the arrows and says when nothing is found", async () => {
    render(<DocsSearch />);
    fireEvent.keyDown(window, { key: "k", ctrlKey: true });
    const field = await screen.findByRole("combobox");
    fireEvent.change(field, { target: { value: "vault" } });
    await waitFor(() => expect(screen.getAllByRole("option").length).toBe(2));
    fireEvent.keyDown(field, { key: "ArrowDown" });
    expect(screen.getAllByRole("option")[1]?.getAttribute("aria-selected")).toBe("true");
    fireEvent.change(field, { target: { value: "zzz" } });
    expect(await screen.findByText(/nothing found for/i)).toBeTruthy();
  });
});
