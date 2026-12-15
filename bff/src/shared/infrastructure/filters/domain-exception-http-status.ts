import type { DomainExceptionKind } from '../../domain/exceptions/domain-exception-kind';

// Every kind needs a status: a missing one does not compile.
export const DOMAIN_EXCEPTION_HTTP_STATUS: Record<DomainExceptionKind, number> =
  {
    forbidden: 403,
    unauthorized: 401,
  };
