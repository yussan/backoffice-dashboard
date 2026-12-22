import { TestBed } from '@angular/core/testing';
import { vi } from 'vitest';
import { ToastService } from './toast.service';

describe('ToastService', () => {
  afterEach(() => {
    vi.useRealTimers();
  });

  it('shows a typed toast and dismisses it after the default duration', () => {
    vi.useFakeTimers();
    TestBed.configureTestingModule({});
    const toastService = TestBed.inject(ToastService);

    toastService.show('Please review this value.', 'warning');

    expect(toastService.currentToast()).toEqual({
      id: 1,
      message: 'Please review this value.',
      type: 'warning',
    });

    vi.advanceTimersByTime(3000);
    expect(toastService.currentToast()).toBeNull();
  });

  it('uses the default type and allows manual dismissal', () => {
    TestBed.configureTestingModule({});
    const toastService = TestBed.inject(ToastService);

    toastService.show('Saved.');

    expect(toastService.currentToast()?.type).toBe('default');
    toastService.dismiss();
    expect(toastService.currentToast()).toBeNull();
  });
});
