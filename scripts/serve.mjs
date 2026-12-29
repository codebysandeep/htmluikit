import { readFile } from "node:fs/promises";
import { createServer } from "node:http";
import { extname, join, normalize, resolve } from "node:path";

const ROOT = resolve(".");
const PORT = Number(process.env.PORT ?? 4173);
const CSP = "default-src 'self'; style-src 'self'; script-src 'self'";
const ALLOWED = ["packages/", "tests/fixtures/"];
const TYPES = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
};

/** Full page around a component's copy-paste markup. No inline styles or scripts. */
async function harness(name, brand) {
  const markup = await readFile(
    join(ROOT, "packages/components", name, `${name}.html`),
    "utf8",
  );
  return `<!doctype html>
<html lang="en" data-huk-brand="${brand}">
<head>
<meta charset="utf-8">
<title>${name} (${brand})</title>
<link rel="stylesheet" href="/packages/tokens/dist/${brand}.css">
<link rel="stylesheet" href="/packages/components/${name}/${name}.css">
<link rel="stylesheet" href="/tests/fixtures/harness.css">
</head>
<body>
<main>
<h1>${name}</h1>
${markup}
</main>
</body>
</html>
`;
}

function send(res, status, type, body) {
  res.writeHead(status, {
    "Content-Type": type,
    "Content-Security-Policy": CSP,
    "X-Content-Type-Options": "nosniff",
    "Cache-Control": "no-store",
  });
  res.end(body);
}

createServer(async (req, res) => {
  const url = new URL(req.url, "http://localhost");
  try {
    const page = url.pathname.match(/^\/harness\/([a-z-]+)\.html$/);
    if (page) {
      const brand = url.searchParams.get("brand") ?? "default";
      if (!/^[a-z-]+$/.test(brand))
        return send(res, 400, TYPES[".html"], "Bad brand");
      return send(res, 200, TYPES[".html"], await harness(page[1], brand));
    }
    const path = normalize(decodeURIComponent(url.pathname))
      .replace(/^[/\\]+/, "")
      .replaceAll("\\", "/");
    const type = TYPES[extname(path)];
    if (
      !type ||
      !ALLOWED.some((dir) => path.startsWith(dir)) ||
      path.includes("..")
    ) {
      return send(res, 404, "text/plain", "Not found");
    }
    send(res, 200, type, await readFile(join(ROOT, path)));
  } catch {
    send(res, 404, "text/plain", "Not found");
  }
}).listen(PORT, () => console.log(`Serving on http://localhost:${PORT}`));
