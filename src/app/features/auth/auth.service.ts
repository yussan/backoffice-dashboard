import { Injectable, PLATFORM_ID, inject, signal } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import demoUsersJson from './data/users.json';

interface DemoUser {
  username: string;
  password: string;
  level: 'admin';
}

const demoUsers = demoUsersJson as DemoUser[];
const sessionKey = 'backoffice-demo-user';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly platformId = inject(PLATFORM_ID);
  private readonly authenticated = signal(this.hasSession());

  isAuthenticated(): boolean {
    return this.authenticated();
  }

  login(username: string, password: string): boolean {
    const user = demoUsers.find(
      (candidate) =>
        candidate.username === username.trim().toLowerCase() &&
        candidate.password === password &&
        candidate.level === 'admin',
    );

    if (!user) {
      return false;
    }

    if (isPlatformBrowser(this.platformId)) {
      sessionStorage.setItem(sessionKey, user.username);
    }
    this.authenticated.set(true);
    return true;
  }

  logout(): void {
    if (isPlatformBrowser(this.platformId)) {
      sessionStorage.removeItem(sessionKey);
    }
    this.authenticated.set(false);
  }

  private hasSession(): boolean {
    return isPlatformBrowser(this.platformId) && sessionStorage.getItem(sessionKey) === 'admin';
  }
}
