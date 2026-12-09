const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");

const types = {
  "index.html": "text/html", "style.css": "text/css", "core.js": "application/javascript",
  "app.js": "application/javascript", "sw.js": "application/javascript",
  "manifest.webmanifest": "application/manifest+json", "icon-192.png": "image/png", "icon-512.png": "image/png",
  "InterVariable.woff2": "font/woff2", "Inter-LICENSE.txt": "text/plain",
};

const port = Number(process.argv[2] || 4173);
const server = http.createServer((request, response) => {
  const pathname = request.url.split("?")[0];
  const file = pathname === "/" ? "index.html" : pathname.slice(1);
  if (!Object.hasOwn(types, file)) {
    response.writeHead(404).end();
    return;
  }
  fs.readFile(path.join(__dirname, "dist", file), (error, bytes) => {
    if (error) {
      response.writeHead(500).end();
      return;
    }
    const isBinary = /^(image|font)\//.test(types[file]);
    response.setHeader("Content-Type", types[file] + (isBinary ? "" : "; charset=utf-8"));
    response.end(bytes);
  });
});

server.listen(port, "127.0.0.1", () => console.log(`Local: http://127.0.0.1:${server.address().port}/`));
