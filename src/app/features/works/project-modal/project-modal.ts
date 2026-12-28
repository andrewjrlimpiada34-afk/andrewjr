import { DOCUMENT } from '@angular/common';
import {
  Component,
  DestroyRef,
  ElementRef,
  ViewChild,
  computed,
  effect,
  inject,
  input,
  output,
  signal,
} from '@angular/core';
import { InquiryTopic, ProjectItem, ProjectMediaItem } from '../../../core/models/webfolio.models';
import { ScrollLockService } from '../../../core/services/scroll-lock.service';
import { RippleDirective } from '../../../shared/directives/ripple.directive';

@Component({
  selector: 'app-project-modal',
  standalone: true,
  imports: [RippleDirective],
  templateUrl: './project-modal.html',
  styleUrl: './project-modal.scss',
})
export class ProjectModalComponent {
  readonly project = input<ProjectItem | null>(null);
  readonly folderTitle = input('');
  readonly inquiryTopic = input<InquiryTopic>('Web App');

  readonly closed = output<void>();
  readonly inquire = output<{ topic: InquiryTopic; projectTitle: string }>();

  @ViewChild('closeBtn') private closeBtn?: ElementRef<HTMLButtonElement>;

  private readonly doc = inject(DOCUMENT);
  private readonly destroyRef = inject(DestroyRef);
  private readonly scrollLock = inject(ScrollLockService);
  private previouslyFocused: HTMLElement | null = null;
  private isLocked = false;

  protected readonly activeMediaIndex = signal(0);

  protected readonly mediaItems = computed<readonly ProjectMediaItem[]>(() => {
    const item = this.project();
    if (!item) return [];
    if (item.gallery && item.gallery.length > 0) {
      return item.gallery;
    }
    return [
      {
        src: item.artworkSrc,
        alt: item.artworkAlt,
        mediaFit: item.mediaFit ?? 'contain',
      },
    ];
  });

  protected readonly currentMedia = computed<ProjectMediaItem | null>(() => {
    const list = this.mediaItems();
    if (!list.length) return null;
    const idx = Math.min(this.activeMediaIndex(), list.length - 1);
    return list[idx];
  });

  protected readonly hasGallery = computed(() => this.mediaItems().length > 1);

  constructor() {
    effect(() => {
      const current = this.project();
      this.activeMediaIndex.set(0);

      if (current) {
        this.previouslyFocused = this.doc.activeElement as HTMLElement | null;
        if (!this.isLocked) {
          this.scrollLock.lock();
          this.isLocked = true;
        }
        queueMicrotask(() => this.closeBtn?.nativeElement.focus());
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
      if (this.isLocked) {
        this.scrollLock.unlock();
        this.isLocked = false;
      }
    });
  }

  protected stepMedia(delta: -1 | 1): void {
    const total = this.mediaItems().length;
    if (total <= 1) return;
    this.activeMediaIndex.update((i) => (i + delta + total) % total);
  }

  protected selectMedia(index: number): void {
    this.activeMediaIndex.set(index);
  }

  protected onBackdropClick(event: MouseEvent): void {
    if (event.target === event.currentTarget) {
      this.closed.emit();
    }
  }

  protected onInquireClick(event: Event): void {
    event.preventDefault();
    const current = this.project();
    if (!current) return;
    this.inquire.emit({ topic: this.inquiryTopic(), projectTitle: current.title });
  }
}
