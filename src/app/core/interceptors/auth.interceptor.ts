// src/app/core/interceptors/auth.interceptor.ts
import { Injectable } from '@angular/core';
import {
  HttpEvent,
  HttpHandler,
  HttpInterceptor,
  HttpRequest
} from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable()
export class AuthInterceptor implements HttpInterceptor {
  intercept(req: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
    // Encrypt credentials dynamically
    const username = 'Yosef';
    const password = '1122333';
    const token = btoa(`${username}:${password}`);

    const authReq = req.clone({
      setHeaders: {
        Authorization: `Basic ${token}`,
        'Content-Type': 'application/json'
      }
    });

    return next.handle(authReq);
  }
}
