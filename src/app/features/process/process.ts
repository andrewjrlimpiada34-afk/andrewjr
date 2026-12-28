import { DOCUMENT } from '@angular/common';
import {
  AfterViewInit,
  Component,
  DestroyRef,
  ElementRef,
  HostListener,
  QueryList,
  ViewChild,
  ViewChildren,
  computed,
  effect,
  inject,
  signal,
} from '@angular/core';
import { PROCESS_GALLERY, PROCESS_STEPS } from '../../core/data/portfolio.data';
import { ScrollLockService } from '../../core/services/scroll-lock.service';
import { RippleDirective } from '../../shared/directives/ripple.directive';
import { ScrollRevealDirective } from '../../shared/directives/scroll-reveal.directive';

@Component({
  selector: 'app-process',
  standalone: true,
  imports: [RippleDirective, ScrollRevealDirective],
  templateUrl: './process.html',
  styleUrl: './process.scss',
})
export class ProcessComponent implements AfterViewInit {
  protected readonly steps = PROCESS_STEPS;
  protected readonly photos = PROCESS_GALLERY;

  @ViewChild('processSection') private sectionRef?: ElementRef<HTMLElement>;
  @ViewChild('circleTrack') private circleTrackRef?: ElementRef<HTMLDivElement>;
  @ViewChildren('circleSlide') private circleSlideRefs?: QueryList<ElementRef<HTMLElement>>;
  @ViewChild('stepPopupClose') private popupCloseBtn?: ElementRef<HTMLButtonElement>;

  private readonly doc = inject(DOCUMENT);
  private readonly destroyRef = inject(DestroyRef);
  private readonly scrollLock = inject(ScrollLockService);

  protected readonly activeIndex = signal(0);
  protected readonly displayedIndex = signal(0);
  protected readonly isSwitching = signal(false);
  protected readonly photosInView = signal(false);

  // Mobile circular carousel + popup state
  protected readonly mobileStepIndex = signal(0);
  protected readonly popupStepIndex = signal<number | null>(null);

  protected readonly activeStep = computed(() => this.steps[this.displayedIndex()]);
  protected readonly popupStep = computed(() => {
    const idx = this.popupStepIndex();
    return idx !== null ? this.steps[idx] : null;
  });
  protected readonly canPrevCircle = computed(() => this.mobileStepIndex() > 0);
  protected readonly canNextCircle = computed(() => this.mobileStepIndex() < this.steps.length - 1);

  private switchTimer: ReturnType<typeof setTimeout> | null = null;
  private circleScrollRaf = false;
  private isLocked = false;
  private previouslyFocused: HTMLElement | null = null;

  constructor() {
    effect(() => {
      const open = this.popupStepIndex() !== null;
      if (open) {
        this.previouslyFocused = this.doc.activeElement as HTMLElement | null;
        if (!this.isLocked) {
          this.scrollLock.lock();
          this.isLocked = true;
        }
        queueMicrotask(() => this.popupCloseBtn?.nativeElement.focus());
      } else {
        if (this.isLocked) {
          this.scrollLock.unlock();
          this.isLocked = false;
        }
        if (this.previouslyFocused && typeof this.previouslyFocused.focus === 'function') {
          this.previouslyFocused.focus();
          this.previouslyFocused = null;
        }
      }
    });

    this.destroyRef.onDestroy(() => {
      if (this.switchTimer) clearTimeout(this.switchTimer);
      if (this.isLocked) {
        this.scrollLock.unlock();
        this.isLocked = false;
      }
    });
  }

  @HostListener('document:keydown.escape')
  onEscape(): void {
    if (this.popupStepIndex() !== null) {
      this.closeStepPopup();
    }
  }

  ngAfterViewInit(): void {
    const el = this.sectionRef?.nativeElement;
    if (!el || typeof window === 'undefined') {
      this.photosInView.set(true);
      return;
    }

    const reduced =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (reduced || typeof IntersectionObserver === 'undefined') {
      this.photosInView.set(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            this.photosInView.set(true);
          } else if (entry.boundingClientRect.top > window.innerHeight * 0.95) {
            this.photosInView.set(false);
          }
        }
      },
      { threshold: 0.16, rootMargin: '0px 0px -40px 0px' }
    );

    observer.observe(el);
    this.destroyRef.onDestroy(() => observer.disconnect());
  }

  protected selectStep(index: number): void {
    if (index === this.activeIndex()) return;
    this.activeIndex.set(index);
    this.isSwitching.set(true);

    if (this.switchTimer) clearTimeout(this.switchTimer);
    this.switchTimer = setTimeout(() => {
      this.displayedIndex.set(index);
      this.isSwitching.set(false);
      this.switchTimer = null;
    }, 150);
  }

  protected onStepKeydown(event: KeyboardEvent, index: number): void {
    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
      event.preventDefault();
      this.selectStep((index + 1) % this.steps.length);
    } else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
      event.preventDefault();
      this.selectStep((index - 1 + this.steps.length) % this.steps.length);
    }
  }

  protected openStepPopup(index: number): void {
    this.mobileStepIndex.set(index);
    this.activeIndex.set(index);
    this.displayedIndex.set(index);
    this.popupStepIndex.set(index);
  }

  protected closeStepPopup(): void {
    this.popupStepIndex.set(null);
  }

  protected stepPopupBy(delta: -1 | 1): void {
    const current = this.popupStepIndex();
    if (current === null) return;
    const next = (current + delta + this.steps.length) % this.steps.length;
    this.popupStepIndex.set(next);
    this.mobileStepIndex.set(next);
    this.scrollToCircle(next);
  }

  protected onPopupBackdropClick(event: MouseEvent): void {
    if (event.target === event.currentTarget) {
      this.closeStepPopup();
    }
  }

  protected stepCircleCarousel(delta: -1 | 1): void {
    const next = Math.min(Math.max(this.mobileStepIndex() + delta, 0), this.steps.length - 1);
    this.scrollToCircle(next);
  }

  protected scrollToCircle(index: number): void {
    this.mobileStepIndex.set(index);
    const track = this.circleTrackRef?.nativeElement;
    const slides = this.circleSlideRefs?.toArray();
    if (!track || !slides?.[index]) return;

    const slide = slides[index].nativeElement;
    const targetLeft = slide.offsetLeft - (track.clientWidth - slide.offsetWidth) / 2;
    if (typeof track.scrollTo === 'function') {
      track.scrollTo({ left: Math.max(targetLeft, 0), behavior: 'smooth' });
    } else {
      track.scrollLeft = Math.max(targetLeft, 0);
    }
  }

  protected onCircleTrackScroll(): void {
    if (this.circleScrollRaf) return;
    this.circleScrollRaf = true;
    requestAnimationFrame(() => {
      this.circleScrollRaf = false;
      const track = this.circleTrackRef?.nativeElement;
      const slides = this.circleSlideRefs?.toArray();
      if (!track || !slides?.length) return;

      const center = track.scrollLeft + track.clientWidth / 2;
      let closestIdx = 0;
      let closestDist = Number.POSITIVE_INFINITY;
      slides.forEach((ref, idx) => {
        const el = ref.nativeElement;
        const dist = Math.abs(el.offsetLeft + el.offsetWidth / 2 - center);
        if (dist < closestDist) {
          closestDist = dist;
          closestIdx = idx;
        }
      });
      if (this.mobileStepIndex() !== closestIdx) {
        this.mobileStepIndex.set(closestIdx);
      }
    });
  }
}
