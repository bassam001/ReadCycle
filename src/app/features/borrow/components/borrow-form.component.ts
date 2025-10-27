import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { BookService } from '../../books/services/book.service';

@Component({
  selector: 'app-borrow-form',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './borrow-form.component.html',
  styleUrl: './borrow-form.component.css',
})
export class BorrowFormComponent {
  name = '';
  address = '';
  email = '';
  phone = '';
  untilDate = '';
  id!: string;
  constructor(private readonly svc: BookService, private route: ActivatedRoute, private router: Router) {
    this.id = this.route.snapshot.paramMap.get('id')!;
  }
  submit() {
    if (!this.name || !this.address || !this.untilDate) return;
    this.svc.reserveBook(this.id, { name: this.name, address: this.address, email: this.email || undefined, phone: this.phone || undefined, untilDate: this.untilDate });
    this.router.navigate(['/book', this.id]);
  }
}

