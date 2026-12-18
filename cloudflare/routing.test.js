import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { pickLocale, readCookie, route, unprefixedPagePath } from "./routing.js";

/** A Request with the `cf` object Workers attach in production. */
function request(url, { country, cookie } = {}) {
  const headers = new Headers();
  if (cookie) headers.set("Cookie", cookie);
  const req = new Request(url, { headers });
  if (country !== undefined) Object.defineProperty(req, "cf", { value: { country } });
  return req;
}

describe("pickLocale", () => {
  it("serves Turkish to visitors from Turkey", () => {
    assert.equal(pickLocale(request("https://www.umitvice.com/", { country: "TR" })), "tr");
  });

  it("serves English everywhere else and when the country is unknown", () => {
    assert.equal(pickLocale(request("https://www.umitvice.com/", { country: "DE" })), "en");
    assert.equal(pickLocale(request("https://www.umitvice.com/", { country: "US" })), "en");
    assert.equal(pickLocale(request("https://www.umitvice.com/")), "en");
  });

  it("honours a saved choice over the country", () => {
    assert.equal(pickLocale(request("https://www.umitvice.com/", { country: "TR", cookie: "locale=en" })), "en");
    assert.equal(pickLocale(request("https://www.umitvice.com/", { country: "US", cookie: "a=1; locale=tr" })), "tr");
  });

  it("ignores an invalid saved value", () => {
    assert.equal(pickLocale(request("https://www.umitvice.com/", { country: "TR", cookie: "locale=de" })), "tr");
  });
});

describe("readCookie", () => {
  it("finds a cookie among others", () => {
    assert.equal(readCookie("x=1; locale=tr; y=2", "locale"), "tr");
    assert.equal(readCookie("mylocale=tr", "locale"), undefined);
    assert.equal(readCookie(null, "locale"), undefined);
  });
});

describe("unprefixedPagePath", () => {
  it("matches the root and legacy page URLs only", () => {
    assert.equal(unprefixedPagePath("/"), "/");
    assert.equal(unprefixedPagePath("/projects/vaniras"), "/projects/vaniras");
    assert.equal(unprefixedPagePath("/projects/vaniras/opengraph-image"), "/projects/vaniras/opengraph-image");
    assert.equal(unprefixedPagePath("/opengraph-image"), "/opengraph-image");
    assert.equal(unprefixedPagePath("/projects/angel-event/privacy"), "/projects/angel-event/privacy");
    assert.equal(unprefixedPagePath("/projects/angel-event/terms"), "/projects/angel-event/terms");
    assert.equal(unprefixedPagePath("/projects/angel-event/admin"), null);
    assert.equal(unprefixedPagePath("/en"), null);
    assert.equal(unprefixedPagePath("/tr/projects/candela"), null);
    assert.equal(unprefixedPagePath("/_next/static/chunk.js"), null);
    assert.equal(unprefixedPagePath("/sitemap.xml"), null);
    assert.equal(unprefixedPagePath("/projects/"), null);
    assert.equal(unprefixedPagePath("/projects/vexterion-preview.webp"), null);
  });
});

describe("route", () => {
  it("redirects the apex domain to www permanently, keeping path and query", () => {
    const response = route(request("https://umitvice.com/en/projects/candela?ref=x"));
    assert.equal(response.status, 308);
    assert.equal(response.headers.get("Location"), "https://www.umitvice.com/en/projects/candela?ref=x");
  });

  it("redirects / by country with an uncacheable 302", () => {
    const response = route(request("https://www.umitvice.com/", { country: "TR" }));
    assert.equal(response.status, 302);
    assert.equal(response.headers.get("Location"), "https://www.umitvice.com/tr");
    assert.equal(response.headers.get("Cache-Control"), "private, no-store");
    assert.match(response.headers.get("Vary"), /Cookie/);
  });

  it("redirects legacy case-study URLs to the chosen locale", () => {
    const response = route(request("https://www.umitvice.com/projects/vaniras", { country: "TR", cookie: "locale=en" }));
    assert.equal(response.status, 302);
    assert.equal(response.headers.get("Location"), "https://www.umitvice.com/en/projects/vaniras");
  });

  it("keeps the query string on locale redirects", () => {
    const response = route(request("https://www.umitvice.com/?utm_source=cv", { country: "US" }));
    assert.equal(response.headers.get("Location"), "https://www.umitvice.com/en?utm_source=cv");
  });

  it("passes prefixed pages and assets through", () => {
    assert.equal(route(request("https://www.umitvice.com/tr", { country: "US" })), null);
    assert.equal(route(request("https://www.umitvice.com/en/projects/candela")), null);
    assert.equal(route(request("https://www.umitvice.com/favicon.svg")), null);
    assert.equal(route(request("https://umitvice-dev.umitvice.workers.dev/robots.txt")), null);
  });

  it("applies locale redirects on the workers.dev host too", () => {
    const response = route(request("https://umitvice-dev.umitvice.workers.dev/", { country: "TR" }));
    assert.equal(response.headers.get("Location"), "https://umitvice-dev.umitvice.workers.dev/tr");
  });
});
