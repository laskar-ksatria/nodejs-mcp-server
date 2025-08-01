import { type Request, type Response, NextFunction } from "express";
import HttpError, { messageError } from "../services/httpError";
import { SentryError } from "../configs/sentry";

export const ErrorHandling = (
  error: any,
  req: Request,
  res: Response,
  next: NextFunction
) => {
  if (error instanceof HttpError) {
    res
      .status(error.statusCode)
      .json({ message: error.message, code: error.code });
  } else {
    const errors: any = [];
    // Error from database
    if (error?.errors) {
      Object.entries(error.errors).forEach(([key, value]: [string, any]) => {
        errors.push({
          [key]: value.message,
        });
      });
    }
    SentryError(errors, {
      path: "Error Handling",
      message: "Internal Server Error",
      function: "errorHandling",
    });
    if (errors.length > 0)
      return res.status(400).json({
        errors,
        code: 101,
        message: messageError.internalservererror.message,
      });
    res.status(500).json({
      message: messageError.internalservererror.message,
      code: messageError.internalservererror.code,
      errors: error,
    });
  }
};
