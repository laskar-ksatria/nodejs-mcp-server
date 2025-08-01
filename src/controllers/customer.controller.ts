import { NextFunction } from "@sentry/node/build/types/integrations/tracing/nest/types";
import CustomerModel from "../models/customer.model";
import { IAuthRequest } from "../types/jwt.type";

class CustomerController {
  static async getCustomer(
    req: IAuthRequest,
    res: Response,
    next: NextFunction
  ) {}
}

export default CustomerController;
