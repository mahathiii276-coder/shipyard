import fs from "node:fs";
import http from "node:http";
import path from "node:path";
import { createGzip } from "node:zlib";
import { fileURLToPath } from "node:url";

const scriptDirectory = path.dirname(fileURLToPath(import.meta.url));
const outputDirectory = path.resolve(scriptDirectory, "..", "out");
const basePath = "/shipyard";
const contentTypes = {
  ".css": "text/css; charset=utf-8",
  ".html": "text/html; charset=utf-8",
  ".ico": "image/x-icon",
  ".jpeg": "image/jpeg",
  ".jpg": "image/jpeg",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".map": "application/json; charset=utf-8",
  ".png": "image/png",
  ".svg": "image/svg+xml",
  ".txt": "text/plain; charset=utf-8",
  ".webp": "image/webp",
  ".woff2": "font/woff2",
};
const gzipExtensions = new Set([".css", ".html", ".js", ".json", ".map", ".svg", ".txt"]);

function getCacheControl(filePath) {
  const relativePath = path
    .relative(outputDirectory, filePath)
    .split(path.sep)
    .join("/");

  if (relativePath.startsWith("_next/static/")) {
    return "public, max-age=31536000, immutable";
  }

  if (/\.(?:jpg|jpeg|png|svg|webp|woff2)$/i.test(relativePath)) {
    return "public, max-age=86400";
  }

  return "no-cache";
}

function findFlattenedPayload(directory, fileName) {
  const pendingDirectories = [directory];

  while (pendingDirectories.length > 0) {
    const currentDirectory = pendingDirectories.pop();
    if (!currentDirectory) {
      continue;
    }

    for (const entry of fs.readdirSync(currentDirectory, {
      withFileTypes: true,
    })) {
      const entryPath = path.join(currentDirectory, entry.name);
      if (entry.isDirectory()) {
        pendingDirectories.push(entryPath);
      } else {
        const flattenedPath = path
          .relative(directory, entryPath)
          .split(path.sep)
          .join(".");
        if (flattenedPath === fileName) {
          return entryPath;
        }
      }
    }
  }

  return undefined;
}

function sendFile(filePath, request, response) {
  fs.stat(filePath, (error, stats) => {
    if (error || !stats.isFile()) {
      response.writeHead(404);
      response.end("Not found");
      return;
    }

    const extension = path.extname(filePath).toLowerCase();
    const acceptsGzip =
      gzipExtensions.has(extension) &&
      request.headers["accept-encoding"]?.includes("gzip");
    const headers = {
      "Content-Type":
        contentTypes[extension] ?? "application/octet-stream",
      "Cache-Control": getCacheControl(filePath),
      "X-Content-Type-Options": "nosniff",
    };

    if (acceptsGzip) {
      headers["Content-Encoding"] = "gzip";
      headers.Vary = "Accept-Encoding";
    }

    response.writeHead(200, headers);

    if (request.method === "HEAD") {
      response.end();
      return;
    }

    const fileStream = fs.createReadStream(filePath);
    if (acceptsGzip) {
      fileStream.pipe(createGzip()).pipe(response);
      return;
    }

    fileStream.pipe(response);
  });
}

if (!fs.existsSync(outputDirectory)) {
  console.error('Static export not found. Run "npm run build" first.');
  process.exit(1);
}

const server = http.createServer((request, response) => {
  if (request.method !== "GET" && request.method !== "HEAD") {
    response.writeHead(405, { Allow: "GET, HEAD" });
    response.end("Method not allowed");
    return;
  }

  const requestUrl = new URL(request.url ?? "/", "http://localhost");
  let pathname;
  try {
    pathname = decodeURIComponent(requestUrl.pathname);
  } catch {
    response.writeHead(400);
    response.end("Invalid URL");
    return;
  }

  if (pathname === "/") {
    response.writeHead(302, { Location: `${basePath}/${requestUrl.search}` });
    response.end();
    return;
  }

  if (pathname === basePath) {
    response.writeHead(308, { Location: `${basePath}/${requestUrl.search}` });
    response.end();
    return;
  }

  if (!pathname.startsWith(`${basePath}/`)) {
    response.writeHead(404);
    response.end("Not found");
    return;
  }

  const requestedPath = path.resolve(
    outputDirectory,
    `.${pathname.slice(basePath.length)}`,
  );
  if (
    requestedPath !== outputDirectory &&
    !requestedPath.startsWith(`${outputDirectory}${path.sep}`)
  ) {
    response.writeHead(403);
    response.end("Forbidden");
    return;
  }

  fs.stat(requestedPath, (error, stats) => {
    if (error) {
      const fileName = path.basename(requestedPath);
      const flattenedPayload = fileName.startsWith("__next.")
        ? findFlattenedPayload(path.dirname(requestedPath), fileName)
        : undefined;

      if (flattenedPayload) {
        sendFile(flattenedPayload, request, response);
        return;
      }

      response.writeHead(404);
      response.end("Not found");
      return;
    }

    if (stats.isDirectory() && !pathname.endsWith("/")) {
      response.writeHead(308, {
        Location: `${pathname}/${requestUrl.search}`,
      });
      response.end();
      return;
    }

    const filePath = stats.isDirectory()
      ? path.join(requestedPath, "index.html")
      : requestedPath;
    sendFile(filePath, request, response);
  });
});

let port = Number(process.env.PORT) || 3000;

server.on("error", (error) => {
  if (error.code === "EADDRINUSE" && !process.env.PORT && port < 65535) {
    port += 1;
    server.listen(port);
    return;
  }

  console.error(`Unable to start static preview server: ${error.message}`);
  process.exitCode = 1;
});

server.on("listening", () => {
  const address = server.address();
  const listeningPort =
    typeof address === "object" && address ? address.port : port;
  console.log(
    `Static preview available at http://localhost:${listeningPort}${basePath}/`,
  );
});
server.listen(port);
