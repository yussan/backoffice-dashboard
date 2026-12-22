import { Component, ElementRef, HostListener, computed, inject, input, output, signal } from '@angular/core';

export interface FilterSelectOption {
  label: string;
  value: string;
}

@Component({
  selector: 'app-filter-select',
  templateUrl: './filter-select.html',
  styleUrl: './filter-select.css',
})
export class FilterSelect {
  private readonly elementRef = inject(ElementRef<HTMLElement>);

  readonly id = input.required<string>();
  readonly ariaLabel = input.required<string>();
  readonly searchLabel = input.required<string>();
  readonly searchPlaceholder = input.required<string>();
  readonly placeholder = input.required<string>();
  readonly options = input.required<readonly FilterSelectOption[]>();
  readonly value = input('');
  readonly invalid = input(false);
  readonly describedBy = input<string | undefined>();
  readonly selectionChange = output<string>();

  protected readonly isOpen = signal(false);
  protected readonly searchQuery = signal('');
  protected readonly filteredOptions = computed(() => {
    const query = this.searchQuery().trim().toLowerCase();
    return this.options().filter((option) => option.label.toLowerCase().includes(query));
  });
  protected readonly selectedLabel = computed(
    () => this.options().find((option) => option.value === this.value())?.label ?? this.placeholder(),
  );

  toggle(): void {
    this.isOpen.update((isOpen) => !isOpen);
    if (!this.isOpen()) {
      this.searchQuery.set('');
    }
  }

  close(): void {
    this.isOpen.set(false);
    this.searchQuery.set('');
  }

  @HostListener('document:click', ['$event'])
  closeWhenClickingOutside(event: MouseEvent): void {
    const target = event.target;
    if (this.isOpen() && target instanceof Node && !this.elementRef.nativeElement.contains(target)) {
      this.close();
    }
  }

  updateSearch(event: Event): void {
    const input = event.target;
    if (input instanceof HTMLInputElement) {
      this.searchQuery.set(input.value);
    }
  }

  select(value: string): void {
    this.selectionChange.emit(value);
    this.close();
  }
}
