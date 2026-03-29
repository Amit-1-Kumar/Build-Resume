import * as Sentry from '@sentry/browser';
import { BrowserTracing } from '@sentry/tracing';

export function initSentry(dsn, environment = 'production') {
  if (!dsn) return;

  Sentry.init({
    dsn,
    integrations: [new BrowserTracing()],
    tracesSampleRate: 0.05,
    environment,
  });
}

export default Sentry;
