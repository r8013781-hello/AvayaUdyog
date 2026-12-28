const express = require("express");
const { latestPosts } = require("../lib/instagram");

const router = express.Router();

/** PUBLIC: the latest Instagram posts. An empty list hides them on the site. */
router.get("/public", async (req, res) => {
  const posts = await latestPosts();
  res.set("Cache-Control", posts.length ? "public, max-age=600" : "no-store");
  res.json(posts);
});

module.exports = router;
