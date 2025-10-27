import { Component, signal, computed, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, RouterLink, FormsModule],
  templateUrl: './header.component.html',
  styleUrl: './header.component.css',
})
export class HeaderComponent {
  private readonly auth = inject(AuthService);
  readonly user = this.auth.user;
  readonly isLoggedIn = computed(() => !!this.user());

  // simple admin login form state
  showLogin = signal(false);
  email = '';
  password = '';

  login() {
    if (this.email.trim() && this.password.trim()) {
      // demo-only auth; replace with API later
      const ok = (this.email === 'admin@example.com' && this.password === 'admin123');
      if (ok) {
        this.auth.login({ id: 'admin', name: 'Admin', email: this.email, token: 'demo-token', roles: ['admin'] });
        this.showLogin.set(false);
        this.email = this.password = '';
      }
    }
  }

  logout() { this.auth.logout(); }
}
