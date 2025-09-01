import authRouter from "./Modules/Auth/auth.controller.js";
import userRouter from "./Modules/User/user.controller.js";
import messageRouter from "./Modules/Messages/message.controller.js";
import connectDB from "./DB/connection.js";
import { globalErrorHandler } from "./Utils/errorHandling.utils.js";
import cors from "cors";
import path from "node:path";
import { attachRouterWithLogger } from "./Utils/loggers/morgan.js";
import { corsOptions } from "./Utils/cors/cors.js";
import helmet from "helmet";
import { limiter } from "./Utils/rateLimit.js";

const bootstrap = async (app, express) => {
  app.use(express.json());

  await connectDB();

  app.use(cors(corsOptions()));
  app.use(helmet());
  app.use(limiter());

  attachRouterWithLogger(app, "/api/auth", authRouter, "auth.log");
  attachRouterWithLogger(app, "/api/user", authRouter, "user.log");
  attachRouterWithLogger(app, "/api/message", authRouter, "message.log");

  app.get("/", (req, res, next) => {
    return res
      .status(200)
      .json({ message: "Welcome To Sara7a Application 😘" });
  });

  app.use("/uploads", express.static(path.resolve("./src/uploads")));
  app.use("/api/auth", authRouter);
  app.use("/api/user", userRouter);
  app.use("/api/message", messageRouter);
  app.all("/*dummy", (req, res, next) => {
    return next(new Error(" Not Found Hnadler!!", { cause: 404 }));
  });

  app.use(globalErrorHandler);
};

export default bootstrap;
