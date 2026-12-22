import { Component, inject } from '@angular/core';
import { ToastService } from './toast.service';

@Component({
  selector: 'app-toast-viewport',
  templateUrl: './toast-viewport.html',
  styleUrl: './toast-viewport.css',
})
export class ToastViewport {
  protected readonly toastService = inject(ToastService);
}
