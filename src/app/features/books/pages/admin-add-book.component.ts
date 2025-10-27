import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { BookService } from '../services/book.service';

@Component({
  selector: 'app-admin-add-book',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './admin-add-book.component.html',
  styleUrl: './admin-add-book.component.css',
})
export class AdminAddBookComponent {
  title = '';
  author = '';
  description = '';
  coverUrl = '';
  constructor(private readonly svc: BookService, private router: Router) {}
  submit() {
    if (!this.title || !this.author) return;
    const id = this.svc.addBook({ title: this.title, author: this.author, description: this.description || undefined, coverUrl: this.coverUrl || undefined } as any);
    this.router.navigate(['/book', id]);
  }
}

