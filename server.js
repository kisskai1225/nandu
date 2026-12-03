const http = require("http");
const { handler } = require("./index.js");

const PORT = Number(process.env.PORT || 9000);
const server = http.createServer((req, res) => {
  handler(req, res, {}).catch((e) => {
    try {
      res.statusCode = 500;
      res.end("adapter error: " + (e && e.message));
    } catch (_) {}
  });
});

server.listen(PORT, "0.0.0.0", () => {
  console.log("nandu listening on " + PORT);
});

process.on("SIGTERM", () => server.close(() => process.exit(0)));
