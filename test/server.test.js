const test = require("node:test");
const assert = require("node:assert/strict");
const server = require("../src/server");

test("GET /api/greeting returns a greeting as JSON", async (t) => {
  await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
  t.after(() => new Promise((resolve, reject) => {
    server.close((error) => error ? reject(error) : resolve());
  }));

  const address = server.address();
  const response = await fetch(
    `http://127.0.0.1:${address.port}/api/greeting?name=Minakshi`
  );

  assert.equal(response.status, 200);
  assert.deepEqual(await response.json(), {
    message: "Hello, Minakshi! Welcome to Node.js."
  });
});

test("unknown routes return 404", async (t) => {
  await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
  t.after(() => new Promise((resolve, reject) => {
    server.close((error) => error ? reject(error) : resolve());
  }));

  const address = server.address();
  const response = await fetch(`http://127.0.0.1:${address.port}/unknown`);

  assert.equal(response.status, 404);
  assert.deepEqual(await response.json(), { error: "Not Found" });
});
