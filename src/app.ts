import express, { Express, NextFunction, Request, Response } from "express";
import cors from "cors";
import http from "http";
import { Server } from "socket.io";
import toobusy from "toobusy-js";
import MainRouter from "./routes/main.route";
// import { ErrorHandling } from "./middlewares/errorHandling";
// import dbConnect from "./configs/db.config";
import helmet from "helmet";
import path from "path";
import "@shopify/shopify-api/adapters/node";
// import HttpError, { messageError } from "./services/httpError";
// import { getCache, setCache } from "./services/cache";
// import CronScheduler from "./services/cron";

// Set max latency on 120ms
toobusy.maxLag(120);

// Connect MongoDB
// dbConnect();
// CronScheduler();

// Define app
const app: Express = express();

// Define Server
const server: http.Server<
  typeof http.IncomingMessage,
  typeof http.ServerResponse
> = http.createServer(app);

// Socket Io
const Io: Server = new Server(server, {
  transports: ["websocket"],
  cors: {
    origin: "*",
    methods: ["POST", "GET"],
  },
});

// App
app.use(helmet());
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

// app.use(function (req, res, next) {
//     if (toobusy()) throw new HttpError(messageError.highTraffic);
//     else next();
// });

app.use((req, res, next) => {
  res.setHeader("Cache-Control", "no-store");
  next();
});

// For Testing
app.get("/", (req: Request, res: Response) =>
  res.send(`Server running correctly!!`)
);

// MainRouter
app.use("/api", MainRouter);
// app.get("/readme", (req: Request, res: Response, next: NextFunction) => {
//   res.sendFile(path.join(__dirname, "../README.html"));
// });

// Error handling middleware
// app.use(ErrorHandling);

// Socket Io Websocket
Io.on("connection", (socket) => {
  socket.on("ping", () => {
    socket.emit("pong", "Pong");
  });
  socket.on("disconnect", () => {});
});

export { app, server, Io };
