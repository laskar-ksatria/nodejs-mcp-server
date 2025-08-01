import { type Request, type Response, type NextFunction } from "express";
import HttpError, { messageError } from "../services/httpError";

function isHTML(input: string): boolean {
  const htmlRegex = /<([a-z][\w-]*)(?:\s[^>]*)?(?:>(.*?)<\/\1>|\/>)/i;
  return htmlRegex.test(input);
}

function validateNonHTML(input: string): boolean {
  return !isHTML(input);
}

export const HtmlValidation = (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const body = req.body;
    let isFind: boolean = false;
    Object.entries(body).forEach(([_, value]) => {
      isFind = validateNonHTML(`${value}`);
    });
    if (!isFind) throw new HttpError(messageError.internalservererror);
    else next();
  } catch (error) {
    next(error);
  }
};
