import fs from "node:fs";
import path from "node:path";
import http from "node:http";
import { fileURLToPath, pathToFileURL } from "node:url";
import { createServer as createViteServer } from "vite";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, "..");
const isProd = process.env.NODE_ENV === "production";
const port = Number(process.env.PORT) || 5173;
const resolve = (p) => path.resolve(root, p);
const resolveImport = (p) => pathToFileURL(resolve(p)).href;

let vite = null;
let serverTemplate = "";
let serverRender = null;

if (!isProd) {
    vite = await createViteServer({
        root,
        server: { middlewareMode: true },
        appType: "custom",
    });
} else {
    serverTemplate = fs.readFileSync(resolve("dist/client/index.html"), "utf-8");
    serverRender = (await import(resolveImport("dist/server/entry-server.js"))).render;
}

const server = http.createServer(async (req, res) => {
    try {
        const url = req.url;

        if (isProd) {
            const assetPath = resolve(`dist/client${url.split("?")[0]}`);
            if (fs.existsSync(assetPath) && fs.statSync(assetPath).isFile()) {
                res.setHeader(
                    "Content-Type",
                    assetPath.endsWith(".css") ? "text/css" : "application/javascript",
                );
                fs.createReadStream(assetPath).pipe(res);
                return;
            }
            res.setHeader("Content-Type", "text/html");
            res.end(serverTemplate.replace("<!--ssr-outlet-->", await serverRender()));
            return;
        }

        vite.middlewares(req, res, async () => {
            const template = await vite.transformIndexHtml(
                url,
                fs.readFileSync(resolve("index.html"), "utf-8"),
            );
            const { render } = await vite.ssrLoadModule("/src/entry-server.ts");
            res.setHeader("Content-Type", "text/html");
            res.end(template.replace("<!--ssr-outlet-->", await render()));
        });
    } catch (err) {
        if (vite) {
            vite.ssrFixStacktrace(err);
        }
        res.statusCode = 500;
        res.end(String(err.stack));
    }
});

server.listen(port, () => {
    console.log(`SSR server ready at http://localhost:${port} (${isProd ? "production" : "dev"})`);
});
