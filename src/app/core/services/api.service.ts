import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({ providedIn: 'root' })
export class ApiService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = '/api';

  get<T>(path: string, params?: Record<string, any>) {
    return this.http.get<T>(`${this.baseUrl}${path}`, { params });
  }
  post<T>(path: string, body: any) { return this.http.post<T>(`${this.baseUrl}${path}`, body); }
  put<T>(path: string, body: any) { return this.http.put<T>(`${this.baseUrl}${path}`, body); }
  patch<T>(path: string, body: any) { return this.http.patch<T>(`${this.baseUrl}${path}`, body); }
  delete<T>(path: string) { return this.http.delete<T>(`${this.baseUrl}${path}`); }
}

