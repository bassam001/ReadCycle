import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./features/books/pages/books-page.component').then(m => m.BooksPageComponent),
  },
  {
    path: 'book/:id',
    loadComponent: () => import('./features/books/components/book-detail/book-detail.component').then(m => m.BookDetailComponent),
  },
  {
    path: 'book/:id/reserve',
    loadComponent: () => import('./features/borrow/components/borrow-form.component').then(m => m.BorrowFormComponent),
  },
  {
    path: 'admin/add',
    loadComponent: () => import('./features/books/pages/admin-add-book.component').then(m => m.AdminAddBookComponent),
  },
  { path: '**', redirectTo: '' },
];
