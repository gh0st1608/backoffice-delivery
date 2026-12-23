import { ArgumentsHost, Catch, ExceptionFilter, Logger } from '@nestjs/common';
import type { Response } from 'express';
import { DomainException } from '../../domain/exceptions/domain.exception';
import { InfrastructureException } from '../exceptions/infrastructure.exception';
import { ServiceRequestFailedException } from '../exceptions/service-request-failed.exception';
import { DOMAIN_EXCEPTION_HTTP_STATUS } from './domain-exception-http-status';

// The one place that turns catalog errors into responses and logs their cause.
@Catch(InfrastructureException, DomainException)
export class GlobalExceptionFilter implements ExceptionFilter {
  private readonly logger = new Logger(GlobalExceptionFilter.name);

  catch(
    exception: InfrastructureException | DomainException,
    host: ArgumentsHost,
  ): void {
    const status =
      exception instanceof DomainException
        ? DOMAIN_EXCEPTION_HTTP_STATUS[exception.kind]
        : exception.httpStatus;
    // Only gateway failures are logged; a relayed 4xx is an expected answer.
    if (status >= 500) {
      this.logger.error(
        `${exception.constructor.name}: ${String(exception.cause)}`,
      );
    }
    const relayed =
      exception instanceof ServiceRequestFailedException
        ? exception.backendBody
        : undefined;
    host
      .switchToHttp()
      .getResponse<Response>()
      .status(status)
      .json(
        relayed ?? {
          Error: { title: exception.title, message: exception.message },
        },
      );
  }
}
