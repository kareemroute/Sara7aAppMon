import morgan from "morgan";
import fs from "node:fs";
import path from "node:path";

const __direname = path.resolve(); // absulote path

export function attachRouterWithLogger(app, routerPath, router, logsFilename) {
  const logsStream = fs.createWriteStream(
    path.join(__direname, "./src/logs", logsFilename),
    { flags: "a" }
  );

  app.use(routerPath, morgan("combined", { stream: logsStream }));

  app.use(router, morgan("dev"), router);
}
