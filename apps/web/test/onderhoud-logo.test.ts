// De onderhoudspagina van de proxy (deploy/nas/proxy/onderhoud.html) toont dezelfde bliksemschicht als het
// icoon van de app (public/icoon.svg). Wie het icoon vervangt, vervangt hem ook daar.
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { expect, test } from "vitest";

const ROOT = join(import.meta.dirname, "..", "..", "..");

function paden(svg: string): string[] {
  return [...svg.matchAll(/<path[^>]*\sd="([^"]+)"/g)].map((m) => m[1]!);
}

test("de onderhoudspagina gebruikt het icoon van de app", () => {
  const icoon = paden(readFileSync(join(ROOT, "apps", "web", "public", "icoon.svg"), "utf8"));
  const onderhoud = paden(readFileSync(join(ROOT, "deploy", "nas", "proxy", "onderhoud.html"), "utf8"));
  expect(icoon).toHaveLength(1);
  expect(onderhoud).toEqual(icoon);
});
