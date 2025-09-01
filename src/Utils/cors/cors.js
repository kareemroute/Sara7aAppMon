export function corsOptions() {
  const whitelist = process.env.WHITELIST.split(","); // []
  const corsOptions = {
    origin: function (origin, callback) {
      if (!origin) {
        // enable postman , curl
        return callback(null, true);
      }
      if (whitelist.includes(origin)) {
        return callback(null, true);
      } else {
        callback(new Error("Not allowed by CORS"));
      }
    },
    method: ["GET", "POST", "PUT", "PATCH", "DELETE"],
  };

  return corsOptions;
}
