import { Directive, ElementRef, HostListener, Input, Renderer2 } from '@angular/core';

@Directive({ selector: '[uiHighlight]', standalone: true })
export class HighlightDirective {
  @Input('uiHighlight') color: string = '#fef3c7';
  constructor(private el: ElementRef, private r: Renderer2) {}
  @HostListener('mouseenter') onEnter() { this.r.setStyle(this.el.nativeElement, 'background', this.color); }
  @HostListener('mouseleave') onLeave() { this.r.removeStyle(this.el.nativeElement, 'background'); }
}

