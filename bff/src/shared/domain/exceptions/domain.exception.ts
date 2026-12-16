import type { DomainExceptionKind } from './domain-exception-kind';

// Base of the business errors of every module. It says what kind of failure it is;
// the global filter picks the HTTP status, so domain never knows about HTTP.
export abstract class DomainException extends Error {
  abstract readonly kind: DomainExceptionKind;

  constructor(
    readonly title: string,
    message: string,
  ) {
    super(message);
  }
}
