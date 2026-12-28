"use strict";

/**
 * The company's latest Instagram posts, for the marketing site.
 *
 * Uses the "Instagram API with Instagram Login" for our own professional
 * account. INSTAGRAM_ACCESS_TOKEN is the long-lived token from the Meta app
 * dashboard. It dies after 60 days unless renewed, so it is renewed weekly and
 * the renewed copy is kept, encrypted, in the database.
 *
 * The token never leaves this file: it is not logged and not sent to visitors.
 */

const crypto = require("crypto");
const fs = require("fs");
const path = require("path");
const { query } = require("./db");

const API = "https://graph.instagram.com";
const FIELDS = "id,caption,media_type,media_url,thumbnail_url,permalink,timestamp";
const FETCH_LIMIT = 12;
const TIMEOUT_MS = 15000;

const HOUR = 60 * 60 * 1000;
const RENEW_AFTER_MS = 7 * 24 * HOUR;
const FRESH_FOR_MS = HOUR;
/* Picture addresses from Instagram stop working after a while, so an old list
   is only a short-term stand-in when Instagram cannot be reached. */
const USABLE_FOR_MS = 12 * HOUR;
/* After a failure, leave Instagram alone for a bit. */
const RETRY_AFTER_MS = 5 * 60 * 1000;

const MIGRATION = path.join(__dirname, "..", "migrations", "016_create_instagram_token.sql");

const seedToken = () => (process.env.INSTAGRAM_ACCESS_TOKEN || "").trim();
const isConfigured = () => Boolean(seedToken());
const fingerprint = (token) => crypto.createHash("sha256").update(token).digest("hex");
const key = () => crypto.createHash("sha256").update(`instagram:${process.env.JWT_SECRET}`).digest();

function encrypt(text) {
  const iv = crypto.randomBytes(12);
  const cipher = crypto.createCipheriv("aes-256-gcm", key(), iv);
  const body = Buffer.concat([cipher.update(text, "utf8"), cipher.final()]);
  return Buffer.concat([iv, cipher.getAuthTag(), body]).toString("base64");
}

function decrypt(stored) {
  const raw = Buffer.from(stored, "base64");
  const decipher = crypto.createDecipheriv("aes-256-gcm", key(), raw.subarray(0, 12));
  decipher.setAuthTag(raw.subarray(12, 28));
  return Buffer.concat([decipher.update(raw.subarray(28)), decipher.final()]).toString("utf8");
}

/** GET from Instagram. Errors carry Meta's message, never the address (it holds the token). */
async function get(pathname, params) {
  let response;
  try {
    response = await fetch(`${API}${pathname}?${new URLSearchParams(params)}`, {
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
  } catch (err) {
    throw new Error(`Could not reach Instagram (${err.name}).`);
  }
  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(`Instagram answered ${response.status}: ${data.error?.message || "no reason given"}`);
  }
  return data;
}

/** The renewed token if it came from the current environment value, else that value. */
async function currentToken() {
  const seed = seedToken();
  try {
    const { rows } = await query("SELECT seed, token, renewed_at FROM instagram_token WHERE id = 1");
    if (rows[0]?.seed === fingerprint(seed)) {
      return { token: decrypt(rows[0].token), renewedAt: new Date(rows[0].renewed_at).getTime() };
    }
  } catch (err) {
    console.error("Could not read the stored Instagram token:", err.code || "", err.message);
  }
  return { token: seed, renewedAt: 0 };
}

async function store(token, renewedAt) {
  await query(
    `INSERT INTO instagram_token (id, seed, token, renewed_at) VALUES (1, $1, $2, $3)
     ON CONFLICT (id) DO UPDATE SET seed = EXCLUDED.seed, token = EXCLUDED.token, renewed_at = EXCLUDED.renewed_at`,
    [fingerprint(seedToken()), encrypt(token), renewedAt],
  );
}

/** Renews the token when a week has passed. Instagram refuses ones under a day old. */
async function renewIfDue() {
  if (!isConfigured()) return false;
  const { token, renewedAt } = await currentToken();
  if (Date.now() - renewedAt < RENEW_AFTER_MS) return false;
  const data = await get("/refresh_access_token", { grant_type: "ig_refresh_token", access_token: token });
  if (!data.access_token) throw new Error("Instagram sent no renewed token.");
  await store(data.access_token, new Date());
  return true;
}

function toPost(item) {
  const isVideo = item.media_type === "VIDEO";
  // Instagram leaves media_url out of videos with licensed music.
  const image = isVideo ? item.thumbnail_url : item.media_url;
  if (!image || !item.permalink) return null;
  return {
    id: item.id,
    image,
    isVideo,
    caption: (item.caption || "").split("\n")[0].trim().slice(0, 140),
    permalink: item.permalink,
    postedAt: item.timestamp,
  };
}

let cache = { posts: [], at: 0 };
let retryAt = 0;
let loading = null;

async function load() {
  const { token } = await currentToken();
  const data = await get("/me/media", { fields: FIELDS, limit: FETCH_LIMIT, access_token: token });
  cache = { posts: (data.data || []).map(toPost).filter(Boolean), at: Date.now() };
}

/** Latest posts, newest first. Empty when not connected or not reachable. */
async function latestPosts() {
  if (!isConfigured()) return [];
  if (Date.now() - cache.at > FRESH_FOR_MS && Date.now() > retryAt) {
    // Visitors arriving together share one request.
    loading ??= load()
      .catch((err) => {
        retryAt = Date.now() + RETRY_AFTER_MS;
        console.error("Could not load Instagram posts:", err.message);
      })
      .finally(() => {
        loading = null;
      });
    await loading;
  }
  return Date.now() - cache.at < USABLE_FOR_MS ? cache.posts : [];
}

async function keepConnected() {
  try {
    if (await renewIfDue()) console.log("Instagram token renewed.");
  } catch (err) {
    console.error("Could not renew the Instagram token:", err.message);
  }
}

/** Also runs at start-up: the free host sleeps, so a timer alone might never fire. */
async function startInstagram() {
  if (!isConfigured()) return;
  try {
    await query(fs.readFileSync(MIGRATION, "utf8"));
  } catch (err) {
    console.error("Could not prepare the Instagram table:", err.code || "", err.message);
  }
  await keepConnected();
  setInterval(keepConnected, 12 * HOUR).unref();
}

module.exports = { latestPosts, renewIfDue, startInstagram };
