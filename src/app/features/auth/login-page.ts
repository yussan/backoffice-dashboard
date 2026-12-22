import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { Button } from '../../shared/components/button/button';
import { FormField } from '../../shared/components/form-field/form-field';
import { TextInput } from '../../shared/components/text-input/text-input';
import { ToastService } from '../../shared/components/toast/toast.service';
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
  private readonly toastService = inject(ToastService);

  protected readonly showPassword = signal(false);
  protected readonly submitted = signal(false);

  readonly loginForm = this.formBuilder.nonNullable.group({
    username: ['', [Validators.required, Validators.minLength(3)]],
    password: ['', [Validators.required, Validators.minLength(6)]],
  });

  login(): void {
    this.submitted.set(true);
    if (this.loginForm.invalid) {
      this.loginForm.markAllAsTouched();
      return;
    }

    const { username, password } = this.loginForm.getRawValue();
    if (!this.authService.login(username, password)) {
      this.toastService.show('The username or password is incorrect.', 'error');
      return;
    }

    this.toastService.show('Welcome back!', 'default');
    void this.router.navigateByUrl('/employees');
  }

  togglePasswordVisibility(): void {
    this.showPassword.update((visible) => !visible);
  }

  requestPasswordReset(): void {
    this.toastService.show(
      'For password recovery, contact your system administrator.',
      'warning',
    );
  }
}
