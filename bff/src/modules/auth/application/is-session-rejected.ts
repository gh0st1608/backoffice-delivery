import { NotAuthenticatedException } from '../domain/exceptions/not-authenticated.exception';

// Only a rejected session ends it. An outage or a rate limit keeps the cookies for a later try.
export const isSessionRejected = (error: unknown) =>
  error instanceof NotAuthenticatedException;
