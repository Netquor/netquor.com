// The spotlight page is a draft until the featured company approves it: these pin that it stays out of the sitemap and the registry while FEATURED.approved is false, and that its hero anchors exist.
import { describe, expect, test } from "bun:test";
import { PAGES } from "../../pages";
import { FEATURED, SOURCED_ON, spotlightPage } from "./data";

describe("spotlight data", () => {
    const page = spotlightPage();
    test("an unapproved feature is not a registered page", () => {
        expect(PAGES.some((p) => p.path === "/spotlight.html")).toBe(FEATURED.approved);
    });
    test("the hero's in-page anchor is a section id", () => {
        const ids = page.items.flatMap((i) => (i.kind === "section" && i.id ? [i.id] : []));
        expect(ids).toContain(page.hero.secondary.href.slice(1));
    });
    test("the facts carry their source and date, and the disclosure is there", () => {
        const text = JSON.stringify(page.items);
        expect(text).toContain(SOURCED_ON);
        expect(text).toContain(FEATURED.url);
        expect(text).toContain("Nobody pays for a feature");
    });
});
