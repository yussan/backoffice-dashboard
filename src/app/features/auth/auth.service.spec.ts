import { TestBed } from '@angular/core/testing';
import { AuthService } from './auth.service';

describe('AuthService', () => {
  beforeEach(() => {
    sessionStorage.clear();
    TestBed.configureTestingModule({});
  });

  it('authenticates the demo administrator and clears the session on logout', () => {
    const authService = TestBed.inject(AuthService);

    expect(authService.isAuthenticated()).toBe(false);
    expect(authService.login('wrong', 'credentials')).toBe(false);
    expect(authService.isAuthenticated()).toBe(false);
    expect(authService.login('admin', 'Admin@123')).toBe(true);
    expect(authService.isAuthenticated()).toBe(true);

    authService.logout();
    expect(authService.isAuthenticated()).toBe(false);
  });
});
