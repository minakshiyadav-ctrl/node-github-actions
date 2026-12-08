const http = require("node:http");
const { URL } = require("node:url");
const { createGreeting } = require("./greeting");

const PORT = process.env.PORT || 3000;

const server = http.createServer((req, res) => {
  const requestUrl = new URL(req.url, `http://${req.headers.host || "localhost"}`);

  if (req.method === "GET" && requestUrl.pathname === "/api/greeting") {
    const name = requestUrl.searchParams.get("name") || "Developer";
    const responseBody = JSON.stringify({ message: createGreeting(name) });

    res.writeHead(200, { "Content-Type": "application/json; charset=utf-8" });
    res.end(responseBody);
    return;
  }

  res.writeHead(404, { "Content-Type": "application/json; charset=utf-8" });
  res.end(JSON.stringify({ error: "Not Found" }));
});

if (require.main === module) {
  server.listen(PORT, () => {
    console.log(`Server is running at http://localhost:${PORT}`);
  });
}

module.exports = server;
