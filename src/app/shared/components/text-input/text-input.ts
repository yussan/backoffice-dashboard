import { Component, forwardRef, input } from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';

type TextInputType = 'text' | 'email' | 'password' | 'date' | 'number';

@Component({
  selector: 'app-text-input',
  templateUrl: './text-input.html',
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => TextInput),
      multi: true,
    },
  ],
})
export class TextInput implements ControlValueAccessor {
  readonly id = input.required<string>();
  readonly type = input<TextInputType>('text');
  readonly placeholder = input('');
  readonly autocomplete = input<string | undefined>(undefined);
  readonly min = input<number | undefined>(undefined);
  readonly max = input<string | number | undefined>(undefined);
  readonly step = input<number | 'any' | undefined>(undefined);
  readonly invalid = input(false);
  readonly describedBy = input<string | undefined>(undefined);
  readonly hasAction = input(false);

  protected value = '';
  protected disabled = false;

  private onChange: (value: string | number | null) => void = () => {};
  private onTouched: () => void = () => {};

  writeValue(value: unknown): void {
    this.value = value == null ? '' : String(value);
  }

  registerOnChange(fn: (value: string | number | null) => void): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: () => void): void {
    this.onTouched = fn;
  }

  setDisabledState(isDisabled: boolean): void {
    this.disabled = isDisabled;
  }

  protected handleInput(event: Event): void {
    const target = event.target;
    if (!(target instanceof HTMLInputElement)) {
      return;
    }

    this.value = target.value;
    this.onChange(
      this.type() === 'number'
        ? target.value === ''
          ? null
          : target.valueAsNumber
        : target.value,
    );
  }

  protected markTouched(): void {
    this.onTouched();
  }
}
