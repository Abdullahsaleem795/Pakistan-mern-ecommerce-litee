/**
 * API smoke test — skipped unless MONGO_URI is set, so `npm test` never
 * fails on a machine without MongoDB. With a local MongoDB running:
 *   MONGO_URI=mongodb://127.0.0.1:27017/pakistan-shop-test npm test
 */
import test from "node:test";
import assert from "node:assert/strict";
const hasMongo = Boolean(process.env.MONGO_URI);
test("health endpoint responds (requires MONGO_URI)", { skip: !hasMongo }, async () => {
  const { app } = await import("../src/server.js");
  const server = app.listen(0);
  try {
    const port = server.address().port;
    const res = await fetch(`http://127.0.0.1:${port}/api/health`);
    assert.equal(res.status, 200);
    const body = await res.json();
    assert.equal(body.ok, true);
  } finally { server.close(); }
});
