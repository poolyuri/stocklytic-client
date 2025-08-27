import { HttpHandlerFn, HttpRequest } from '@angular/common/http';
import { InjectionToken, inject } from '@angular/core';

export const BASE_URL = new InjectionToken<string>('BASE_URL');

export function hasHttpScheme(url: string) {
  const s: string = '^http(s)?://';
  return new RegExp(s, 'i').test(url);
}

export function baseUrlInterceptor(req: HttpRequest<unknown>, next: HttpHandlerFn) {
  const baseUrl = inject(BASE_URL, { optional: true });

  const isJsonFile = /\.json($|\?)/i.test(req.url);
  if (isJsonFile) {
    return next(req);
  }
  
  const hasScheme = (url: string) => baseUrl && hasHttpScheme(url);

  const prependBaseUrl = (url: string) =>
    [baseUrl?.replace(/\/$/g, ''), url.replace(/^\.?\//, '')].filter(val => val).join('/');

  return hasScheme(req.url) === false
    ? next(req.clone({ url: prependBaseUrl(req.url) }))
    : next(req);
}
