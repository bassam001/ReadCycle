import { Component, Signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { Location } from '@angular/common';
import { BookService } from '../../services/book.service';

@Component({
  selector: 'app-book-detail',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './book-detail.component.html',
  styleUrl: './book-detail.component.css',
})
export class BookDetailComponent {
  id!: string;
  readonly book!: Signal<import('../../../../core/models/book.model').Book | undefined>;
  constructor(private readonly svc: BookService, private route: ActivatedRoute, private router: Router, private location: Location) {
    this.id = this.route.snapshot.paramMap.get('id')!;
    this.book = computed(() => this.svc.getBook(this.id));
  }
  goBack() { this.location.back(); }
  reserve() { this.router.navigate(['/book', this.id, 'reserve']); }
  cancel() { this.svc.cancelReservation(this.id); }
  formatDate(date?: string) { if (!date) return ''; try { return new Date(date).toLocaleString('en-US'); } catch { return date; } }
}

