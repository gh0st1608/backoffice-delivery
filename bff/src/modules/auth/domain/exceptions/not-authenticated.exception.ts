import { DomainException } from '../../../../shared/domain/exceptions/domain.exception';

export class NotAuthenticatedException extends DomainException {
  readonly kind = 'unauthorized';

  constructor() {
    super('Unauthorized', 'There is no active session');
  }
}
