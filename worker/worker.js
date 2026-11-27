import { Stats } from "./stats.js";
import { HTML } from "./page.js";
import { LANDING } from "./landing.js";
import { POP } from "./pop.js";
import { APPADS } from "./appads.js";
import { ADSLOT } from "./adslot.js";
import { pageFor, hubFor, linksBlock, sitemap, robots, PLATFORMS } from "./seo.js";
import { LOGIN_HTML, ADMIN_HTML } from "./admin.js";
import { ADMIN2_HTML } from "./admin2.js";
import { I192, I512 } from "./icons.js";
import { SW_JS } from "./sw.js";
export { Stats };
// نزّلها — video & audio downloader
// Frontend + API broker on Cloudflare Workers. Engine: cobalt-compatible API chain.

const ENGINES_FALLBACK = ["https://cobaltapi.cjs.nz", "https://rue-cobalt.xenon.zone"];



const ERR_AR = {
  "error.api.youtube.login": "يوتيوب حاظر التحميل من السيرفر دلوقتي. جرب تاني بعد شوية أو جرب لينك تاني.",
  "error.api.content.video.unavailable": "الفيديو ده مش متاح (اتحذف أو خاص).",
  "error.api.link.invalid": "اللينك ده مش مظبوط أو الموقع مش مدعوم.",
  "error.api.link.unsupported": "الموقع ده مش مدعوم لسه.",
  "error.api.fetch.empty": "مش قادرين نوصل للينك ده.",
  "error.api.fetch.fail": "مش قادرين نوصل للينك ده.",
  "error.api.fetch.rate_limit": "ضغط كتير دلوقتي، استنى دقيقة وجرب تاني.",
  "error.api.service.disabled": "الموقع ده متوقف مؤقتًا من السيرفر.",
};

function cors(extra = {}) {
  return {
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Methods": "GET,POST,OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
    ...extra,
  };
}

async function tryEngine(engine, body, timeoutMs = 100000) {
  const ctrl = new AbortController();
  const t = setTimeout(() => ctrl.abort(), timeoutMs);
  try {
    const r = await fetch(engine.replace(/\/+$/, "") + "/", {
      method: "POST",
      headers: { "Accept": "application/json", "Content-Type": "application/json" },
      body: JSON.stringify(body),
      signal: ctrl.signal,
    });
    const ct = r.headers.get("content-type") || "";
    if (!ct.includes("json")) throw new Error("non-json " + r.status);
    return await r.json();
  } finally {
    clearTimeout(t);
  }
}

async function handleResolve(request, env) {
  let payload;
  try { payload = await request.json(); } catch { return jres({ ok: false, message: "طلب غلط" }, 400); }
  const url = String(payload.url || "").trim();
  const mode = payload.mode === "audio" ? "audio" : "video";
  const quality = ["2160", "1440", "1080", "720", "480", "360", "240", "144"].includes(String(payload.quality)) ? String(payload.quality) : "720";
  if (!/^https?:\/\//i.test(url)) return jres({ ok: false, message: "الصق لينك صحيح الأول" }, 400);

  const body = {
    url,
    downloadMode: mode === "audio" ? "audio" : "auto",
    videoQuality: quality,
    audioFormat: "mp3",
    filenameStyle: "basic",
    disableMetadata: false,
  };

  const engines = (env.ENGINE_URLS ? env.ENGINE_URLS.split(",").map(s => s.trim()).filter(Boolean) : ENGINES_FALLBACK);
  let lastErr = null;
  let igBlocked = false;
  for (const engine of engines) {
    try {
      const d = await tryEngine(engine, body);
      if (d && (d.status === "tunnel" || d.status === "redirect")) {
        return jres({ ok: true, items: [{ url: d.url, filename: d.filename || "file" }] });
      }
      if (d && d.status === "picker") {
        const items = [];
        if (d.audio) items.push({ url: d.audio, filename: d.audioFilename || "audio.mp3" });
        const pk = d.picker || [];
        const vids = pk.filter(p => p.type === "video" || p.type === "gif");
        // prefer real videos; photos (thumbnails) only when the link has no video
        for (const p of (vids.length ? vids : pk)) items.push({ url: p.url, filename: p.type === "photo" ? "photo.jpg" : "video.mp4" });
        if (items.length) return jres({ ok: true, items });
        lastErr = "مفيش ملفات في اللينك ده";
        continue;
      }
      const code = d && d.error && d.error.code;
      // transient / per-instance failures: try the next engine
      if (/instagram\.com/i.test(url) && (code === "error.api.fetch.empty" || code === "error.api.fetch.fail")) igBlocked = true;
      if (code === "error.api.auth.jwt.missing" || code === "error.api.fetch.fail" || code === "error.api.fetch.empty" || code === "error.api.fetch.rate_limit") {
        lastErr = ERR_AR[code] || "السيرفر مش متاح دلوقتي، جرب بعد شوية";
        continue;
      }
      lastErr = ERR_AR[code] || null;
      if (!lastErr) { lastErr = "السيرفر ده مش متاح دلوقتي، بنجرب غيره..."; continue; }
      return jres({ ok: false, message: lastErr }, 200);
    } catch (e) {
      lastErr = "السيرفر مش متاح دلوقتي، جرب بعد شوية";
      continue;
    }
  }
  if (igBlocked) return jres({ ok: false, message: "إنستجرام مش راضي يدينا الفيديو من السيرفر دلوقتي، أو البوست خاص. جرب لينك عام تاني أو جرب بعد شوية." }, 200);
  return jres({ ok: false, message: lastErr || "مش قادرين نوصل للينك ده من كل السيرفرات. جرب تاني بعد شوية." }, 200);
}

const EN_MSG = [
  ["يوتيوب حاظر", "YouTube is blocking downloads from our server right now. Try again later or another link."],
  ["إنستجرام مش راضي", "Instagram is not giving us this video right now, or the post is private. Try another public link."],
  ["مش متاح (اتحذف", "This video is unavailable (deleted or private)."],
  ["مش مظبوط أو الموقع", "This link is invalid or the site is not supported."],
  ["مش مدعوم لسه", "This site is not supported yet."],
  ["مش قادرين نوصل للينك", "We could not reach this link. Try again in a moment."],
  ["ضغط كتير", "Too busy right now, wait a minute and try again."],
  ["متوقف مؤقتًا", "This site is temporarily disabled."],
  ["مفيش ملفات", "No files found in this link."],
  ["السيرفر مش متاح", "Server unavailable right now, try again shortly."],
  ["السيرفر ده مش متاح", "Server unavailable, trying another one..."],
  ["الصق لينك", "Paste a valid link first."],
  ["طلب غلط", "Bad request."],
  ["صيانة", "Service under maintenance, try again shortly."],
  ["طلبات كتير", "Too many requests, wait a bit and try again."],
  ["وصلت للحد", "Limit reached. Continue in the app or try again later."],
];
function enOf(m) { for (const [k, v] of EN_MSG) if (m.indexOf(k) >= 0) return v; return ""; }
function jres(obj, status = 200) {
  if (obj && obj.ok === false && typeof obj.message === "string" && !/[A-Za-z]{12}/.test(obj.message)) { const e = enOf(obj.message); if (e) obj = { ...obj, message: obj.message + "\n" + e, message_en: e }; }
  return new Response(JSON.stringify(obj), { status, headers: cors({ "Content-Type": "application/json; charset=utf-8" }) });
}


const enc = new TextEncoder();
const hex = (buf) => [...new Uint8Array(buf)].map(b => b.toString(16).padStart(2, "0")).join("");
async function sha256hex(t) { return hex(await crypto.subtle.digest("SHA-256", enc.encode(t))); }
async function hmac(key, msg) {
  const k = await crypto.subtle.importKey("raw", enc.encode(key), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  return hex(await crypto.subtle.sign("HMAC", k, enc.encode(msg)));
}
function safeEq(a, b) { if (a.length !== b.length) return false; let r = 0; for (let i = 0; i < a.length; i++) r |= a.charCodeAt(i) ^ b.charCodeAt(i); return r === 0; }
function getCookie(req, name) { const m = (req.headers.get("Cookie") || "").match(new RegExp("(?:^|; )" + name + "=([^;]*)")); return m ? m[1] : ""; }
async function isAdmin(request, env) {
  if (!env.ADMIN_KEY) return false;
  const c = getCookie(request, "nz_admin");
  const [exp, sig] = c.split(".");
  if (!exp || !sig || parseInt(exp, 10) < Date.now()) return false;
  return safeEq(sig, await hmac(env.ADMIN_KEY, "sess:" + exp));
}
const stub = (env) => env.STATS.get(env.STATS.idFromName("main"));
const dcall = async (env, path, body) => (await stub(env).fetch("https://do" + path, { method: "POST", body: JSON.stringify(body || {}) })).json();
const HTMLH = { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-store", "X-Robots-Tag": "noindex", "X-Frame-Options": "DENY" };


let DEVMAP = null, DEVMAP_T = 0;
async function devMap(env) {
  if (DEVMAP && Date.now() - DEVMAP_T < 3600000) return DEVMAP;
  try { const m = await env.APK_KV.get("devnames", { type: "json" }); if (m) { DEVMAP = m; DEVMAP_T = Date.now(); } } catch (e) {}
  return DEVMAP || {};
}
function devName(map, raw) {
  const model = String(raw || "").trim();
  if (!model) return { name: "", brand: "" };
  const parts = model.split(/\s+/);
  const cap = w => w ? w.charAt(0).toUpperCase() + w.slice(1) : "";
  const cands = [model.toUpperCase()];
  if (parts.length > 1) { cands.push(parts.slice(1).join(" ").toUpperCase()); cands.push(parts[parts.length - 1].toUpperCase()); }
  for (const c of cands) {
    const h = map[c];
    if (h) {
      const brand = cap((h[0] || parts[0] || "").toLowerCase() === "redmi" ? "Xiaomi" : (h[0] || parts[0]));
      const nm = h[1];
      const full = nm.toLowerCase().startsWith((h[0] || "").toLowerCase()) || nm.toLowerCase().startsWith(brand.toLowerCase()) ? nm : (h[0] ? h[0] + " " + nm : nm);
      return { name: full, brand: brand, code: c };
    }
  }
  return { name: model, brand: parts.length > 1 ? cap(parts[0]) : "", code: "" };
}

function popPatched() {
  let p = String(POP);
  p = p.replace('"capping_enabled": true', '"capping_enabled": false, "should_fire": function(){return window.__dnGate?window.__dnGate():false}');
  p = p.replace('++popMagic.open_count', 'popMagic.open_count=0,window.__dnPopEv&&window.__dnPopEv("f")');
  p = p.replace('window.open(o,"_blank"),popMagic.setAsOpened(e)', '(window.open(o,"_blank")||(window.__dnPopEv&&window.__dnPopEv("b"))),popMagic.setAsOpened(e)');
  return p;
}
export default {
  async scheduled(event, env, ctx) {
    // keep the primary free Render engine awake (it sleeps after ~15 min idle)
    const list = (env.ENGINE_URLS || "").split(",").map(s => s.trim()).filter(Boolean);
    const first = list.find(u => /onrender\.com/i.test(u));
    if (first) { try { await fetch(first.replace(/\/+$/, "") + "/", { signal: AbortSignal.timeout(25000) }); } catch (e) {} }
  },
  async fetch(request, env, ctx) {
    const u = new URL(request.url);
    if (u.pathname.length > 1 && !u.pathname.startsWith("/api/") && !u.pathname.startsWith("/admin")) { u.pathname = u.pathname.replace(/\/+$/, "").toLowerCase() || "/"; if (u.pathname === "/index.htm") u.pathname = "/"; }
    if (request.method === "OPTIONS") return new Response(null, { headers: cors() });
    const ip = request.headers.get("CF-Connecting-IP") || "x";

    if (u.pathname === "/api/adc" && request.method === "POST") {
      let b = {}; try { b = JSON.parse(await request.text()); } catch {}
      const K = { bar: 1, full: 1, ticker: 1, done: 1 }, E = { load: 1, fill: 1, nofill: 1 };
      if (K[b.k] && E[b.ev]) {
        const rl = await dcall(env, "/rl", { key: "adc:" + ip, limit: 40, windowSec: 60 });
        if (rl.allowed) {
          const key = "adc:" + new Date().toISOString().slice(0, 10);
          let cur = {}; try { cur = (await env.APK_KV.get(key, { type: "json" })) || {}; } catch {}
          const f = b.k + "_" + b.ev; cur[f] = (cur[f] || 0) + 1;
          try { await env.APK_KV.put(key, JSON.stringify(cur), { expirationTtl: 86400 * 40 }); } catch {}
        }
      }
      return new Response(null, { status: 204, headers: cors() });
    }
    if (u.pathname === "/api/pc" && request.method === "POST") {
      let b = {}; try { b = JSON.parse(await request.text()); } catch {}
      const nz = v => Math.max(0, Math.min(500, parseInt(v, 10) || 0));
      const rl = await dcall(env, "/rl", { key: "pc:" + ip, limit: 30, windowSec: 60 });
      if (rl.allowed && b && nz(b.t) > 0) {
        const day = new Date().toISOString().slice(0, 10), key = "popstat:" + day;
        let cur = {}; try { cur = (await env.APK_KV.get(key, { type: "json" })) || {}; } catch {}
        const add = k => { cur[k] = (cur[k] || 0) + nz(b[k]); };
        add("t"); add("a"); add("f"); add("b"); add("p"); add("pf"); add("pb"); cur.s = (cur.s || 0) + 1;
        try { await env.APK_KV.put(key, JSON.stringify(cur), { expirationTtl: 86400 * 40 }); } catch {}
      }
      return new Response(null, { status: 204, headers: cors() });
    }
    if (u.pathname === "/api/e" && request.method === "POST") {
      let b = {}; try { b = await request.json(); } catch {}
      if (b.type === "title") b = { type: "title", host: b.host, title: b.title };
      else {
      b.country = (request.cf && request.cf.country) || "??";
      b.city = (request.cf && request.cf.city) || "";
      }
      const rl = await dcall(env, "/rl", { key: "e:" + ip, limit: 120, windowSec: 60 });
      if (rl.allowed) await dcall(env, "/event", b);
      return new Response(null, { status: 204, headers: cors() });
    }
    if (u.pathname === "/api/delete-me" && request.method === "POST") {
      const rl = await dcall(env, "/rl", { key: "del:" + ip, limit: 5, windowSec: 600 });
      if (!rl.allowed) return jres({ ok: false }, 429);
      let b = {}; try { b = await request.json(); } catch {}
      return jres(await dcall(env, "/delete-me", { iid: String(b.iid || "") }));
    }
    if (u.pathname === "/api/config") {
      const ck = new Request("https://cfgcache.internal/api/config");
      const hit = await caches.default.match(ck);
      if (hit) return new Response(hit.body, { headers: { "Content-Type": "application/json", "Cache-Control": "no-store", ...cors() } });
      const c = await dcall(env, "/config");
      delete c.rate_limit_per_min; delete c.engine_urls; delete c.kill_backup;
      const body = JSON.stringify(c);
      ctx.waitUntil(caches.default.put(ck, new Response(body, { headers: { "Cache-Control": "public, max-age=30" } })));
      return new Response(body, { headers: { "Content-Type": "application/json", "Cache-Control": "no-store", ...cors() } });
    }

    if (u.pathname === "/admin2" || u.pathname === "/admin2/") {
      return new Response((await isAdmin(request, env)) ? ADMIN2_HTML : LOGIN_HTML, { headers: HTMLH });
    }
    if (u.pathname === "/admin" || u.pathname === "/admin/") {
      return new Response((await isAdmin(request, env)) ? ADMIN2_HTML : LOGIN_HTML, { headers: HTMLH });
    }
    if (u.pathname === "/admin-old") {
      return new Response((await isAdmin(request, env)) ? ADMIN_HTML : LOGIN_HTML, { headers: HTMLH });
    }
    if (u.pathname === "/admin/login" && request.method === "POST") {
      const rl = await dcall(env, "/rl", { key: "login:" + ip, limit: 6, windowSec: 600 });
      if (!rl.allowed) return jres({ ok: false, error: "محاولات كتير، استنى 10 دقايق" }, 429);
      let b = {}; try { b = await request.json(); } catch {}
      if (!env.ADMIN_KEY || !safeEq(await sha256hex(String(b.pass || "")), env.ADMIN_KEY)) return jres({ ok: false, error: "كلمة السر غلط" }, 401);
      const exp = Date.now() + 7 * 86400000;
      const sig = await hmac(env.ADMIN_KEY, "sess:" + exp);
      return new Response(JSON.stringify({ ok: true }), { headers: { "Content-Type": "application/json", "Set-Cookie": `nz_admin=${exp}.${sig}; Path=/; HttpOnly; Secure; SameSite=Strict; Max-Age=604800` } });
    }
    if (u.pathname === "/admin/token" && request.method === "POST") {
      const rl = await dcall(env, "/rl", { key: "tok:" + ip, limit: 6, windowSec: 600 });
      if (!rl.allowed) return jres({ ok: false }, 429);
      let b = {}; try { b = await request.json(); } catch {}
      const raw = request.headers.get("content-type") || "";
      let tok = String(b.token || "");
      if (!env.ADMIN_KEY || !env.ADMIN_TOKEN_HASH || tok.length < 32 || !safeEq(await sha256hex(tok), env.ADMIN_TOKEN_HASH)) return jres({ ok: false }, 401);
      const exp = Date.now() + 30 * 86400000;
      const sig = await hmac(env.ADMIN_KEY, "sess:" + exp);
      return new Response(JSON.stringify({ ok: true }), { headers: { "Content-Type": "application/json", "Set-Cookie": `nz_admin=${exp}.${sig}; Path=/; HttpOnly; Secure; SameSite=Strict; Max-Age=2592000` } });
    }
    if (u.pathname === "/admin/logout") {
      return new Response("{}", { headers: { "Content-Type": "application/json", "Set-Cookie": "nz_admin=; Path=/; HttpOnly; Secure; SameSite=Strict; Max-Age=0" } });
    }
    if (u.pathname.startsWith("/api/admin/")) {
      if (!(await isAdmin(request, env))) return jres({ ok: false }, 401);
      if (u.pathname === "/api/admin/engines") {
        const cfg0 = await dcall(env, "/config");
        const raw = cfg0.engine_urls || env.ENGINE_URLS || ENGINES_FALLBACK.join(",");
        const list = String(raw).split(",").map(s => s.trim()).filter(Boolean);
        const out = await Promise.all(list.map(async (e) => {
          const t0 = Date.now();
          try {
            const r = await fetch(e.replace(/\/+$/, "") + "/", { headers: { "Accept": "application/json" }, signal: AbortSignal.timeout(12000) });
            const j = await r.json();
            return { host: new URL(e).host, ok: !!(j && j.cobalt), version: j && j.cobalt && j.cobalt.version, ms: Date.now() - t0, err: j && j.cobalt ? "" : "رد مش متوقع" };
          } catch (x) { return { host: new URL(e).host, ok: false, ms: Date.now() - t0, err: "لا يرد (نايم أو مقفول)" }; }
        }));
        return jres({ ok: true, engines: out });
      }
      if (u.pathname === "/api/admin/ads") {
        const ymd = d => d.toISOString().slice(0, 10), to = new Date(), nd = Math.max(1, Math.min(90, parseInt(u.searchParams.get("days") || "7", 10) || 7)), fr = new Date(Date.now() - (nd - 1) * 86400000);
        const out = { ok: true, from: ymd(fr), to: ymd(to), nets: {} };
        const tj = async (url, opt) => { const r = await fetch(url, opt); const t = await r.text(); let j = null; try { j = JSON.parse(t); } catch {} return { st: r.status, j }; };
        const ast = async () => {
          if (!env.ADSTERRA_KEY) return { err: "مفيش مفتاح" };
          const h = { headers: { "X-API-Key": env.ADSTERRA_KEY } }, q = "start_date=" + ymd(fr) + "&finish_date=" + ymd(to);
          const [d, p, pl, dm] = await Promise.all([tj("https://api3.adsterratools.com/publisher/stats.json?" + q + "&group_by=date", h), tj("https://api3.adsterratools.com/publisher/stats.json?" + q + "&group_by=placement", h), tj("https://api3.adsterratools.com/publisher/placements.json", h), tj("https://api3.adsterratools.com/publisher/domains.json", h)]);
          if (d.st !== 200) return { err: "رد الشبكة " + d.st };
          return { days: d.j.items || [], placements: p.st === 200 ? (p.j.items || []) : null, pl_meta: (pl.j && pl.j.items) || [], domains: (dm.j && dm.j.items) || [] };
        };
        const exo = async () => {
          if (!env.EXOCLICK_TOKEN) return { err: "مفيش مفتاح" };
          const lg = await tj("https://api.exoclick.com/v2/login", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ api_token: env.EXOCLICK_TOKEN }) });
          const bt = lg.j && lg.j.token; if (!bt) return { err: "فشل الدخول " + lg.st };
          const h = { headers: { Authorization: "Bearer " + bt } }, q = "from=" + ymd(fr) + "&to=" + ymd(to);
          const [d, z, zm, st] = await Promise.all([tj("https://api.exoclick.com/v2/statistics/publisher/date?" + q, h), tj("https://api.exoclick.com/v2/statistics/publisher/zone?" + q, h), tj("https://api.exoclick.com/v2/zones", h), tj("https://api.exoclick.com/v2/sites", h)]);
          if (d.st !== 200) return { err: "رد الشبكة " + d.st };
          const s = r => (r.j && r.j.result) || [];
          return { days: s(d), zones: s(z), zone_meta: s(zm).map(x => ({ id: x.id, name: x.name, site: x.site_name, size: x.size })), sites: s(st).map(x => ({ id: x.id, name: x.name, url: x.url })) };
        };
        const [a, e] = await Promise.all([ast().catch(x => ({ err: String(x) })), exo().catch(x => ({ err: String(x) }))]);
        out.nets.adsterra = a; out.nets.exoclick = e;
        out.nets.startio = { err: "محتاج مفتاح تقارير (token) من دعم Start.io. لوحتهم بتعرض صفر دلوقتي." };
        out.nets.monetag = { err: "مفيش API للحسابات العادية. اللوحة بتعرض رصيد 0.00$." };
        const own = {}; for (let i = 0; i < 7; i++) { const d = ymd(new Date(Date.now() - i * 86400000)); const v = await env.APK_KV.get("adc:" + d, { type: "json" }); if (v) own[d] = v; }
        out.own = own;
        return jres(out);
      }
      if (u.pathname === "/api/admin/popstats") {
        const out = {}; for (let i = 0; i < 14; i++) { const d = new Date(Date.now() - i * 86400000).toISOString().slice(0, 10); const v = await env.APK_KV.get("popstat:" + d, { type: "json" }); if (v) out[d] = v; }
        return jres({ ok: true, days: out });
      }
      if (u.pathname === "/api/admin/stats") {
        const sd = await (await stub(env).fetch("https://do/stats?days=" + (u.searchParams.get("days") || "30"))).json();
        const dm = await devMap(env); const agg = {}; const br = {};
        for (const r of sd.models || []) { const n = devName(dm, r.k === "?" ? "" : r.k); const key = n.name || "غير معروف"; agg[key] = (agg[key] || 0) + r.c; const b = n.brand || "غير معروف"; br[b] = (br[b] || 0) + r.c; }
        const top = o => Object.keys(o).map(k => ({ k: k, c: o[k] })).sort((a, b) => b.c - a.c).slice(0, 15);
        sd.models = top(agg); sd.brands = top(br);
        return new Response(JSON.stringify(sd), { headers: { "Content-Type": "application/json", "Cache-Control": "no-store" } });
      }
      if (u.pathname === "/api/admin/devices") {
        const rows = await (await stub(env).fetch("https://do/devices?q=" + encodeURIComponent(u.searchParams.get("q") || ""))).json();
        const dm = await devMap(env);
        for (const r of rows) { const n = devName(dm, r.model); r.name = n.name; r.brand = n.brand; r.code = n.code || ""; }
        return new Response(JSON.stringify(rows), { headers: { "Content-Type": "application/json", "Cache-Control": "no-store" } });
      }
      if (u.pathname === "/api/admin/device") {
        const dd = await (await stub(env).fetch("https://do/device?iid=" + encodeURIComponent(u.searchParams.get("iid") || ""))).json();
        if (dd.info) { const n = devName(await devMap(env), dd.info.model); dd.info.name = n.name; dd.info.brand = n.brand; dd.info.code = n.code || ""; }
        return new Response(JSON.stringify(dd), { headers: { "Content-Type": "application/json", "Cache-Control": "no-store" } });
      }
      if (u.pathname === "/api/admin/device-delete" && request.method === "POST") {
        let b = {}; try { b = await request.json(); } catch {}
        return jres(await dcall(env, "/purge", { iid: String(b.iid || "") }));
      }
      if (u.pathname === "/api/admin/privacy-audit") return jres(await (await stub(env).fetch("https://do/audit")).json());
      if (u.pathname === "/api/admin/bc-list") return jres(await (await stub(env).fetch("https://do/bc-list")).json());
      if (u.pathname === "/api/admin/bc-reach") return jres(await (await stub(env).fetch("https://do/bc-reach?below=" + encodeURIComponent(u.searchParams.get("below") || "") + "&above=" + encodeURIComponent(u.searchParams.get("above") || "") + "&iid=" + encodeURIComponent(u.searchParams.get("iid") || ""))).json());
      if (u.pathname === "/api/admin/bc-send" && request.method === "POST") {
        if (!(request.headers.get("content-type") || "").includes("application/json")) return jres({ ok: false }, 400);
        let b = {}; try { b = await request.json(); } catch {}
        if (b.confirm !== "SEND") return jres({ ok: false, message: "لازم تأكيد الإرسال" }, 400);
        const r1 = await dcall(env, "/rl", { key: "bc-min", limit: 1, windowSec: 60 });
        const r2 = await dcall(env, "/rl", { key: "bc-hr", limit: 5, windowSec: 3600 });
        if (!r1.allowed || !r2.allowed) return jres({ ok: false, message: "استنى شوية قبل إرسال إشعار تاني (الحد 5 في الساعة)" }, 429);
        return jres(await dcall(env, "/bc-send", b));
      }
      if (u.pathname === "/api/admin/config") {
        if (request.method === "POST") { let b = {}; try { b = await request.json(); } catch {} return jres(await dcall(env, "/config-set", b)); }
        return jres(await dcall(env, "/config"));
      }
      return jres({ ok: false }, 404);
    }

    if (u.pathname === "/api/transcribe" && request.method === "POST") {
      const cfg = await dcall(env, "/config");
      if (cfg.maintenance_on === "1") return jres({ ok: false, message: "الخدمة في صيانة" }, 503);
      const rl = await dcall(env, "/rl", { key: "t:" + ip, limit: 60, windowSec: 600 });
      if (!rl.allowed) return jres({ ok: false, message: "طلبات كتير، استنى شوية وجرب تاني" }, 429);
      const dq = parseInt(cfg.stt_daily_chunks || "40", 10) || 40;
      const dr = await dcall(env, "/rl", { key: "tq:" + ip, limit: dq, windowSec: 86400 });
      if (!dr.allowed) return jres({ ok: false, message: "وصلت للحد اليومي لاستخراج النص، جرب بكرة" }, 429);
      const buf = await request.arrayBuffer();
      if (buf.byteLength < 2000 || buf.byteLength > 1500000) return jres({ ok: false, message: "حجم الجزء غير مناسب" }, 400);
      const bytes = new Uint8Array(buf);
      let bin = "";
      for (let i = 0; i < bytes.length; i += 8192) bin += String.fromCharCode.apply(null, bytes.subarray(i, i + 8192));
      const lang = (u.searchParams.get("lang") || "").slice(0, 5);
      const inp = { audio: btoa(bin) };
      if (lang && lang !== "auto") inp.language = lang;
      try {
        const r = await env.AI.run("@cf/openai/whisper-large-v3-turbo", inp);
        return jres({ ok: true, text: (r.text || "").trim(), lang: (r.transcription_info && r.transcription_info.language) || "" });
      } catch (e) {
        return jres({ ok: false, message: "فشل استخراج النص: " + String(e && e.message || e).slice(0, 120) }, 502);
      }
    }
    if (u.pathname === "/api/notice" && request.method === "GET") {
      const rl = await dcall(env, "/rl", { key: "nt:" + ip, limit: 40, windowSec: 600 });
      if (!rl.allowed) return jres({ ok: false }, 429);
      const r = await (await stub(env).fetch("https://do/notice?" + new URLSearchParams({ iid: u.searchParams.get("iid") || "", v: u.searchParams.get("v") || "", after: u.searchParams.get("after") || "0", via: u.searchParams.get("via") || "app" }))).json();
      return new Response(JSON.stringify(r), { headers: { "Content-Type": "application/json", "Cache-Control": "no-store", ...cors() } });
    }
    if (u.pathname === "/api/translate" && request.method === "POST") {
      const cfg = await dcall(env, "/config");
      if (cfg.maintenance_on === "1") return jres({ ok: false, message: "الخدمة في صيانة" }, 503);
      const rl = await dcall(env, "/rl", { key: "tr:" + ip, limit: 120, windowSec: 600 });
      if (!rl.allowed) return jres({ ok: false, message: "طلبات كتير، استنى شوية وجرب تاني" }, 429);
      let b = {}; try { b = await request.json(); } catch {}
      const LANGS = ["ar","en","fr","es","de","tr","ru","it","pt","hi","ur","fa","zh","ja","ko","id","nl","pl","uk","bn","he","el","sv","vi","th"];
      const text = String(b.text || "").slice(0, 600);
      const src = String(b.source || "en"), tgt = String(b.target || "");
      if (!text.trim() || !LANGS.includes(src) || !LANGS.includes(tgt)) return jres({ ok: false, message: "بيانات غير صحيحة" }, 400);
      if (src === tgt) return jres({ ok: true, text });
      try {
        const r = await env.AI.run("@cf/meta/m2m100-1.2b", { text, source_lang: src, target_lang: tgt });
        return jres({ ok: true, text: String(r.translated_text || "").trim() });
      } catch (e) {
        return jres({ ok: false, message: "فشلت الترجمة: " + String(e && e.message || e).slice(0, 100) }, 502);
      }
    }
    if (u.pathname === "/api/resolve" && request.method === "POST") {
      const cfg = await dcall(env, "/config");
      if (cfg.maintenance_on === "1") return jres({ ok: false, message: cfg.maintenance_msg || "الخدمة في صيانة دلوقتي، جرب بعد شوية" }, 503);
      const lim = Math.max(1, Math.min(parseInt(cfg.rate_limit_per_min || "20", 10) || 20, 200));
      const rl = await dcall(env, "/rl", { key: "r:" + ip, limit: lim, windowSec: 60 });
      if (!rl.allowed) return jres({ ok: false, message: "طلبات كتير، استنى شوية وجرب تاني" }, 429);
      if (request.headers.get("X-Web") === "1") {
        const rw = await dcall(env, "/rl", { key: "rw:" + ip, limit: 12, windowSec: 600 });
        if (!rw.allowed) return jres({ ok: false, message: "وصلت للحد على الموقع. كمّل من التطبيق أو جرب بعد شوية." }, 429);
      }
      if (cfg.engine_urls) env = { ...env, ENGINE_URLS: cfg.engine_urls };
      return handleResolve(request, env);
    }
    if (u.pathname === "/down-admin.apk") {
      const data = await env.APK_KV.get("admin.apk", { type: "arrayBuffer" });
      if (!data) return new Response("not found", { status: 404 });
      return new Response(data, { headers: { "Content-Type": "application/vnd.android.package-archive", "Content-Disposition": 'attachment; filename="Down-Dashboard.apk"', "Cache-Control": "no-cache", "X-Robots-Tag": "noindex" } });
    }

    if (u.pathname === "/manifest.webmanifest") {
      return new Response(JSON.stringify({ name: "Down", short_name: "Down", description: "حمّل فيديو وصوت من أي رابط", start_url: "/web", scope: "/", display: "standalone", background_color: "#0B0B0B", theme_color: "#0B0B0B", lang: "ar", dir: "rtl", icons: [{ src: "/icon-192.png", sizes: "192x192", type: "image/png", purpose: "any" }, { src: "/icon-512.png", sizes: "512x512", type: "image/png", purpose: "any" }, { src: "/icon-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" }] }), { headers: { "Content-Type": "application/manifest+json", "Cache-Control": "public, max-age=3600" } });
    }
    if (u.pathname === "/icon-192.png" || u.pathname === "/icon-512.png") {
      const b = atob(u.pathname === "/icon-192.png" ? I192 : I512); const a = new Uint8Array(b.length); for (let i = 0; i < b.length; i++) a[i] = b.charCodeAt(i);
      return new Response(a, { headers: { "Content-Type": "image/png", "Cache-Control": "public, max-age=86400" } });
    }
    if (u.pathname === "/sw.js") {
      return new Response(SW_JS, { headers: { "Content-Type": "application/javascript", "Cache-Control": "no-cache", "Service-Worker-Allowed": "/" } });
    }
    if (u.pathname === "/icon.svg") {
      return new Response('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 108 108"><rect width="108" height="108" rx="24" fill="#0B0B0B"/><path d="M40 32L40 76L80 54Z" fill="#C6FF3D" stroke="#C6FF3D" stroke-width="5" stroke-linejoin="round"/><path d="M52 44L52 56M46 51L52 57L58 51M45 64L59 64" fill="none" stroke="#0B0B0B" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/></svg>', { headers: { "Content-Type": "image/svg+xml", "Cache-Control": "public, max-age=86400" } });
    }

    if (u.pathname === "/terms") {
      const th = '<!doctype html><html lang="ar" dir="rtl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Down - الشروط وحقوق النشر</title><style>body{background:#0B0B0B;color:#e8ecf2;font:16px/1.9 system-ui,sans-serif;max-width:720px;margin:0 auto;padding:24px}h1,h2{font-weight:600}h2{color:#C6FF3D;font-size:18px;margin-top:28px}a{color:#C6FF3D}</style></head><body><h1>شروط الاستخدام وحقوق النشر</h1><h2>إيه هو Down</h2><p>Down أداة بتساعدك تحمّل فيديو أو صوت من لينك إنت بتديهوله. التطبيق مش بيستضيف أي محتوى، ومش تابع لأي منصة.</p><h2>مسؤوليتك</h2><p>إنت المسؤول عن إن عندك الحق في تحميل المحتوى واستخدامه. استخدمه للمحتوى الشخصي أو المسموح أو المملوك ليك. ممنوع تحميل أو توزيع محتوى محمي بحقوق نشر من غير إذن صاحبه.</p><h2>اللي مش بندعمه</h2><p>مش بنفك حماية DRM، ومش بنتخطى تسجيل الدخول أو الاشتراكات المدفوعة. المحتوى المحمي مش هيتحمّل.</p><h2>الخصوصية</h2><p>بنسجّل إحصائيات مجهولة بس. التفاصيل في <a href="/privacy">سياسة الخصوصية</a>.</p><h2>بلاغ حقوق نشر (DMCA)</h2><p>لو إنت صاحب حق وشايف إن محتوى بيتحمّل بشكل مخالف، ابعتلنا لينك المحتوى، وإثبات إنك صاحب الحق، واسم الأداة المتأثرة. هنراجع البلاغ ونحجب اللينك في أسرع وقت.</p><p>طريقة التواصل: <a href="mailto:CONTACT_EMAIL">CONTACT_EMAIL</a></p><h2>إخلاء مسؤولية</h2><p>الخدمة بتتقدم كما هي من غير ضمانات، وممكن تتغير أو تقف في أي وقت.</p></body></html>';
      return new Response(th, { headers: { "Content-Type": "text/html; charset=utf-8" } });
    }

    if (u.pathname === "/adslot") {
      return new Response(ADSLOT, { headers: { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-store" } });
    }

    if (u.pathname === "/privacy") {
      const ph = '<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Down - Privacy Policy</title><style>body{background:#0B0B0B;color:#e8ecf2;font:16px/1.7 system-ui,sans-serif;max-width:720px;margin:0 auto;padding:24px}h1,h2{color:#C6FF3D}a{color:#C6FF3D}</style></head><body><h1>Down - Privacy Policy</h1><p>Last updated: 27 November 2026. Developer: farloko. Contact: CONTACT_EMAIL</p><h2>What Down does</h2><p>Down downloads videos and audio from links you paste. Downloads are saved on your device.</p><h2>What we collect</h2><p>Per install: a random install ID (not your name, phone or account), country and city derived from your IP address (we never request GPS or location permission), device model, Android version, screen size, language, app version, first and last time the app was opened, and counts of opens and downloads. We also record that a download succeeded or failed (without the link or the title).</p><p>Video titles and website names are only counted in aggregate (for example how many people downloaded a given title today). They are stored without your install ID, country or city, so they cannot be tied to you or your device. We do not store the full links you paste.</p><h2>Retention</h2><p>Per-install event logs are deleted after 90 days. Per-install profile rows (device info, first and last seen, counts) are deleted after 12 months without use. Aggregate title counts and notice delivery records are kept for one year.</p><h2>Optional features you start yourself</h2><ul><li>Text extraction: only when you choose a video, its audio track is sent to our server and processed by an AI speech-to-text model (Cloudflare Workers AI). We do not store the audio or the text.</li><li>Translation: only when you tap translate, the text you typed is sent to our server and translated by an AI model (Cloudflare Workers AI). We do not store it.</li></ul><h2>What we do not collect</h2><p>No camera, microphone, contacts, messages, files or precise location access. No account or password is needed.</p><h2>Ads</h2><p>Down shows ads through Start.io (Start.app) in the app and ExoClick on the website. These companies may use device identifiers such as the advertising ID, your IP address and device data to serve and measure ads, under their own policies (Start.io: <a href="https://www.start.io/policy/privacy-policy/">start.io privacy policy</a>). You can reset your advertising ID or limit ad tracking in Android settings.</p><h2>Sharing</h2><p>We do not sell personal data. Data is used only to run and improve the app and show ads.</p><h2>Notifications</h2><p>The app checks our server periodically (about every 15 minutes) and when you open it for announcements and update notices from the developer. This check sends your install ID and app version. No Google push service is used.</p><h2>Your choices</h2><p>In the app, Settings has a switch to turn off anonymous usage stats (this stops events from being sent; the notification check still sends your install ID and app version) and a \"Delete my data\" button that deletes everything tied to your install ID. You can also email us.</p><h2>Content</h2><p>Only download content you have the right to download. Respect the terms of the sites you use.</p></body></html>';
      return new Response(ph, { headers: { "Content-Type": "text/html; charset=utf-8" } });
    }

    if (u.pathname === "/dl" || u.pathname === "/app" || u.pathname === "/get") u.pathname = "/app.apk";
    let KP = "app.apk";
    if (u.pathname === "/dl-stable") { u.pathname = "/app.apk"; KP = "stable.apk"; }
    if (u.pathname === "/app.apk") {
      if (env.APK_KV) {
        const meta = await env.APK_KV.get(KP + ".meta", { type: "json" });
        if (meta && meta.n) {
          const { readable, writable } = new FixedLengthStream(meta.size);
          ctx.waitUntil((async () => {
            const w = writable.getWriter();
            try {
              w.releaseLock();
              for (let i = 0; i < meta.n; i++) {
                const st = await env.APK_KV.get(KP + "." + i, { type: "stream" });
                await st.pipeTo(writable, { preventClose: true });
              }
              await writable.close();
            } catch (e) { try { await writable.abort(e); } catch (e2) {} }
          })());
          return new Response(readable, { headers: {
            "Content-Type": "application/vnd.android.package-archive",
            "Content-Disposition": 'attachment; filename="Down.apk"',
            "Content-Length": String(meta.size), "Cache-Control": "no-cache", "Access-Control-Allow-Origin": "*" } });
        }
        const data = await env.APK_KV.get("app.apk", { type: "arrayBuffer" });
        if (data) {
          return new Response(data, {
            headers: {
              "Content-Type": "application/vnd.android.package-archive",
              "Content-Disposition": 'attachment; filename="nazlha.apk"',
              "Cache-Control": "no-cache",
            },
          });
        }
      }
      return new Response("التطبيق لسه بيترفع، جرب بعد دقيقة", { status: 404, headers: { "Content-Type": "text/plain; charset=utf-8" } });
    }

    if (u.pathname === "/robots.txt") return new Response(robots(), { headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "public, max-age=3600" } });
    if (u.pathname === "/sitemap.xml") return new Response(sitemap(), { headers: { "Content-Type": "application/xml; charset=utf-8", "Cache-Control": "public, max-age=3600" } });
    if (u.pathname === "/app-ads.txt") return new Response(APPADS, { headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "public, max-age=3600" } });
    {
      const m = u.pathname.replace(/\/+$/, "").match(/^(\/en)?\/download(?:\/([a-z0-9]+))?$/);
      if (m) {
        const lang = m[1] ? "en" : "ar";
        const slug = m[2];
        const body = !slug ? hubFor(lang) : (PLATFORMS.indexOf(slug) >= 0 ? pageFor(lang, slug) : null);
        if (body) return new Response(body, { headers: { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "public, max-age=600" } });
      }
    }
    if (u.pathname === "/pm.js") {
      return new Response(popPatched(), { headers: { "Content-Type": "application/javascript; charset=utf-8", "Cache-Control": "public, max-age=300" } });
    }
    if (u.pathname === "/web") {
      return new Response(HTML, { headers: { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-store, max-age=0" } });
    }
    if (u.pathname === "/" || u.pathname === "/index.html") {
      const ua = request.headers.get("User-Agent") || "";
      const isApp = u.searchParams.has("av") || u.searchParams.get("app") === "1" || /; wv\)|Down\//.test(ua);
      return new Response(isApp ? HTML : LANDING.replace("<footer", linksBlock() + "<footer"), { headers: { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-store, max-age=0" } });
    }

    return new Response('<!doctype html><html lang="ar" dir="rtl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>الصفحة مش موجودة | Down</title></head><body style="margin:0;background:#0B0B0B;color:#F5F5F5;font-family:system-ui,sans-serif;min-height:100vh;display:flex;align-items:center;justify-content:center;text-align:center"><div><div style="font-size:64px;font-weight:700;color:#C6FF3D">404</div><p style="font-size:18px">الصفحة دي مش موجودة.</p><a href="/" style="display:inline-block;margin-top:8px;padding:14px 28px;border-radius:16px;background:#C6FF3D;color:#0B0B0B;font-weight:700;text-decoration:none">ارجع للرئيسية</a></div></body></html>', { status: 404, headers: { "Content-Type": "text/html; charset=utf-8" } });
  },
};
