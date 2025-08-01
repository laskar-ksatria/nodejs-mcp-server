import mongoose from "mongoose";
import { SentryError } from "./sentry";
import env from "../env";
/**
 * Start on local - brew services start mongodb/brew/mongodb-community
 * Stop on local - brew services stop mongodb/brew/mongodb-community
 * @returns
 */
export default async function dbConnect() {
  try {
    const uri = env.MONGGO_URI;
    mongoose.connect(uri);
    const db = mongoose.connection;
    db.on("error", () => {
      SentryError(new Error("Failed connect mongoDB"), {
        path: "Connection DB",
        message: "Failed to connect MongoDB atlas",
        function: "dbConnect",
      });
      console.error.bind(console, "connection error: ");
    });
    db.once("open", function () {
      console.log("We are connected to mongoDB");
    });
  } catch (error) {
    console.log("Error DB: ", error);
    SentryError(error, {
      path: "Connection DB",
      message: "Failed to connect MongoDB atlas",
      function: "dbConnect",
    });
  }
}
