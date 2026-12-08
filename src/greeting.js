function createGreeting(name = "Developer") {
  const safeName = String(name).trim() || "Developer";
  return `Hello, ${safeName}! Welcome to Node.js.`;
}

module.exports = { createGreeting };
