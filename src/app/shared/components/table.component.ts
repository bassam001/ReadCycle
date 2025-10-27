import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'ui-table',
  standalone: true,
  imports: [CommonModule],
  template: `
    <table class="table">
      <thead><tr><th *ngFor="let h of headers">{{h}}</th></tr></thead>
      <tbody><ng-content></ng-content></tbody>
    </table>
  `,
  styles: [`.table{width:100%;border-collapse:collapse}.table th,.table td{border:1px solid #eee;padding:.5rem;text-align:start}`]
})
export class TableComponent {
  @Input() headers: string[] = [];
}
