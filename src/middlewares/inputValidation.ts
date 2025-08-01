import { z } from "zod";
import type { Request, Response } from "express";
import { NextFunction } from "@sentry/node/build/types/integrations/tracing/nest/types";

const emailRegex = /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/;

const registerSchema = z.object({
  email: z.string().regex(emailRegex, "Invalid format email"),
  firstName: z.string().min(1, "First name cannot be empty!"),
  lastName: z.string().min(1, "Last name cannot be empty"),
  password: z.string().min(1, "Password cannot be empty"),
});

export const RegisterInputValidation = (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const data = {
    email: req.body.email,
    firstName: req.body.firstName,
    lastName: req.body.lastName,
    password: req.body.password,
  };
  try {
    const validatedData = registerSchema.parse(data);
    res.status(200).json({ validatedData });
  } catch (error) {
    console.log(error);
    res.status(500).json({ error });
  }
};
