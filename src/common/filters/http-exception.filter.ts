import {
  ArgumentsHost,
  Catch,
  ExceptionFilter,
  HttpException,
  HttpStatus,
} from '@nestjs/common';

@Catch()
export class HttpExceptionFilter implements ExceptionFilter {
  public catch(exception: unknown, host: ArgumentsHost): void {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse();
    const request = ctx.getRequest();

    let status: number = HttpStatus.INTERNAL_SERVER_ERROR;
    let message: string = 'Đã xảy ra lỗi';
    let errors: unknown = undefined;

    if (exception instanceof HttpException) {
      status = exception.getStatus();
      const res: any = exception.getResponse();
      if (typeof res === 'string') {
        message = res;
      } else if (res && typeof res === 'object') {
        const m = (res as any).message;
        if (Array.isArray(m)) {
          // ValidationPipe usually returns an array of messages
          message = m.join('; ');
        } else if (typeof m === 'string') {
          message = m;
        } else {
          message = exception.message;
        }
        errors = (res as any).errors ?? undefined;
      } else {
        message = exception.message;
      }
    }

    response.status(status).json({ status, message });
  }
}
