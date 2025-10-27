import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { ApiService } from '../../core/services/api.service';
import { Book } from '../../core/models/book.model';

@Injectable({ providedIn: 'root' })
export class BookRepository {
  constructor(private readonly api: ApiService) {}

  // Placeholder methods for future API hookup
  getAll$(): Observable<Book[]> {
    // return this.api.get<Book[]>('/books');
    return of([]);
  }
  getById$(id: string): Observable<Book | undefined> {
    // return this.api.get<Book>(`/books/${id}`);
    return of(undefined);
  }
  add$(book: Omit<Book, 'id' | 'reserved'>): Observable<{ id: string }> {
    // return this.api.post<{ id: string }>(`/books`, book);
    const id = (globalThis.crypto?.randomUUID?.() ?? Math.random().toString(36).slice(2));
    return of({ id });
  }
}
