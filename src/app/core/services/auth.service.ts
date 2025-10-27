import { Injectable, signal } from '@angular/core';
import { User } from '../models/user.model';

@Injectable({ providedIn: 'root' })
export class AuthService {
  readonly user = signal<User | null>(this.load());

  login(fakeUser: User) {
    this.user.set(fakeUser);
    localStorage.setItem('auth_user', JSON.stringify(fakeUser));
  }

  logout() {
    this.user.set(null);
    localStorage.removeItem('auth_user');
  }

  get token(): string | undefined {
    return this.user()?.token || undefined;
  }

  private load(): User | null {
    try {
      const raw = localStorage.getItem('auth_user');
      return raw ? (JSON.parse(raw) as User) : null;
    } catch {
      return null;
    }
  }
}

