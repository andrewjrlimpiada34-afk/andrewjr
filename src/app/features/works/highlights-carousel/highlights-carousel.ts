import {
  AfterViewInit,
  Component,
  DestroyRef,
  ElementRef,
  QueryList,
  ViewChild,
  ViewChildren,
  computed,
  inject,
  input,
  signal,
} from '@angular/core';
import { HighlightSnapshot } from '../../../core/models/webfolio.models';
import { RippleDirective } from '../../../shared/directives/ripple.directive';
import { ScrollRevealDirective } from '../../../shared/directives/scroll-reveal.directive';

@Component({
  selector: 'app-highlights-carousel',
  standalone: true,
  imports: [RippleDirective, ScrollRevealDirective],
  templateUrl: './highlights-carousel.html',
  styleUrl: './highlights-carousel.scss',
})
export class HighlightsCarouselComponent implements AfterViewInit {
  readonly items = input.required<readonly HighlightSnapshot[]>();

  @ViewChild('track') private trackRef?: ElementRef<HTMLDivElement>;
  @ViewChildren('slideEl') private slideRefs?: QueryList<ElementRef<HTMLElement>>;
  @ViewChildren('highlightVideo') private videoRefs?: QueryList<ElementRef<HTMLVideoElement>>;

  private readonly destroyRef = inject(DestroyRef);

  protected readonly activeIndex = signal(0);
  protected readonly isDragging = signal(false);
  protected readonly isScrollPaused = signal(false);
  /** Strictly at most ONE highlight video can be unmuted at any time. */
  protected readonly unmutedId = signal<string | null>(null);

  protected readonly canPrev = computed(() => this.activeIndex() > 0);
  protected readonly canNext = computed(() => this.activeIndex() < this.items().length - 1);
  protected readonly counterLabel = computed(() => {
    const total = this.items().length;
    const current = Math.min(this.activeIndex() + 1, total);
    return `${String(current).padStart(2, '0')} / ${String(total).padStart(2, '0')}`;
  });

  private scrollRafPending = false;
  private pointerActive = false;
  private dragStartX = 0;
  private dragStartScrollLeft = 0;
  private scrollResumeTimer: ReturnType<typeof setTimeout> | null = null;
  private readonly visibleVideos = new Set<HTMLVideoElement>();
  private prefersReducedMotion = false;

  ngAfterViewInit(): void {
    const track = this.trackRef?.nativeElement;
    if (!track || typeof window === 'undefined') return;

    this.prefersReducedMotion =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const onResize = () => this.syncActiveFromScroll();
    const onWindowScroll = () => this.pauseVideosWhileScrolling();
    const onVisibilityChange = () => {
      if (document.hidden) {
        this.pauseAllVideos();
      } else {
        this.syncVideoPlayback();
      }
    };

    window.addEventListener('resize', onResize, { passive: true });
    window.addEventListener('scroll', onWindowScroll, { passive: true });
    document.addEventListener('visibilitychange', onVisibilityChange);

    let videoObserver: IntersectionObserver | undefined;
    const videos = this.videoRefs?.toArray().map((ref) => ref.nativeElement) ?? [];

    videos.forEach((video) => {
      video.muted = true;
      video.defaultMuted = true;
    });

    if (typeof IntersectionObserver !== 'undefined' && videos.length > 0) {
      videoObserver = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            const video = entry.target as HTMLVideoElement;
            if (entry.isIntersecting && entry.intersectionRatio >= 0.35) {
              this.visibleVideos.add(video);
            } else {
              this.visibleVideos.delete(video);
              video.pause?.();
              // Auto-mute if the currently unmuted video leaves the viewport
              if (video.dataset['highlightId'] && this.unmutedId() === video.dataset['highlightId']) {
                video.muted = true;
                this.unmutedId.set(null);
              }
            }
          }
          this.syncVideoPlayback();
        },
        { threshold: [0, 0.35, 0.7] }
      );

      videos.forEach((video) => videoObserver?.observe(video));
    } else {
      videos.forEach((video) => this.visibleVideos.add(video));
      this.syncVideoPlayback();
    }

    this.destroyRef.onDestroy(() => {
      window.removeEventListener('resize', onResize);
      window.removeEventListener('scroll', onWindowScroll);
      document.removeEventListener('visibilitychange', onVisibilityChange);
      videoObserver?.disconnect();
      if (this.scrollResumeTimer) clearTimeout(this.scrollResumeTimer);
      this.pauseAllVideos();
    });
  }

  protected toggleMute(event: Event, itemId: string): void {
    event.stopPropagation();
    const nextUnmuted = this.unmutedId() === itemId ? null : itemId;
    this.unmutedId.set(nextUnmuted);

    this.videoRefs?.forEach((ref) => {
      const video = ref.nativeElement;
      const isTarget = video.dataset['highlightId'] === nextUnmuted;
      video.muted = !isTarget;

      if (isTarget && typeof video.play === 'function') {
        const playPromise = video.play();
        if (playPromise && typeof playPromise.catch === 'function') {
          playPromise.catch(() => {});
        }
      }
    });
  }

  protected stopDragPropagation(event: Event): void {
    event.stopPropagation();
  }

  protected scrollByStep(delta: -1 | 1): void {
    const next = Math.min(Math.max(this.activeIndex() + delta, 0), this.items().length - 1);
    this.scrollToIndex(next);
  }

  protected scrollToIndex(index: number): void {
    const track = this.trackRef?.nativeElement;
    const slides = this.slideRefs?.toArray();
    if (!track || !slides || !slides[index]) {
      this.activeIndex.set(index);
      return;
    }

    const slide = slides[index].nativeElement;
    const targetLeft = slide.offsetLeft - track.offsetLeft;
    this.pauseVideosWhileScrolling();
    this.activeIndex.set(index);

    if (typeof track.scrollTo === 'function') {
      track.scrollTo({
        left: Math.max(targetLeft, 0),
        behavior: this.prefersReducedMotion ? 'auto' : 'smooth',
      });
    } else {
      track.scrollLeft = Math.max(targetLeft, 0);
    }
  }

  protected onTrackScroll(): void {
    this.pauseVideosWhileScrolling();
    if (this.scrollRafPending) return;
    this.scrollRafPending = true;
    requestAnimationFrame(() => {
      this.scrollRafPending = false;
      this.syncActiveFromScroll();
    });
  }

  protected onTrackKeydown(event: KeyboardEvent): void {
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      this.scrollByStep(1);
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      this.scrollByStep(-1);
    } else if (event.key === 'Home') {
      event.preventDefault();
      this.scrollToIndex(0);
    } else if (event.key === 'End') {
      event.preventDefault();
      this.scrollToIndex(this.items().length - 1);
    }
  }

  protected onPointerDown(event: PointerEvent): void {
    if (event.pointerType !== 'mouse' || event.button !== 0) return;
    const track = this.trackRef?.nativeElement;
    if (!track) return;

    this.pointerActive = true;
    this.isDragging.set(true);
    this.pauseVideosWhileScrolling();
    this.dragStartX = event.clientX;
    this.dragStartScrollLeft = track.scrollLeft;
    track.setPointerCapture?.(event.pointerId);
  }

  protected onPointerMove(event: PointerEvent): void {
    if (!this.pointerActive) return;
    const track = this.trackRef?.nativeElement;
    if (!track) return;

    const deltaX = event.clientX - this.dragStartX;
    track.scrollLeft = this.dragStartScrollLeft - deltaX;
  }

  protected onPointerUp(event: PointerEvent): void {
    if (!this.pointerActive) return;
    this.pointerActive = false;
    this.isDragging.set(false);
    this.trackRef?.nativeElement.releasePointerCapture?.(event.pointerId);
    this.syncActiveFromScroll();
    this.scheduleVideoResume();
  }

  private pauseVideosWhileScrolling(): void {
    this.isScrollPaused.set(true);
    this.pauseAllVideos();
    this.scheduleVideoResume();
  }

  private scheduleVideoResume(): void {
    if (this.scrollResumeTimer) clearTimeout(this.scrollResumeTimer);
    this.scrollResumeTimer = setTimeout(() => {
      this.scrollResumeTimer = null;
      if (this.pointerActive) return;
      this.isScrollPaused.set(false);
      this.syncVideoPlayback();
    }, 240);
  }

  private pauseAllVideos(): void {
    this.videoRefs?.forEach((ref) => {
      const video = ref.nativeElement;
      if (typeof video.pause === 'function') {
        video.pause();
      }
    });
  }

  private syncVideoPlayback(): void {
    if (this.prefersReducedMotion || this.isScrollPaused() || this.pointerActive || document.hidden) {
      this.pauseAllVideos();
      return;
    }

    const activeUnmuted = this.unmutedId();

    this.videoRefs?.forEach((ref) => {
      const video = ref.nativeElement;
      const isUnmuted = video.dataset['highlightId'] === activeUnmuted;
      video.muted = !isUnmuted;

      if (this.visibleVideos.has(video)) {
        if (typeof video.play === 'function') {
          const playPromise = video.play();
          if (playPromise && typeof playPromise.catch === 'function') {
            playPromise.catch(() => {});
          }
        }
      } else if (typeof video.pause === 'function') {
        video.pause();
      }
    });
  }

  private syncActiveFromScroll(): void {
    const track = this.trackRef?.nativeElement;
    const slides = this.slideRefs?.toArray();
    if (!track || !slides?.length) return;

    const maxScroll = track.scrollWidth - track.clientWidth;
    if (maxScroll > 0 && track.scrollLeft >= maxScroll - 12) {
      this.activeIndex.set(slides.length - 1);
      return;
    }

    const currentLeft = track.scrollLeft + track.offsetLeft;
    let closestIdx = 0;
    let closestDist = Number.POSITIVE_INFINITY;

    slides.forEach((ref, idx) => {
      const dist = Math.abs(ref.nativeElement.offsetLeft - currentLeft);
      if (dist < closestDist) {
        closestDist = dist;
        closestIdx = idx;
      }
    });

    if (this.activeIndex() !== closestIdx) {
      this.activeIndex.set(closestIdx);
    }
  }
}
