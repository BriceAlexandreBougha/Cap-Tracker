const cron = require("node-cron");
const db = require("../db");

console.log("cron loaded");

cron.schedule("*/10 * * * *", async () => {
  try {
    console.log("Cleaning expired refresh tokens...");

    await db.query(`
      DELETE FROM refresh_tokens
      WHERE expires_at < NOW()
    `);

    console.log("Cleanup done");
  } catch (err) {
    console.error("Cron error:", err);
  }
});