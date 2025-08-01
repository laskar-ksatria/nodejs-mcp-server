import env from "./env";
import { server, Io } from "./app";
import toobusy from "toobusy-js";
import { config } from "dotenv";
// import { SentryError } from "./configs/sentry.config";

const vars = [
  {
    name: "Version",
    value: process.version,
  },
  {
    name: "Root",
    value: "server.ts",
  },
  {
    name: "Port",
    value: env.PORT,
  },
];

const MyServer = async () => {
  config();
  try {
    server.listen(env.PORT, () => {
      console.table(vars);
      // if (process.env.NODE_ENV === "production") console.table(vars);
      console.log(`Server running on http://localhost:${env.PORT} 🚀`);
    });
    process.on("SIGINT", function () {
      toobusy.shutdown();
      process.exit();
    });
  } catch (error) {
    // SentryError(error, {
    //   path: "server.ts",
    //   message: "Main function server error",
    //   function: "MyServer",
    // });
    console.log(`Errors when running server`);
    console.log("error: ", error);
    console.log(error);
    process.exit();
  }
};

MyServer();
