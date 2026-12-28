import { DOCUMENT } from '@angular/common';
import { Directive, ElementRef, HostListener, inject } from '@angular/core';

@Directive({
  selector: '[appRipple]',
  standalone: true,
})
export class RippleDirective {
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly doc = inject(DOCUMENT);

  @HostListener('click', ['$event'])
  onClick(event: MouseEvent): void {
    const el = this.host.nativeElement;
    const rect = el.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const ripple = this.doc.createElement('span');

    ripple.className = 'ripple-ink';
    ripple.style.width = `${size}px`;
    ripple.style.height = `${size}px`;

    // Support both pointer clicks and keyboard-triggered clicks
    const isKeyboard = event.clientX === 0 && event.clientY === 0;
    const x = isKeyboard ? rect.width / 2 : event.clientX - rect.left;
    const y = isKeyboard ? rect.height / 2 : event.clientY - rect.top;

    ripple.style.left = `${x - size / 2}px`;
    ripple.style.top = `${y - size / 2}px`;

    el.appendChild(ripple);
    setTimeout(() => ripple.remove(), 580);
  }
}
