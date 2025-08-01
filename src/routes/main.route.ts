import { NextFunction } from "@sentry/node/build/types/integrations/tracing/nest/types";
import express, {
  Router as ExpressRouter,
  type Request,
  type Response,
} from "express";

// // SubRoute
// import CollectionRouter from "./collection.route";
// import CustomerRouter from "./customer.route";
// import SettingRouter from "./setting.route";
// import InboxRouter from "./inbox.route";
// import TestRouter from "./test.route";
// import WarrantyRouter from "./warranty.route";
// import HttpError, { messageError } from "../services/httpError";
// import CollectionController from "../controllers/collection.controller";
// import Authentication from "../middlewares/authToken";
// import AppVersionController from "../controllers/appVersion.controller";

const Router: ExpressRouter = express.Router();

Router.get("/mcp", (req: Request, res: Response, next: NextFunction) => {
  res.status(200).json({ message: "Hello" });
});

// Router.get("/app-version", AppVersionController.getLatest);

// Router.use("/customer", CustomerRouter);
// Router.use("/collection", CollectionRouter);
// Router.use("/setting", SettingRouter);
// Router.use("/inbox", InboxRouter);
// Router.use("/test", TestRouter);
// Router.use("/warranty", WarrantyRouter);

// Router.get("/error-sample", (req: Request, res: Response) => {
//   throw new HttpError(messageError.failedAuthentication);
// });

export default Router;
