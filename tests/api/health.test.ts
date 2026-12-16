import { exports } from "cloudflare:workers";
import { expect, it } from "vitest";

it("responds to a health check", async () => {
  const response = await exports.default.fetch("https://example.com/api/health");

  expect(response.status).toBe(200);
  expect(await response.json()).toEqual({ ok: true });
});
