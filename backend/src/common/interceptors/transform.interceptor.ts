import { CallHandler, ExecutionContext, Injectable, NestInterceptor } from '@nestjs/common';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

export interface ApiResponse<T> {
  success: boolean;
  data: T;
  meta?: Record<string, unknown>;
}

/** Wraps every response: { success: true, data, meta? } */
@Injectable()
export class TransformInterceptor<T> implements NestInterceptor<T, ApiResponse<T>> {
  intercept(context: ExecutionContext, next: CallHandler): Observable<ApiResponse<T>> {
    const req = context.switchToHttp().getRequest();
    const meta: Record<string, unknown> = {};
    if (req.query?.page) meta.page = Number(req.query.page);
    if (req.query?.limit) meta.limit = Number(req.query.limit);
    if (req.query?.total) meta.total = Number(req.query.total);
    return next.handle().pipe(map((data) => ({ success: true, data, meta })));
  }
}
