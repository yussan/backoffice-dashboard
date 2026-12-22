import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { Button } from '../../shared/components/button/button';
import { FormField } from '../../shared/components/form-field/form-field';
import { TextInput } from '../../shared/components/text-input/text-input';
import { AuthService } from './auth.service';

@Component({
  selector: 'app-login-page',
  imports: [Button, FormField, ReactiveFormsModule, TextInput],
  templateUrl: './login-page.html',
})
export class LoginPage {
  private readonly formBuilder = inject(FormBuilder);
  private readonly authService = inject(AuthService);
  private readonly router = inject(Router);

  protected readonly showPassword = signal(false);
  protected readonly submitted = signal(false);
  protected readonly recoveryMessage = signal('');
  protected readonly loginError = signal('');

  readonly loginForm = this.formBuilder.nonNullable.group({
    username: ['', [Validators.required, Validators.minLength(3)]],
    password: ['', [Validators.required, Validators.minLength(6)]],
  });

  login(): void {
    this.submitted.set(true);
    this.recoveryMessage.set('');
    this.loginError.set('');
    if (this.loginForm.invalid) {
      this.loginForm.markAllAsTouched();
      return;
    }

    const { username, password } = this.loginForm.getRawValue();
    if (!this.authService.login(username, password)) {
      this.loginError.set('The username or password is incorrect.');
      return;
    }

    void this.router.navigateByUrl('/employees');
  }

  togglePasswordVisibility(): void {
    this.showPassword.update((visible) => !visible);
  }

  requestPasswordReset(): void {
    this.recoveryMessage.set('For password recovery, contact your system administrator.');
  }
}
