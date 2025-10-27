import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { ApiService } from '../../core/services/api.service';

@Injectable({ providedIn: 'root' })
export class BorrowRepository {
  constructor(private readonly api: ApiService) {}

  // Placeholder for future API endpoints
  reserve$(bookId: string, payload: any): Observable<void> {
    // return this.api.post<void>(`/books/${bookId}/reserve`, payload);
    return of(void 0);
  }
  cancel$(bookId: string): Observable<void> {
    // return this.api.post<void>(`/books/${bookId}/cancel`, {});
    return of(void 0);
  }
}

