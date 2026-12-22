import { Injectable, signal } from '@angular/core';

export type ToastType = 'default' | 'warning' | 'error';

export interface ToastMessage {
  id: number;
  message: string;
  type: ToastType;
}

@Injectable({ providedIn: 'root' })
export class ToastService {
  private timeoutId: ReturnType<typeof setTimeout> | undefined;
  private nextId = 0;

  readonly currentToast = signal<ToastMessage | null>(null);

  show(message: string, type: ToastType = 'default', duration = 3000): void {
    if (this.timeoutId !== undefined) {
      clearTimeout(this.timeoutId);
    }

    const id = ++this.nextId;
    this.currentToast.set({ id, message, type });
    this.timeoutId = setTimeout(() => {
      if (this.currentToast()?.id === id) {
        this.dismiss();
      }
    }, duration);
  }

  dismiss(): void {
    if (this.timeoutId !== undefined) {
      clearTimeout(this.timeoutId);
      this.timeoutId = undefined;
    }
    this.currentToast.set(null);
  }
}
