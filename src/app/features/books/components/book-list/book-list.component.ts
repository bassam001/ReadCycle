import { Component, Signal, computed, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { BookService } from '../../services/book.service';
import { Book } from '../../../../core/models/book.model';

type Filter = 'all' | 'available' | 'reserved';

@Component({
  selector: 'app-book-list',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './book-list.component.html',
  styleUrl: './book-list.component.css',
})
export class BookListComponent {
  readonly filter = signal<Filter>('all');
  readonly filtered!: Signal<Book[]>;
  constructor(private readonly bookService: BookService) {
    this.filtered = computed(() => {
      const list = this.bookService.books();
      const f = this.filter();
      if (f === 'available') return list.filter(b => !b.reserved);
      if (f === 'reserved') return list.filter(b => b.reserved);
      return list;
    });
  }
  setFilter(f: Filter) { this.filter.set(f); }
  formatDate(date?: string) { if (!date) return ''; try { return new Date(date).toLocaleDateString('en-US'); } catch { return date; } }
}

