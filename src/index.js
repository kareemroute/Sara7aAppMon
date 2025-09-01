import express from "express";
import dotenv from "dotenv";
import bootstrap from "./app.controller.js";
import chalk from "chalk";
dotenv.config({ path: "./src/config/.env" });
const app = express();
const port = process.env.PORT;
await bootstrap(app, express);
app.listen(port, () =>
  console.log(
    chalk.bgGreen(chalk.blue(`Example app listening on port: ${port}!`))
  )
);
