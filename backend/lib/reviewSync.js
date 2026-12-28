"use strict";

/**
 * Copies the Google listing's reviews into the `reviews` table, on demand from
 * the CRM and automatically in the background.
 *
 * New reviews arrive as 'pending' and stay off the website until a super admin
 * approves them. A sync never changes that choice for a review already stored.
 */

const fs = require("fs");
const path = require("path");
const { query } = require("./db");
const { fetchReviews, isConfigured, missingConfig } = require("./googleReviews");

const CHECK_EVERY_MS = 60 * 60 * 1000;
const STALE_AFTER_MS = 12 * 60 * 60 * 1000;

/**
 * SQL: is this row still on Google? Every review seen in one sync gets the same
 * synced_at, so an older stamp means the customer has since deleted it. Rows
 * typed in by hand always count.
 */
const STILL_PUBLISHED = `(source <> 'google'
  OR synced_at = (SELECT MAX(synced_at) FROM reviews WHERE source = 'google'))`;

const REPLY_MIGRATION = path.join(__dirname, "..", "migrations", "015_add_review_replies.sql");

/**
 * Adds the reply columns when they are missing, so a deploy needs no manual
 * step on the live database. Only this migration: the live database has no
 * record of the older ones, and some of those cannot safely run twice.
 */
async function ensureReplyColumns() {
  const { rows } = await query(
    `SELECT COUNT(*)::int AS found FROM information_schema.columns
      WHERE table_schema = current_schema() AND table_name = 'reviews'
        AND column_name IN ('reply_text', 'replied_at', 'replied_by')`,
  );
  if (rows[0].found === 3) return false;
  await query(fs.readFileSync(REPLY_MIGRATION, "utf8"));
  return true;
}

let running = null;
let lastError = null;

async function sync() {
  const fetched = await fetchReviews();
  // One statement can't update the same row twice, so drop any repeat.
  const reviews = [...new Map(fetched.map((r) => [r.externalId, r])).values()];

  // A single statement, so a failure part-way leaves the previous sync intact.
  const result = await query(
    `INSERT INTO reviews (source, external_id, author_name, author_photo_url, rating,
                          text, review_url, reviewed_at, reply_text, replied_at, synced_at)
     SELECT 'google', r."externalId", LEFT(r."authorName", 150),
            CASE WHEN LENGTH(r."authorPhotoUrl") <= 500 THEN r."authorPhotoUrl" END,
            r.rating, r.text, r."reviewUrl", r."reviewedAt",
            r."replyText", r."repliedAt", CURRENT_TIMESTAMP
       FROM jsonb_to_recordset($1::jsonb) AS r(
            "externalId" TEXT, "authorName" TEXT, "authorPhotoUrl" TEXT, rating SMALLINT,
            text TEXT, "reviewUrl" TEXT, "reviewedAt" TIMESTAMPTZ,
            "replyText" TEXT, "repliedAt" TIMESTAMPTZ)
     ON CONFLICT (source, external_id) WHERE external_id IS NOT NULL
     DO UPDATE SET author_name = EXCLUDED.author_name,
                   author_photo_url = EXCLUDED.author_photo_url,
                   rating = EXCLUDED.rating,
                   text = EXCLUDED.text,
                   reviewed_at = EXCLUDED.reviewed_at,
                   reply_text = EXCLUDED.reply_text,
                   replied_at = EXCLUDED.replied_at,
                   replied_by = CASE WHEN EXCLUDED.reply_text = reviews.reply_text
                                     THEN reviews.replied_by END,
                   synced_at = EXCLUDED.synced_at,
                   updated_at = CURRENT_TIMESTAMP
     RETURNING (xmax = 0) AS "isInsert"`,
    [JSON.stringify(reviews)],
  );

  const inserted = result.rows.filter((row) => row.isInsert).length;
  return { synced: reviews.length, inserted, updated: reviews.length - inserted };
}

/** Runs one sync. Callers that overlap share it rather than starting another. */
function runSync() {
  if (!running) {
    running = sync()
      .then((result) => {
        lastError = null;
        return result;
      })
      .catch((err) => {
        lastError = err.message;
        throw err;
      })
      .finally(() => {
        running = null;
      });
  }
  return running;
}

/**
 * The rating and total for the whole listing, including reviews not approved
 * for the website: averaging only the approved ones would overstate it.
 * Null until the first sync.
 */
async function ratingSummary() {
  const { rows } = await query(
    `SELECT COUNT(*)::int AS count, ROUND(AVG(rating), 1)::float8 AS rating,
            MAX(synced_at) AS "syncedAt"
       FROM reviews
      WHERE source = 'google' AND ${STILL_PUBLISHED}`,
  );
  return rows[0]?.count ? rows[0] : null;
}

/** What the CRM shows about the Google connection. */
async function syncStatus() {
  const summary = await ratingSummary();
  return {
    configured: isConfigured(),
    missing: missingConfig(),
    lastSyncedAt: summary?.syncedAt ?? null,
    lastError,
  };
}

async function syncIfStale() {
  if (!isConfigured()) return;
  try {
    const summary = await ratingSummary();
    if (summary && Date.now() - new Date(summary.syncedAt).getTime() < STALE_AFTER_MS) return;
    const { synced, inserted } = await runSync();
    console.log(`Google reviews synced: ${synced} found, ${inserted} new.`);
  } catch (err) {
    console.error("Automatic Google review sync failed:", err.code || "", err.message);
  }
}

/**
 * Checks at start-up as well as hourly: the free host puts the server to sleep,
 * so an interval alone might never fire.
 */
async function startAutoSync() {
  try {
    if (await ensureReplyColumns()) console.log("Added the review reply columns.");
  } catch (err) {
    console.error("Could not add the review reply columns:", err.code || "", err.message);
  }
  syncIfStale();
  setInterval(syncIfStale, CHECK_EVERY_MS).unref();
}

module.exports = {
  STILL_PUBLISHED,
  ensureReplyColumns,
  runSync,
  ratingSummary,
  syncStatus,
  syncIfStale,
  startAutoSync,
};
