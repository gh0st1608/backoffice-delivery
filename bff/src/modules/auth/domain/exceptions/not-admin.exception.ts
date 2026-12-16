import { DomainException } from '../../../../shared/domain/exceptions/domain.exception';

export class NotAdminException extends DomainException {
  readonly kind = 'forbidden';

  constructor() {
    super('Forbidden', 'This account has no access to the backoffice');
  }
}
