import { Component, input } from '@angular/core';

@Component({
  selector: 'app-data-table',
  templateUrl: './data-table.html',
})
export class DataTable {
  readonly ariaLabel = input.required<string>();
  readonly minWidth = input('940px');
}
