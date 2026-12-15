import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { existsSync } from "node:fs";
import { createRequire } from "node:module";
import { setTimeout } from "node:timers/promises";

const require = createRequire(import.meta.url);
const startServer = process.argv.includes("--start");
const origin = process.env.SMOKE_ORIGIN ?? "http://127.0.0.1:3000";
const port = new URL(origin).port || "80";
const serverArgs = existsSync("server.js")
  ? ["server.js"]
  : [require.resolve("next/dist/bin/next"), "start", "-p", port];
const server = startServer
  ? spawn(process.execPath, serverArgs, {
      stdio: "inherit",
      env: { ...process.env, HOSTNAME: "0.0.0.0", PORT: port },
    })
  : null;

async function get(path) {
  const response = await fetch(new URL(path, origin), { signal: AbortSignal.timeout(10000) });
  assert.equal(response.status, 200, `${path}: expected HTTP 200`);
  return response;
}

try {
  for (let attempt = 0; ; attempt++) {
    try {
      await get("/");
      break;
    } catch (error) {
      if (!startServer || attempt >= 59 || server.exitCode !== null) throw error;
      await setTimeout(500);
    }
  }

  for (const path of ["/"]) {
    const html = await (await get(path)).text();
    assert.match(html, /<html[^>]*lang="fa"/);
    assert.match(html, /<html[^>]*dir="rtl"/);
    assert.match(html, /<main/);
    if (path === "/") {
      assert.match(html, /id="systems"/);
      assert.match(html, /id="systems-introduction"/);
      assert.match(html, /id="about-us"/);
      assert.match(html, /id="contact-us"/);
      assert.match(html, /id="cooperation"/);
      assert.match(html, /href="#systems"/);
      assert.match(html, /href="#systems-introduction"/);
      assert.match(html, /href="#about-us"/);
      assert.match(html, /href="#contact-us"/);
      assert.match(html, /href="#cooperation"/);
      assert.match(html, /bm-viewport/);
      assert.match(html, /application\/ld\+json/);
      assert.match(
        html,
        /<h1[^>]*id="home-hero-heading"[^>]*>سامانه‌های مجموعه بعثت<\/h1>/,
      );
      assert.doesNotMatch(html, /home-hero-content/);
      assert.doesNotMatch(html, /theme-initializer/);
      assert.doesNotMatch(html, /theme-toggle/);
    }
    const assets = [...html.matchAll(/(?:src|href)="([^"\s]+)"/g)]
      .map((match) => match[1].replaceAll("&amp;", "&"))
      .filter((url) => url.startsWith("/_next/") && !url.includes("/_next/image"));
    for (const asset of new Set(assets)) await get(asset);
    console.log(`PASS ${path} and referenced assets`);
  }
  for (const asset of [
    "/logo/LOGO-BESAT.svg",
    "/hero/besat-hero.webp",
    "/hero/besat-premium.webp",
    "/images/besat.webp",
    "/images/darsafzar.webp",
    "/images/lms.webp",
    "/images/BesatContent.webp",
    "/images/BesatReport.webp",
    "/maps/mashhad-roads-v1.json",
    "/_next/image?url=%2Fhero%2Fbesat-premium.webp&w=1080&q=75",
    "/_next/image?url=%2Fimages%2Fbesat.webp&w=640&q=75",
  ]) {
    await get(asset);
    console.log(`PASS ${asset}`);
  }

  const robots = await (await get("/robots.txt")).text();
  assert.match(robots, /Sitemap: .+\/sitemap\.xml/);

  const sitemap = await (await get("/sitemap.xml")).text();
  assert.match(sitemap, /<urlset/);
  assert.match(sitemap, /<loc>https:\/\/besat-r\.com\//);
  console.log("PASS robots.txt and sitemap.xml");
} finally {
  server?.kill();
}
