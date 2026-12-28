import { DOCUMENT } from '@angular/common';
import { Injectable, inject } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class ScrollLockService {
  private readonly doc = inject(DOCUMENT);
  private lockCount = 0;

  lock(): void {
    this.lockCount++;
    if (this.lockCount === 1) {
      this.doc.documentElement.classList.add('modal-scroll-locked');
      this.doc.body.classList.add('modal-scroll-locked');
    }
  }

  unlock(): void {
    if (this.lockCount <= 0) return;
    this.lockCount--;
    if (this.lockCount === 0) {
      this.doc.documentElement.classList.remove('modal-scroll-locked');
      this.doc.body.classList.remove('modal-scroll-locked');
    }
  }
}
