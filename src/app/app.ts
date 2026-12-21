import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-root',
  imports: [ReactiveFormsModule],
  templateUrl: './app.html',
})
export class App {
  private readonly formBuilder = inject(FormBuilder);

  protected readonly isLoggedIn = signal(false);
  protected readonly showPassword = signal(false);
  protected readonly submitted = signal(false);
  protected readonly accountName = signal('User');
  protected readonly recoveryMessage = signal('');

  readonly loginForm = this.formBuilder.nonNullable.group({
    username: ['', [Validators.required, Validators.minLength(3)]],
    password: ['', [Validators.required, Validators.minLength(6)]],
  });

  login(): void {
    this.submitted.set(true);
    this.recoveryMessage.set('');

    if (this.loginForm.invalid) {
      this.loginForm.markAllAsTouched();
      return;
    }

    const username = this.loginForm.controls.username.value.trim();
    this.accountName.set(username);
    this.isLoggedIn.set(true);
  }

  logout(): void {
    this.isLoggedIn.set(false);
    this.submitted.set(false);
    this.showPassword.set(false);
    this.recoveryMessage.set('');
    this.accountName.set('User');
    this.loginForm.reset();
  }

  togglePasswordVisibility(): void {
    this.showPassword.update((visible) => !visible);
  }

  requestPasswordReset(): void {
    this.recoveryMessage.set('For password recovery, contact your system administrator.');
  }
}
