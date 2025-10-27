import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'ui-button',
  standalone: true,
  imports: [CommonModule],
  template: `<button [type]="type" class="btn" [ngClass]="variant"><ng-content></ng-content></button>`,
  styles: [
    `.btn{padding:.5rem .75rem;border-radius:6px;border:1px solid #ddd;background:#fff;cursor:pointer}
     .primary{background:#2563eb;color:#fff;border-color:#2563eb}
     .warn{background:#fee2e2;color:#991b1b;border-color:#fecaca}`
  ]
})
export class ButtonComponent {
  @Input() type: 'button' | 'submit' = 'button';
  @Input() variant: 'primary' | 'warn' | '' = '';
}
