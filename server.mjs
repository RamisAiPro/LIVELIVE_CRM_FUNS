import { createServer } from "node:http";
import { createReadStream, existsSync, statSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const distDir = path.join(__dirname, "dist");
const indexFile = path.join(distDir, "index.html");
const host = "0.0.0.0";
const port = Number(process.env.PORT) || 8080;

const mimeTypes = {
  ".css": "text/css; charset=utf-8",
  ".html": "text/html; charset=utf-8",
  ".ico": "image/x-icon",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".map": "application/json; charset=utf-8",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".svg": "image/svg+xml",
  ".txt": "text/plain; charset=utf-8",
  ".woff": "font/woff",
  ".woff2": "font/woff2",
};

function getFilePath(urlPath) {
  const pathname = decodeURIComponent(urlPath.split("?")[0]);
  const relativePath = pathname === "/" ? "index.html" : pathname.replace(/^\/+/, "");
  const resolvedPath = path.resolve(distDir, relativePath);

  if (!resolvedPath.startsWith(distDir)) {
    return null;
  }

  return resolvedPath;
}

function sendFile(response, filePath, method) {
  const extension = path.extname(filePath).toLowerCase();
  const isHtml = extension === ".html";

  response.writeHead(200, {
    "Cache-Control": isHtml ? "no-cache" : "public, max-age=31536000, immutable",
    "Content-Type": mimeTypes[extension] || "application/octet-stream",
  });

  if (method === "HEAD") {
    response.end();
    return;
  }

  createReadStream(filePath)
    .on("error", () => {
      response.writeHead(500, { "Content-Type": "text/plain; charset=utf-8" });
      response.end("Unable to read response file.");
    })
    .pipe(response);
}

const server = createServer((request, response) => {
  const method = request.method || "GET";

  if (!["GET", "HEAD"].includes(method)) {
    response.writeHead(405, { "Content-Type": "text/plain; charset=utf-8" });
    response.end("Method Not Allowed");
    return;
  }

  if (!existsSync(indexFile)) {
    response.writeHead(503, { "Content-Type": "text/plain; charset=utf-8" });
    response.end("Build output is missing. Run `npm run build` first.");
    return;
  }

  const requestedFile = getFilePath(request.url || "/");

  if (!requestedFile) {
    response.writeHead(403, { "Content-Type": "text/plain; charset=utf-8" });
    response.end("Forbidden");
    return;
  }

  if (existsSync(requestedFile) && statSync(requestedFile).isFile()) {
    sendFile(response, requestedFile, method);
    return;
  }

  // Serve the SPA entrypoint for client-side routes like /orders or /settings.
  sendFile(response, indexFile, method);
});

server.listen(port, host, () => {
  console.log(`LiveCRM is listening on http://${host}:${port}`);
});
