import { Extras } from "@sentry/core";
import * as Sentry from "@sentry/node";
import env from "../env";

export function initSentry() {
  if (!Sentry?.init) return;
  Sentry.init({
    dsn: env.SENTRY_DSN,
    environment: process.env.NODE_ENV || "development",
    // enabled: process.env.NODE_ENV === "production" || true, //
  });
}

interface ISentryContext extends Extras {
  path?: string;
  message?: string;
  function?: string;
}

export function SentryError(
  error: any,
  additionalContext: ISentryContext = {}
) {
  initSentry();
  Sentry.captureException(error, {
    extra: additionalContext,
  });
}
