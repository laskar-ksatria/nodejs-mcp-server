interface IMessage {
  message: string;
  code: number;
  httpCode: number;
  sentry?: boolean;
}

interface IMessageError {
  internalservererror: IMessage;
}

export const messageError: IMessageError = {
  internalservererror: {
    message: "Oops! Something’s off-track. Give it another go!",
    code: 0,
    httpCode: 500,
  },
};

interface IError {
  httpCode: number;
  message: string;
  code: number;
  sentry?: boolean;
}

class HttpError extends Error {
  statusCode: number;
  code: number;
  constructor(args: IError) {
    super(args.message);
    this.statusCode = args.httpCode;
    this.code = args.code;
    Object.setPrototypeOf(this, HttpError.prototype);
  }
}

export default HttpError;
