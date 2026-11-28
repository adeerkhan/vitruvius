#!/usr/bin/env node
/**
 * site-render-check.mjs — render the public site in headless Chrome.
 *
 * Checks desktop and 390x844 mobile layouts, JavaScript-off visibility,
 * reduced-motion behavior, touch-target size, and horizontal overflow. It
 * writes screenshots to the requested directory and exits nonzero on drift.
 *
 * Usage: node scripts/site-render-check.mjs [output-dir]
 */

import { spawn, spawnSync } from "node:child_process";
import { existsSync, mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const repoRoot = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const siteDir = join(repoRoot, "site");
const outputDir = resolve(process.argv[2] ?? join(tmpdir(), "vitruvius-site-render"));
mkdirSync(outputDir, { recursive: true });

function chromeBinary() {
  const candidates = [process.env.CHROME_BIN, "google-chrome", "chromium", "chromium-browser"].filter(Boolean);
  for (const candidate of candidates) {
    if (candidate.includes("/") && existsSync(candidate)) return candidate;
    const probe = spawnSync("which", [candidate], { encoding: "utf8" });
    if (probe.status === 0) return candidate;
  }
  throw new Error("Chrome not found. Set CHROME_BIN or install google-chrome/chromium.");
}

function connect(url) {
  return new Promise((resolvePromise, rejectPromise) => {
    const ws = new WebSocket(url);
    ws.addEventListener("open", () => resolvePromise(ws), { once: true });
    ws.addEventListener("error", () => rejectPromise(new Error(`WebSocket failed: ${url}`)), { once: true });
  });
}

async function launch(extraFlags = []) {
  const userDataDir = mkdtempSync(join(tmpdir(), "vitruvius-chrome-"));
  const child = spawn(chromeBinary(), [
    "--headless=new",
    "--no-sandbox",
    "--disable-gpu",
    "--disable-dev-shm-usage",
    "--no-first-run",
    "--no-default-browser-check",
    "--remote-debugging-port=0",
    `--user-data-dir=${userDataDir}`,
    ...extraFlags,
    "about:blank",
  ], { stdio: ["ignore", "ignore", "pipe"], detached: true });

  const endpoint = await new Promise((resolvePromise, rejectPromise) => {
    let stderr = "";
    const timer = setTimeout(() => rejectPromise(new Error(`Chrome did not expose DevTools: ${stderr}`)), 15_000);
    child.stderr.on("data", (chunk) => {
      stderr += chunk.toString();
      const match = /DevTools listening on (ws:\/\/\S+)/.exec(stderr);
      if (match) {
        clearTimeout(timer);
        resolvePromise(match[1]);
      }
    });
    child.on("exit", (code) => {
      clearTimeout(timer);
      rejectPromise(new Error(`Chrome exited before DevTools was ready (${code}): ${stderr}`));
    });
  });

  const ws = await connect(endpoint);
  let nextId = 1;
  const pending = new Map();
  const waiters = new Map();
  ws.addEventListener("message", (event) => {
    const message = JSON.parse(event.data);
    if (message.id) {
      const waiter = pending.get(message.id);
      if (!waiter) return;
      pending.delete(message.id);
      if (message.error) waiter.reject(new Error(`${message.error.message} (${message.error.code})`));
      else waiter.resolve(message.result);
      return;
    }
    const key = `${message.sessionId ?? ""}:${message.method}`;
    const list = waiters.get(key);
    if (!list?.length) return;
    waiters.delete(key);
    for (const waiter of list) waiter.resolve(message.params);
  });

  function send(method, params = {}, sessionId) {
    const id = nextId++;
    return new Promise((resolvePromise, rejectPromise) => {
      pending.set(id, { resolve: resolvePromise, reject: rejectPromise });
      ws.send(JSON.stringify({ id, method, params, ...(sessionId ? { sessionId } : {}) }));
    });
  }
  function waitEvent(method, sessionId) {
    const key = `${sessionId}:${method}`;
    return new Promise((resolvePromise, rejectPromise) => {
      const list = waiters.get(key) ?? [];
      list.push({ resolve: resolvePromise, reject: rejectPromise });
      waiters.set(key, list);
      setTimeout(() => rejectPromise(new Error(`Timed out waiting for ${method}`)), 15_000).unref();
    });
  }

  return {
    send,
    waitEvent,
    async close() {
      try { ws.close(); } catch { /* already closed */ }
      try { process.kill(-child.pid, "SIGTERM"); } catch { child.kill("SIGTERM"); }
      await new Promise((resolvePromise) => child.once("exit", resolvePromise));
      rmSync(userDataDir, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
    },
  };
}

async function attachPage(browser, url, width, height) {
  const { targetId } = await browser.send("Target.createTarget", { url: "about:blank" });
  const { sessionId } = await browser.send("Target.attachToTarget", { targetId, flatten: true });
  await browser.send("Page.enable", {}, sessionId);
  await browser.send("Runtime.enable", {}, sessionId);
  await browser.send("Emulation.setDeviceMetricsOverride", {
    width,
    height,
    deviceScaleFactor: 1,
    mobile: width < 600,
  }, sessionId);
  const loaded = browser.waitEvent("Page.loadEventFired", sessionId);
  await browser.send("Page.navigate", { url }, sessionId);
  await loaded;
  return sessionId;
}

async function evaluate(browser, sessionId, expression) {
  const result = await browser.send("Runtime.evaluate", {
    expression,
    returnByValue: true,
    awaitPromise: true,
  }, sessionId);
  if (result.exceptionDetails) throw new Error(result.exceptionDetails.text);
  return result.result.value;
}

const viewports = [
  { name: "desktop", width: 1440, height: 1000 },
  { name: "mobile", width: 390, height: 844 },
];
const pages = ["index.html", "about.html", "commands.html"];
const problems = [];
const screenshots = [];

for (const jsOff of [false, true]) {
  const browser = await launch(jsOff ? ["--disable-javascript"] : []);
  try {
    for (const page of pages) {
      for (const viewport of viewports) {
        const sessionId = await attachPage(browser, pathToFileURL(join(siteDir, page)).href, viewport.width, viewport.height);
        const state = await evaluate(browser, sessionId, `(() => ({
          h1: document.querySelectorAll('h1').length,
          innerWidth: window.innerWidth,
          scrollWidth: document.documentElement.scrollWidth,
          bodyText: document.body.innerText.length,
          hiddenSections: [...document.querySelectorAll('section')].filter((el) => Number(getComputedStyle(el).opacity) < 0.99).length,
          smallCopyTargets: [...document.querySelectorAll('[data-copy]')].filter((el) => {
            const r = el.getBoundingClientRect(); return r.width < 44 || r.height < 44;
          }).length
        }))()`);
        const label = `${page.replace(".html", "")}-${viewport.name}${jsOff ? "-js-off" : ""}`;
        if (state.h1 !== 1) problems.push(`${label}: expected one h1, got ${state.h1}`);
        if (state.scrollWidth > state.innerWidth + 1) problems.push(`${label}: horizontal overflow ${state.scrollWidth} > ${state.innerWidth}`);
        if (state.bodyText < 500) problems.push(`${label}: too little rendered text (${state.bodyText})`);
        if (state.hiddenSections > 0) problems.push(`${label}: ${state.hiddenSections} section(s) hidden by CSS`);
        if (state.smallCopyTargets > 0) problems.push(`${label}: ${state.smallCopyTargets} copy control(s) below 44x44`);
        const shot = await browser.send("Page.captureScreenshot", { format: "jpeg", quality: 82 }, sessionId);
        const path = join(outputDir, `${label}.jpg`);
        writeFileSync(path, Buffer.from(shot.data, "base64"));
        screenshots.push(path);
        await browser.send("Target.closeTarget", { targetId: (await browser.send("Target.getTargetInfo", {}, sessionId)).targetInfo.targetId });
      }
    }
  } finally {
    await browser.close();
  }
}

const browser = await launch();
try {
  const sessionId = await attachPage(browser, pathToFileURL(join(siteDir, "index.html")).href, 1440, 1000);
  await browser.send("Emulation.setEmulatedMedia", {
    features: [{ name: "prefers-reduced-motion", value: "reduce" }],
  }, sessionId);
  const duration = await evaluate(browser, sessionId, `getComputedStyle(document.querySelector('.btn')).transitionDuration`);
  const seconds = duration.split(",").map((value) => parseFloat(value) || 0);
  if (seconds.some((value) => value > 0.001)) problems.push(`reduced motion transition duration is ${duration}`);
} finally {
  await browser.close();
}

if (problems.length > 0) {
  console.error(`FAIL: rendered site check found ${problems.length} problem(s):\n${problems.map((p) => `- ${p}`).join("\n")}`);
  process.exit(1);
}
console.log(`PASS: rendered site — ${pages.length} pages, desktop + 390x844, JS on/off, reduced motion, no overflow, 44px controls`);
console.log(`Screenshots: ${outputDir}`);
