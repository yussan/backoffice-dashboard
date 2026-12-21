import { TestBed } from '@angular/core/testing';
import { App } from './app';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
    })
      .compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it('should render full-screen login before authentication', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('input[type="password"]')).toBeTruthy();
    expect(compiled.querySelector('header')).toBeNull();
  });

  it('should not login with invalid credentials', async () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    app.login();
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('header')).toBeNull();
  });

  it('should show the app header after valid login', async () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    app.loginForm.setValue({
      username: 'admin',
      password: 'password',
    });
    app.login();
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('header')).toBeTruthy();
    expect(compiled.textContent).toContain('Welcome back');
  });
});
