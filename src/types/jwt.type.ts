import { JwtPayload } from "jsonwebtoken";

export interface ICustomJwtPayload extends JwtPayload {
  id: string;
}

export interface IAuthRequest extends Request {
  decoded?: ICustomJwtPayload;
}
