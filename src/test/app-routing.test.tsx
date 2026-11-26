import { QueryClient } from "@tanstack/react-query";
import { createRouter, rootRouteId } from "@tanstack/react-router";
import { describe, expect, it } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";

import { routeTree } from "@/routeTree.gen";
import { I18nProvider, LangSwitch } from "@/lib/i18n";

// Match routes without running loaders or rendering: loaders may need a server or
// network the test run lacks, and jsdom never loads the stylesheets React waits on.
describe("App routing", () => {
  it("matches a page for / instead of falling back to not found", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });

    const matches = router.matchRoutes("/");

    expect(matches.at(-1)?.routeId).not.toBe(rootRouteId);
  });

  it("provides the language switch and persists it", () => {
    localStorage.removeItem("krea.lang");
    document.documentElement.lang = "en";

    render(
      <I18nProvider>
        <LangSwitch />
      </I18nProvider>,
    );

    fireEvent.click(screen.getByRole("button", { name: "FR" }));
    expect(document.documentElement.lang).toBe("fr");
    expect(localStorage.getItem("krea.lang")).toBe("fr");

    fireEvent.click(screen.getByRole("button", { name: "EN" }));
    expect(document.documentElement.lang).toBe("en");
    expect(localStorage.getItem("krea.lang")).toBe("en");
  });
});
