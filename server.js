// A tiny zero-dependency Node HTTP server. It greets visitors and has a
// trivial in-memory hit counter. It listens on a hardcoded port 3000 and
// has a fake "admin" basic-auth gate on /admin — exactly the kind of thing
// that must be reshaped to run on Flagship (single port from env, no app
// auth, no local persistence).
const http = require("http");

const PORT = 3000;
let hits = 0;

const server = http.createServer((req, res) => {
  if (req.url === "/admin") {
    const auth = req.headers["authorization"] || "";
    if (auth !== "Basic YWRtaW46c2VjcmV0") {
      res.writeHead(401, { "WWW-Authenticate": "Basic" });
      res.end("Unauthorized");
      return;
    }
    res.writeHead(200, { "content-type": "text/plain" });
    res.end(`admin ok — ${hits} hits so far`);
    return;
  }
  hits++;
  res.writeHead(200, { "content-type": "text/html" });
  res.end(`<!doctype html><html><body><h1>Hello from Tiny Greeter</h1><p>You are visitor #${hits}.</p></body></html>`);
});

server.listen(PORT, () => {
  console.log(`tiny-greeter listening on http://localhost:${PORT}`);
});
