const path = require("path");

// 1. Force LiteSpeed and lsnode.js to find node_modules in your project folder
const projectRoot = __dirname;
const nodeModulesPath = path.join(projectRoot, "node_modules");

if (!module.paths.includes(nodeModulesPath)) {
  module.paths.unshift(nodeModulesPath);
}
process.env.NODE_PATH = nodeModulesPath;
if (require("module").Module._initPaths) {
  require("module").Module._initPaths();
}

// 2. Prevent unhandled errors or dropped DB sockets from killing the process
process.on("uncaughtException", (err) => {
  console.error("Uncaught Exception caught:", err);
});
process.on("unhandledRejection", (reason, promise) => {
  console.error("Unhandled Rejection caught at:", promise, "reason:", reason);
});

// 3. Start Next.js
const { createServer } = require("http");
const { parse } = require("url");
const next = require("next");

const dev = false;
const hostname = "localhost";
const port = process.env.PORT || 3000;

const app = next({ dev, hostname, port, turbo: false, dir: projectRoot });
const handle = app.getRequestHandler();

app
  .prepare()
  .then(() => {
    createServer(async (req, res) => {
      try {
        const parsedUrl = parse(req.url, true);
        await handle(req, res, parsedUrl);
      } catch (err) {
        console.error("Error occurred handling", req.url, err);
        if (!res.headersSent) {
          res.statusCode = 500;
          res.end("Internal Server Error");
        }
      }
    })
      .once("error", (err) => {
        console.error("Server listener error:", err);
        process.exit(1);
      })
      .listen(port, () => {
        console.log(`> Laberias Hospital Ready on port ${port}`);
      });
  })
  .catch((err) => {
    console.error("Next.js prepare error: ", err);
    process.exit(1);
  });
