import { DurableObject } from "cloudflare:workers";

const DAY = 86400000;
const CONFIG_KEYS = [
  "announcement_on", "announcement", "maintenance_on", "maintenance_msg",
  "default_mode", "default_quality", "min_app_version", "update_msg",
  "engine_urls", "footer_text", "rate_limit_per_min", "ads_on", "startio_app_id", "ads_test", "banner_on", "interstitial_every",
  "exo_bar_on", "kill_backup", "exo_every", "site_ads_on", "br_sheet", "vault_on", "site_pop_on", "site_int_every", "w_bottom_on", "w_entry_on", "w_done_on", "w_ticker_on", "w_ticker_text", "w_ticker_url", "site_slot1_on", "site_net", "app_net_adsterra", "app_net_exo", "slot2_on", "lib_on", "stt_daily_chunks", "motd_on", "motd", "featured_on", "featured_text", "featured_url", "latest_ver", "open_ad_on", "open_ad_gap", "auto_update_push",
];

export class Stats extends DurableObject {
  constructor(ctx, env) {
    super(ctx, env);
    this.sql = ctx.storage.sql;
    this.rl = new Map();
    ctx.blockConcurrencyWhile(async () => {
      this.sql.exec(`CREATE TABLE IF NOT EXISTS events (
        ts INTEGER, iid TEXT, type TEXT, platform TEXT, appv TEXT, country TEXT, os TEXT,
        host TEXT, mode TEXT, ok INTEGER, src TEXT, err TEXT)`);
      this.sql.exec(`CREATE INDEX IF NOT EXISTS ev_ts ON events(ts)`);
      this.sql.exec(`CREATE TABLE IF NOT EXISTS installs (
        iid TEXT PRIMARY KEY, first_ts INTEGER, last_ts INTEGER, platform TEXT, appv TEXT,
        country TEXT, os TEXT, opens INTEGER DEFAULT 0, downloads INTEGER DEFAULT 0)`);
      this.sql.exec(`CREATE TABLE IF NOT EXISTS config (k TEXT PRIMARY KEY, v TEXT)`);
      try { this.sql.exec(`ALTER TABLE events ADD COLUMN title TEXT`); } catch (e) {}
      try { this.sql.exec(`ALTER TABLE events ADD COLUMN city TEXT`); } catch (e) {}
      try { this.sql.exec(`ALTER TABLE installs ADD COLUMN city TEXT`); } catch (e) {}
      for (const c of ["model", "osv", "screen", "lang"]) { try { this.sql.exec(`ALTER TABLE installs ADD COLUMN ${c} TEXT`); } catch (e) {} }
      this.sql.exec(`CREATE INDEX IF NOT EXISTS ev_iid ON events(iid, ts)`);
      this.sql.exec(`CREATE TABLE IF NOT EXISTS broadcasts (id INTEGER PRIMARY KEY AUTOINCREMENT, ts INTEGER, title TEXT, body TEXT, link TEXT, kind TEXT, below TEXT)`);
      for (const c of ["above", "iid"]) { try { this.sql.exec(`ALTER TABLE broadcasts ADD COLUMN ${c} TEXT`); } catch (e) {} }
      this.sql.exec(`CREATE TABLE IF NOT EXISTS title_counts (day TEXT, host TEXT, title TEXT, n INTEGER, PRIMARY KEY (day, host, title))`);
      this.sql.exec(`CREATE TABLE IF NOT EXISTS notice_seen (bid INTEGER, iid TEXT, via TEXT, ts INTEGER, PRIMARY KEY (bid, iid, via))`);
      try {
        const old = this.q(`SELECT rowid r, ts, host, title FROM events WHERE title<>'' AND title IS NOT NULL`);
        for (const r of old) { this.incTitleDay(r.host, r.title, new Date(r.ts).toISOString().slice(0, 10)); this.sql.exec(`UPDATE events SET title='' WHERE rowid=?`, r.r); }
      } catch (e) {}
    });
  }

  q(query, ...b) { return this.sql.exec(query, ...b).toArray(); }

  async fetch(request) {
    const u = new URL(request.url);
    const body = request.method === "POST" ? await request.json().catch(() => ({})) : {};
    if (u.pathname === "/event") return this.json(this.event(body));
    if (u.pathname === "/stats") return this.json(this.stats(parseInt(u.searchParams.get("days") || "30", 10)));
    if (u.pathname === "/devices") return this.json(this.devices(String(u.searchParams.get("q") || ""), parseInt(u.searchParams.get("limit") || "200", 10)));
    if (u.pathname === "/device") return this.json(this.device(String(u.searchParams.get("iid") || "")));
    if (u.pathname === "/purge") { const iid = String(body.iid || ""); if (!/^[A-Za-z0-9-]{8,40}$/.test(iid) && !/^test-%$/.test(iid)) return this.json({ ok: false }); const like = iid === "test-%"; const n = like ? this.q(`SELECT COUNT(*) c FROM installs WHERE iid LIKE 'test-%'`)[0].c : this.q(`SELECT COUNT(*) c FROM installs WHERE iid=?`, iid)[0].c; if (like) { this.sql.exec(`DELETE FROM events WHERE iid LIKE 'test-%'`); this.sql.exec(`DELETE FROM installs WHERE iid LIKE 'test-%'`); } else { this.sql.exec(`DELETE FROM events WHERE iid=?`, iid); this.sql.exec(`DELETE FROM installs WHERE iid=?`, iid); } return this.json({ ok: true, deleted: n }); }
    if (u.pathname === "/delete-me") return this.json(this.deleteMe(body.iid));
    if (u.pathname === "/audit") return this.json(this.audit());
    if (u.pathname === "/bc-send") return this.json(this.bcSend(body));
    if (u.pathname === "/bc-list") return this.json(this.bcList());
    if (u.pathname === "/bc-reach") return this.json(this.bcReach(String(u.searchParams.get("below") || ""), String(u.searchParams.get("above") || ""), String(u.searchParams.get("iid") || ""), true));
    if (u.pathname === "/notice") return this.json(this.notice(u.searchParams));
    if (u.pathname === "/config") return this.json(this.getConfig());
    if (u.pathname === "/config-set") return this.json(this.setConfig(body));
    if (u.pathname === "/rl") return this.json(this.rateLimit(String(body.key || ""), parseInt(body.limit || "20", 10), parseInt(body.windowSec || "60", 10)));
    return new Response("nf", { status: 404 });
  }

  vless(a, b) { const x = String(a || "0").split(".").map(n => parseInt(n, 10) || 0), y = String(b || "0").split(".").map(n => parseInt(n, 10) || 0); for (let i = 0; i < 3; i++) { if ((x[i] || 0) !== (y[i] || 0)) return (x[i] || 0) < (y[i] || 0); } return false; }
  audit() {
    const one = (q, ...b) => this.q(q, ...b)[0];
    return {
      events_total: one(`SELECT COUNT(*) c FROM events`).c,
      events_oldest: one(`SELECT MIN(ts) m FROM events`).m,
      events_with_title: one(`SELECT COUNT(*) c FROM events WHERE title<>'' AND title IS NOT NULL`).c,
      events_with_title_and_iid: one(`SELECT COUNT(*) c FROM events WHERE title<>'' AND title IS NOT NULL AND iid<>''`).c,
      installs_with_titled_events: one(`SELECT COUNT(DISTINCT iid) c FROM events WHERE title<>'' AND title IS NOT NULL`).c,
      installs_total: one(`SELECT COUNT(*) c FROM installs`).c,
      installs_oldest_first: one(`SELECT MIN(first_ts) m FROM installs`).m,
      title_counts_rows: one(`SELECT COUNT(*) c FROM title_counts`).c,
      notice_seen_rows: one(`SELECT COUNT(*) c FROM notice_seen`).c,
    };
  }
  incTitleDay(host, t, day) {
    const h = String(host || "").slice(0, 40).toLowerCase().replace(/[^a-z0-9.\-]/g, "");
    const title = String(t || "").replace(/https?:\/\/\S+/g, "").trim().slice(0, 120);
    if (!title) return;
    this.sql.exec(`INSERT INTO title_counts (day,host,title,n) VALUES (?,?,?,1) ON CONFLICT(day,host,title) DO UPDATE SET n=n+1`, day, h, title);
  }
  purge() {
    const now = Date.now();
    const last = this.q(`SELECT v FROM config WHERE k='last_purge'`)[0];
    if (last && now - parseInt(last.v, 10) < DAY) return;
    this.sql.exec(`INSERT INTO config (k,v) VALUES ('last_purge',?) ON CONFLICT(k) DO UPDATE SET v=excluded.v`, String(now));
    this.sql.exec(`DELETE FROM events WHERE ts < ?`, now - 90 * DAY);
    const stale = this.q(`SELECT iid FROM installs WHERE last_ts < ?`, now - 365 * DAY);
    for (const r of stale) { this.sql.exec(`DELETE FROM events WHERE iid=?`, r.iid); this.sql.exec(`DELETE FROM installs WHERE iid=?`, r.iid); }
    this.sql.exec(`DELETE FROM notice_seen WHERE ts < ?`, now - 365 * DAY);
    this.sql.exec(`DELETE FROM title_counts WHERE day < ?`, new Date(now - 365 * DAY).toISOString().slice(0, 10));
  }
  deleteMe(iid) {
    iid = String(iid || "");
    if (!/^[A-Za-z0-9-]{8,40}$/.test(iid)) return { ok: false };
    this.sql.exec(`DELETE FROM events WHERE iid=?`, iid); this.sql.exec(`DELETE FROM installs WHERE iid=?`, iid); this.sql.exec(`DELETE FROM notice_seen WHERE iid=?`, iid);
    return { ok: true };
  }
  incTitle(host, t) {
    const h = String(host || "").slice(0, 40).toLowerCase().replace(/[^a-z0-9.\-]/g, "");
    const title = String(t || "").replace(/https?:\/\/\S+/g, "").trim().slice(0, 120);
    if (!title) return;
    const day = new Date().toISOString().slice(0, 10);
    this.sql.exec(`INSERT INTO title_counts (day,host,title,n) VALUES (?,?,?,1) ON CONFLICT(day,host,title) DO UPDATE SET n=n+1`, day, h, title);
    if (Math.random() < 0.01) this.sql.exec(`DELETE FROM title_counts WHERE day < ?`, new Date(Date.now() - 365 * DAY).toISOString().slice(0, 10));
  }
  bcTargets(below, above, iid) {
    let rows;
    if (iid) rows = this.q(`SELECT iid, appv, model, last_ts FROM installs WHERE iid=?`, iid);
    else rows = this.q(`SELECT iid, appv, model, last_ts FROM installs WHERE platform='app' AND last_ts>=?`, Date.now() - 60 * DAY);
    return rows.filter(r => (!below || this.vless(r.appv, below)) && (!above || !this.vless(r.appv, above)));
  }
  bcReach(below, above, iid, withIds) {
    const t = this.bcTargets(below, above, iid);
    if (!withIds) return t.length;
    return { reach: t.length, ids: t.slice(0, 10).map(r => ({ iid: r.iid, appv: r.appv, model: r.model, last: r.last_ts })) };
  }
  bcSend(b) {
    const title = String(b.title || "").trim().slice(0, 80), body = String(b.body || "").trim().slice(0, 400);
    const kind = b.kind === "update" ? "update" : "info";
    let link = String(b.link || "").trim().slice(0, 300);
    if (kind === "update") link = "https://getdown.pages.dev/dl";
    else if (link && !/^https:[/][/][^ ]+$/.test(link)) return { ok: false, message: "الرابط لازم يبدأ بـ https" };
    const vre = /^[0-9]+(\.[0-9]+){0,2}$/;
    const below = vre.test(String(b.below || "")) ? String(b.below) : "";
    const above = vre.test(String(b.above || "")) ? String(b.above) : "";
    const iid = /^[A-Za-z0-9-]{8,40}$/.test(String(b.iid || "")) ? String(b.iid) : "";
    if (!title || !body) return { ok: false, message: "العنوان والنص مطلوبين" };
    const reach = this.bcReach(below, above, iid, false);
    if (iid && reach !== 1) return { ok: false, message: "الجهاز ده مش موجود" };
    if (!iid && b.expect !== undefined && Number(b.expect) !== reach) return { ok: false, message: "عدد المستلمين اتغيّر، راجع وأكّد تاني" };
    this.sql.exec(`INSERT INTO broadcasts (ts,title,body,link,kind,below,above,iid) VALUES (?,?,?,?,?,?,?,?)`, Date.now(), title, body, link, kind, below, above, iid);
    const id = this.q(`SELECT MAX(id) m FROM broadcasts`)[0].m;
    return { ok: true, id, reach };
  }
  bcList() {
    const rows = this.q(`SELECT id, ts, title, kind, below, above, iid FROM broadcasts ORDER BY id DESC LIMIT 30`);
    for (const r of rows) {
      r.in_app = this.q(`SELECT COUNT(*) c FROM notice_seen WHERE bid=? AND via='app'`, r.id)[0].c;
      r.pushed = this.q(`SELECT COUNT(*) c FROM notice_seen WHERE bid=? AND via='bg'`, r.id)[0].c;
      r.reach = this.bcReach(r.below, r.above, r.iid, false);
    }
    return rows;
  }
  notice(sp) {
    const iid = String(sp.get("iid") || "").slice(0, 40);
    if (!/^[A-Za-z0-9-]{8,40}$/.test(iid)) return { ok: false };
    const v = String(sp.get("v") || ""), after = parseInt(sp.get("after") || "0", 10) || 0;
    const via = sp.get("via") === "bg" ? "bg" : "app";
    const rows = this.q(`SELECT id,title,body,link,kind,below,above,iid FROM broadcasts WHERE id>? ORDER BY id DESC LIMIT 10`, after);
    const m = rows.find(r => (!r.iid || r.iid === iid) && (!r.below || this.vless(v, r.below)) && (!r.above || !this.vless(v, r.above)));
    if (!m) return { ok: true, none: true };
    this.sql.exec(`INSERT OR IGNORE INTO notice_seen (bid,iid,via,ts) VALUES (?,?,?,?)`, m.id, iid, via, Date.now());
    return { ok: true, id: m.id, title: m.title, body: m.body, link: m.link, kind: m.kind };
  }

  json(o) { return new Response(JSON.stringify(o), { headers: { "Content-Type": "application/json" } }); }

  rateLimit(key, limit, windowSec) {
    const now = Date.now();
    let e = this.rl.get(key);
    if (!e || now - e.t > windowSec * 1000) e = { t: now, n: 0 };
    e.n++;
    this.rl.set(key, e);
    if (this.rl.size > 5000) { for (const [k, v] of this.rl) if (now - v.t > windowSec * 1000) this.rl.delete(k); }
    return { allowed: e.n <= limit, n: e.n };
  }

  event(b) {
    const now = Date.now();
    if (b.type === "title") { this.incTitle(b.host, b.title); return { ok: true }; }
    const iid = String(b.iid || "").slice(0, 40);
    if (!/^[A-Za-z0-9-]{8,40}$/.test(iid)) return { ok: false };
    if (b.type === "dl" && b.ok && b.title) this.incTitle(b.host, b.title);
    if (b.type === "ad") {
      const aerr = String(b.err || "").slice(0, 120).replace(/https?:\/\/\S+/g, "");
      this.sql.exec(`INSERT INTO events (ts,iid,type,platform,appv,country,os,host,mode,ok,src,err,title,city) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?)`, now, iid, "ad", "app", String(b.appv || "").slice(0, 12).replace(/[^0-9a-zA-Z.\-]/g, ""), String(b.country || "??").slice(0, 2).toUpperCase(), "android", "", "video", 1, "manual", aerr, "", String(b.city || "").slice(0, 60));
      return { ok: true };
    }
    if (b.type === "feat") {
      const fn = String(b.host || "").slice(0, 32).toLowerCase().replace(/[^a-z0-9_.\-]/g, "");
      if (!fn) return { ok: false };
      this.sql.exec(`INSERT INTO events (ts,iid,type,platform,appv,country,os,host,mode,ok,src,err,title,city) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?)`, now, iid, "feat", b.platform === "app" ? "app" : "web", String(b.appv || "").slice(0, 12).replace(/[^0-9a-zA-Z.\-]/g, ""), String(b.country || "??").slice(0, 2).toUpperCase(), "android", fn, "video", 1, "manual", "", "", String(b.city || "").slice(0, 60));
      this.sql.exec(`UPDATE installs SET last_ts=? WHERE iid=?`, now, iid);
      return { ok: true };
    }
    const type = b.type === "dl" ? "dl" : "open";
    const platform = b.platform === "app" ? "app" : "web";
    const appv = String(b.appv || "").slice(0, 12).replace(/[^0-9a-zA-Z.\-]/g, "");
    const country = String(b.country || "??").slice(0, 2).toUpperCase();
    const os = ["android", "ios", "windows", "mac", "linux"].includes(b.os) ? b.os : "other";
    const host = String(b.host || "").slice(0, 40).toLowerCase().replace(/[^a-z0-9.\-]/g, "");
    const mode = b.mode === "audio" ? "audio" : "video";
    const ok = b.ok ? 1 : 0;
    const src = b.src === "share" ? "share" : "manual";
    const err = String(b.err || "").slice(0, 80).replace(/https?:\/\/\S+/g, "");
    const title = "";
    const city = String(b.city || "").slice(0, 60);
    const model = String(b.model || "").replace(/[^A-Za-z0-9 ._+\-]/g, "").slice(0, 40);
    const osv = String(b.osv || "").replace(/[^0-9.]/g, "").slice(0, 12);
    const screen = /^[0-9]{3,5}x[0-9]{3,5}$/.test(String(b.screen || "")) ? String(b.screen) : "";
    const lang = String(b.lang || "").replace(/[^A-Za-z\-]/g, "").slice(0, 12);
    this.sql.exec(`INSERT INTO events (ts,iid,type,platform,appv,country,os,host,mode,ok,src,err,title,city) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?)`,
      now, iid, type, platform, appv, country, os, type === "dl" ? host : "", mode, ok, src, err, title, city);
    this.sql.exec(`INSERT INTO installs (iid, first_ts, last_ts, platform, appv, country, os, opens, downloads, city, model, osv, screen, lang)
      VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?)
      ON CONFLICT(iid) DO UPDATE SET last_ts=excluded.last_ts, platform=excluded.platform, appv=excluded.appv,
        country=excluded.country, os=excluded.os, city=excluded.city, model=COALESCE(NULLIF(excluded.model,''),model), osv=COALESCE(NULLIF(excluded.osv,''),osv), screen=COALESCE(NULLIF(excluded.screen,''),screen), lang=COALESCE(NULLIF(excluded.lang,''),lang),
        opens=opens+?, downloads=downloads+?`,
      iid, now, now, platform, appv, country, os, type === "open" ? 1 : 0, type === "dl" && ok ? 1 : 0, city, model, osv, screen, lang,
      type === "open" ? 1 : 0, type === "dl" && ok ? 1 : 0);
    this.purge();
    return { ok: true };
  }

  stats(days) {
    days = Math.max(1, Math.min(days || 30, 120));
    const now = Date.now();
    const since = now - days * DAY;
    const one = (qq, ...b) => (this.q(qq, ...b)[0] || {});
    const totals = {
      installs: one(`SELECT COUNT(*) c FROM installs`).c,
      new_in_period: one(`SELECT COUNT(*) c FROM installs WHERE first_ts>=?`, since).c,
      dau: one(`SELECT COUNT(*) c FROM installs WHERE last_ts>=?`, now - DAY).c,
      wau: one(`SELECT COUNT(*) c FROM installs WHERE last_ts>=?`, now - 7 * DAY).c,
      mau: one(`SELECT COUNT(*) c FROM installs WHERE last_ts>=?`, now - 30 * DAY).c,
      dl_ok: one(`SELECT COUNT(*) c FROM events WHERE type='dl' AND ok=1 AND ts>=?`, since).c,
      dl_fail: one(`SELECT COUNT(*) c FROM events WHERE type='dl' AND ok=0 AND ts>=?`, since).c,
      returning: one(`SELECT COUNT(*) c FROM installs WHERE last_ts>=? AND first_ts<?`, since, since).c,
      active_period: one(`SELECT COUNT(*) c FROM installs WHERE last_ts>=?`, since).c,
      dl_all_time: one(`SELECT COALESCE(SUM(downloads),0) c FROM installs`).c,
    };
    const dayRows = this.q(`SELECT CAST(ts/${DAY} AS INTEGER) d,
        COUNT(DISTINCT iid) users,
        SUM(CASE WHEN type='dl' AND ok=1 THEN 1 ELSE 0 END) dl_ok,
        SUM(CASE WHEN type='dl' AND ok=0 THEN 1 ELSE 0 END) dl_fail
      FROM events WHERE ts>=? GROUP BY d ORDER BY d`, since);
    const newRows = this.q(`SELECT CAST(first_ts/${DAY} AS INTEGER) d, COUNT(*) n FROM installs WHERE first_ts>=? GROUP BY d`, since);
    const newMap = {}; for (const r of newRows) newMap[r.d] = r.n;
    const series = [];
    const dMap = {}; for (const r of dayRows) dMap[r.d] = r;
    const today = Math.floor(now / DAY);
    for (let d = today - days + 1; d <= today; d++) {
      const r = dMap[d] || {};
      series.push({ day: new Date(d * DAY).toISOString().slice(0, 10), users: r.users || 0, dl_ok: r.dl_ok || 0, dl_fail: r.dl_fail || 0, new: newMap[d] || 0 });
    }
    const group = (col, table, where, n = 15, ...b) => this.q(`SELECT ${col} k, COUNT(*) c FROM ${table} ${where} GROUP BY ${col} ORDER BY c DESC LIMIT ${n}`, ...b);
    return {
      days, totals, series,
      countries: group("country", "installs", "WHERE last_ts>=?", 20, since),
      platforms: group("platform", "installs", "WHERE last_ts>=?", 5, since),
      versions: group("COALESCE(NULLIF(appv,''),'web')", "installs", "WHERE last_ts>=?", 10, since),
      os: group("os", "installs", "WHERE last_ts>=?", 6, since),
      hosts: group("host", "events", "WHERE type='dl' AND ok=1 AND ts>=? AND host<>''", 15, since),
      fail_hosts: group("host", "events", "WHERE type='dl' AND ok=0 AND ts>=? AND host<>''", 15, since),
      titles: this.q(`SELECT title k, SUM(n) c FROM (SELECT title, 1 n FROM events WHERE type='dl' AND ok=1 AND ts>=? AND title<>'' UNION ALL SELECT title, n FROM title_counts WHERE day>=?) GROUP BY title ORDER BY c DESC LIMIT 15`, since, new Date(since).toISOString().slice(0, 10)),
      models: group("COALESCE(NULLIF(model,''),'?')", "installs", "WHERE last_ts>=?", 60, since),
      features: group("host", "events", "WHERE type='feat' AND ts>=?", 40, since),
      feat_users: this.q(`SELECT host k, COUNT(DISTINCT iid) c FROM events WHERE type='feat' AND ts>=? GROUP BY host ORDER BY c DESC LIMIT 40`, since),
      modes: group("mode", "events", "WHERE type='dl' AND ok=1 AND ts>=?", 3, since),
      sources: group("src", "events", "WHERE type='dl' AND ts>=?", 3, since),
      errors: this.q(`SELECT ts, host, err, appv, platform FROM events WHERE type='dl' AND ok=0 ORDER BY ts DESC LIMIT 25`),
    };
  }

  devices(q, limit) {
    limit = Math.max(1, Math.min(limit || 200, 500));
    const like = "%" + q.replace(/[%_]/g, "") + "%";
    return this.q(`SELECT iid, platform, appv, country, city, os, model, osv, screen, lang, first_ts, last_ts, opens, downloads,
        (SELECT COUNT(*) FROM events e WHERE e.iid=installs.iid AND e.type='dl' AND e.ok=0) fails
      FROM installs WHERE (?='%%' OR iid LIKE ? OR country LIKE ? OR city LIKE ? OR model LIKE ?) ORDER BY last_ts DESC LIMIT ${limit}`, like, like, like, like, like);
  }

  device(iid) {
    const info = this.q(`SELECT iid, platform, appv, country, city, os, model, osv, screen, lang, first_ts, last_ts, opens, downloads FROM installs WHERE iid=?`, iid)[0] || null;
    const events = this.q(`SELECT ts, type, host, '' title, mode, ok, src, err, appv, country, city FROM events WHERE iid=? ORDER BY ts DESC LIMIT 300`, iid);
    return { info, events };
  }

  getConfig() {
    const o = {};
    for (const r of this.q(`SELECT k, v FROM config`)) o[r.k] = r.v;
    return o;
  }

  setConfig(b) {
    let autoMsg = null;
    if ("latest_ver" in b) {
      const nv = String(b.latest_ver == null ? "" : b.latest_ver).trim();
      const cur = this.getConfig();
      if (/^[0-9]+(\.[0-9]+){0,2}$/.test(nv) && nv !== (cur.latest_ver || "") && (("auto_update_push" in b ? String(b.auto_update_push) : (cur.auto_update_push || "")) !== "0")) {
        autoMsg = this.bcSend({ kind: "update", title: "Down " + nv + " نزلت", body: "في نسخة جديدة من Down. اضغط عشان تحدّث.", below: nv });
      }
    }
    for (const k of CONFIG_KEYS) {
      if (!(k in b)) continue;
      const v = String(b[k] == null ? "" : b[k]).slice(0, 600);
      if (v === "") this.sql.exec(`DELETE FROM config WHERE k=?`, k);
      else this.sql.exec(`INSERT INTO config (k,v) VALUES (?,?) ON CONFLICT(k) DO UPDATE SET v=excluded.v`, k, v);
    }
    const out = this.getConfig(); if (autoMsg) out._auto = autoMsg; return out;
  }
}
