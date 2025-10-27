import { Injectable, effect, signal, inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { Book, ReservationInfo } from '../../../core/models/book.model';
import { BookRepository } from '../../../infrastructure/repositories/book.repository';
import { BorrowRepository } from '../../../infrastructure/repositories/borrow.repository';
import { catchError } from 'rxjs/operators';
import { of } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class BookService {
  private readonly storageKey = 'readcycle_books_v2';
  readonly books = signal<Book[]>([]);
  private readonly platformId = inject(PLATFORM_ID);
  private readonly isBrowser = isPlatformBrowser(this.platformId);

  constructor(
    private readonly bookRepo: BookRepository,
    private readonly borrowRepo: BorrowRepository,
  ) {
    effect(() => {
      if (!this.isBrowser) return;
      const data = JSON.stringify(this.books());
      localStorage.setItem(this.storageKey, data);
    });
    this.refreshFromApi();
  }

  getBook(id: string) {
    return this.books().find(b => b.id === id);
  }

  addBook(book: Omit<Book, 'id' | 'reserved'> & { id?: string }) {
    const provisionalId = book.id ?? (globalThis.crypto?.randomUUID?.() ?? Math.random().toString(36).slice(2));
    this.bookRepo.add$(book as any)
      .pipe(catchError(err => { console.error('add$ failed; fallback to local', err); return of({ id: provisionalId }); }))
      .subscribe(({ id }) => {
        const newBook: Book = { ...(book as any), id, reserved: false };
        this.books.update(list => [newBook, ...list]);
      });
    return provisionalId;
  }

  reserveBook(id: string, info: ReservationInfo) {
    this.borrowRepo.reserve$(id, info)
      .pipe(catchError(err => { console.error('reserve$ failed, local only', err); return of(void 0); }))
      .subscribe(() => {
        this.books.update(list => list.map(b => (b.id === id ? { ...b, reserved: true, reservedUntil: info.untilDate, reservationInfo: { ...info } } : b)));
      });
  }

  cancelReservation(id: string) {
    this.borrowRepo.cancel$(id)
      .pipe(catchError(err => { console.error('cancel$ failed, local only', err); return of(void 0); }))
      .subscribe(() => {
        this.books.update(list => list.map(b => (b.id === id ? { ...b, reserved: false, reservedUntil: undefined, reservationInfo: undefined } : b)));
      });
  }

  refreshFromApi() {
    this.bookRepo.getAll$()
      .pipe(catchError(err => { console.warn('getAll$ failed; using local/storage', err); return of<Book[]>([]); }))
      .subscribe(list => {
        if (Array.isArray(list) && list.length) {
          this.books.set(this.normalizeReservations(list));
        } else {
          const fromStorage = this.loadFromStorage();
          if (fromStorage.length) {
            this.books.set(fromStorage);
          } else {
            this.books.set(this.loadInitialSeed());
          }
        }
      });
  }

  private loadFromStorage(): Book[] {
    if (!this.isBrowser) return [];
    try {
      const raw = localStorage.getItem(this.storageKey);
      if (raw) return this.normalizeReservations(JSON.parse(raw) as Book[]);
    } catch {}
    return [];
  }

  private loadInitialSeed(): Book[] {
    return this.normalizeReservations([
      { id: crypto.randomUUID(), title: 'The Alchemist', author: 'Paulo Coelho', description: 'A philosophical novel about following your dreams.', coverUrl: 'https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?w=600&q=80&auto=format&fit=crop', reserved: false },
      { id: crypto.randomUUID(), title: '1984', author: 'George Orwell', description: 'A classic dystopian novel on surveillance and control.', coverUrl: 'https://images.unsplash.com/photo-1528207776546-365bb710ee93?w=600&q=80&auto=format&fit=crop', reserved: true, reservedUntil: new Date(Date.now() + 3 * 86400000).toISOString(), reservationInfo: { name: 'Reader', address: 'London', untilDate: new Date(Date.now() + 3 * 86400000).toISOString(), email: 'user@example.com' } },
      { id: crypto.randomUUID(), title: 'To Kill a Mockingbird', author: 'Harper Lee', description: 'Justice and racial inequality in the Deep South.', coverUrl: 'https://images.unsplash.com/photo-1528207776546-365bb710ee93?w=600&q=80&auto=format&fit=crop', reserved: false },
      { id: crypto.randomUUID(), title: 'The Great Gatsby', author: 'F. Scott Fitzgerald', description: 'Wealth, love, and the American Dream.', coverUrl: 'https://images.unsplash.com/photo-1532012197267-da84d127e765?w=600&q=80&auto=format&fit=crop', reserved: false },
      { id: crypto.randomUUID(), title: 'Brave New World', author: 'Aldous Huxley', description: 'A controlled and conditioned society.', coverUrl: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=600&q=80&auto=format&fit=crop', reserved: false },
      { id: crypto.randomUUID(), title: 'The Catcher in the Rye', author: 'J.D. Salinger', description: 'Holden Caulfield’s journey through alienation.', coverUrl: 'https://images.unsplash.com/photo-1519681393784-d120267933ba?w=600&q=80&auto=format&fit=crop', reserved: false },
      { id: crypto.randomUUID(), title: 'Sapiens', author: 'Yuval Noah Harari', description: 'A brief history of humankind.', coverUrl: 'https://images.unsplash.com/photo-1526318472351-c75fcf070305?w=600&q=80&auto=format&fit=crop', reserved: false },
      { id: crypto.randomUUID(), title: 'The Hobbit', author: 'J.R.R. Tolkien', description: 'Bilbo’s unexpected journey in Middle-earth.', coverUrl: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?w=600&q=80&auto=format&fit=crop', reserved: false },
      { id: crypto.randomUUID(), title: 'Pride and Prejudice', author: 'Jane Austen', description: 'Romance and manners in Regency-era England.', coverUrl: 'https://images.unsplash.com/photo-1495446815901-a7297e633e8d?w=600&q=80&auto=format&fit=crop', reserved: false },
      { id: crypto.randomUUID(), title: 'Moby-Dick', author: 'Herman Melville', description: 'Ahab’s obsessive quest for the white whale.', coverUrl: 'https://images.unsplash.com/photo-1532012197267-da84d127e765?w=600&q=80&auto=format&fit=crop', reserved: false },
    ]);
  }

  private normalizeReservations(list: Book[]): Book[] {
    const now = Date.now();
    return list.map(b => {
      if (b.reserved && b.reservedUntil) {
        const until = Date.parse(b.reservedUntil);
        if (Number.isFinite(until) && until < now) {
          return { ...b, reserved: false, reservedUntil: undefined, reservationInfo: undefined };
        }
      }
      return b;
    });
  }
}
