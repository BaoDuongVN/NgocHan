import { CallHandler, ExecutionContext, Injectable, NestInterceptor } from "@nestjs/common";
import { Observable } from "rxjs";
import { map } from "rxjs/operators";

interface StandardResponse<T> {
  status: number;
  message: string;
  data: T;
}

@Injectable()
export class ResponseInterceptor<T> implements NestInterceptor<T, StandardResponse<T>> {
  public intercept(context: ExecutionContext, next: CallHandler<T>): Observable<StandardResponse<T>> {
    const ctx = context.switchToHttp();
    const res = ctx.getResponse();
    return next.handle().pipe(
      map((data: any) => {
        // If already wrapped, pass through
        if (data && typeof data === "object" && "status" in data && "data" in data) {
          return data as StandardResponse<T>;
        }
        const status: number = res.statusCode ?? 200;
        const message: string = (data && data.message) ? String(data.message) : "Thành công";
        return {
          status,
          message,
          data,
        } as StandardResponse<T>;
      }),
    );
  }
}


