import { DOCUMENT } from '@angular/common';
import { DestroyRef, Injectable, inject, signal } from '@angular/core';
import { NAV_ITEMS } from '../data/portfolio.data';
import { SectionId } from '../models/webfolio.models';

@Injectable({ providedIn: 'root' })
export class ScrollService {
  private readonly doc = inject(DOCUMENT);
  private readonly destroyRef = inject(DestroyRef);

  private readonly progressState = signal(0);
  private readonly scrolledState = signal(false);
  private readonly activeSectionState = signal<SectionId>('home');

  readonly scrollProgress = this.progressState.asReadonly();
  readonly isScrolled = this.scrolledState.asReadonly();
  readonly activeSection = this.activeSectionState.asReadonly();

  private rafPending = false;

  constructor() {
    if (typeof window !== 'undefined') {
      const onScrollOrResize = () => {
        if (this.rafPending) return;
        this.rafPending = true;
        requestAnimationFrame(() => {
          this.rafPending = false;
          this.syncScrollState();
        });
      };

      window.addEventListener('scroll', onScrollOrResize, { passive: true });
      window.addEventListener('resize', onScrollOrResize, { passive: true });
      window.addEventListener('load', onScrollOrResize, { passive: true });

      this.destroyRef.onDestroy(() => {
        window.removeEventListener('scroll', onScrollOrResize);
        window.removeEventListener('resize', onScrollOrResize);
        window.removeEventListener('load', onScrollOrResize);
      });

      queueMicrotask(() => this.syncScrollState());
    }
  }

  scrollToSection(id: SectionId): void {
    const target = this.doc.getElementById(id);
    if (!target) return;

    this.activeSectionState.set(id);
    const reduced =
      typeof window !== 'undefined' &&
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    target.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
  }

  syncScrollState(): void {
    if (typeof window === 'undefined') return;

    const scrollY = window.scrollY;
    const docEl = this.doc.documentElement;
    const maxScroll = Math.max(docEl.scrollHeight - window.innerHeight, 1);
    const pct = Math.min(Math.max((scrollY / maxScroll) * 100, 0), 100);

    this.progressState.set(pct);
    this.scrolledState.set(scrollY > 24);

    let current: SectionId = 'home';
    const probe = scrollY + Math.min(window.innerHeight * 0.28, 200);

    for (const item of NAV_ITEMS) {
      const section = this.doc.getElementById(item.id);
      if (section && section.offsetTop <= probe) {
        current = item.id;
      }
    }

    if (window.innerHeight + scrollY >= docEl.scrollHeight - 40) {
      current = 'contact';
    }

    if (this.activeSectionState() !== current) {
      this.activeSectionState.set(current);
    }
  }
}
