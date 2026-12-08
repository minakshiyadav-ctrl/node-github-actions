const test = require("node:test");
const assert = require("node:assert/strict");
const { createGreeting } = require("../src/greeting");

test("creates a greeting for the provided name", () => {
  assert.equal(
    createGreeting("Minakshi"),
    "Hello, Minakshi! Welcome to Node.js."
  );
});

test("uses Developer when no name is provided", () => {
  assert.equal(
    createGreeting(),
    "Hello, Developer! Welcome to Node.js."
  );
});

test("uses Developer when the name is blank", () => {
  assert.equal(
    createGreeting("   "),
    "Hello, Developer! Welcome to Node.js."
  );
});
