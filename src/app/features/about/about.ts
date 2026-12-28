import { DOCUMENT } from '@angular/common';
import {
  Component,
  DestroyRef,
  ElementRef,
  HostListener,
  ViewChild,
  computed,
  effect,
  inject,
  signal,
} from '@angular/core';
import { PROFILE, PROFILE_STATS, SKILLS_SHOWCASE } from '../../core/data/portfolio.data';
import { ScrollLockService } from '../../core/services/scroll-lock.service';
import { RippleDirective } from '../../shared/directives/ripple.directive';
import { ScrollRevealDirective } from '../../shared/directives/scroll-reveal.directive';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [RippleDirective, ScrollRevealDirective],
  templateUrl: './about.html',
  styleUrl: './about.scss',
})
export class AboutComponent {
  protected readonly profile = PROFILE;
  protected readonly stats = PROFILE_STATS;
  protected readonly skills = SKILLS_SHOWCASE;

  @ViewChild('skillPopupClose') private closeBtn?: ElementRef<HTMLButtonElement>;

  private readonly doc = inject(DOCUMENT);
  private readonly destroyRef = inject(DestroyRef);
  private readonly scrollLock = inject(ScrollLockService);

  protected readonly activeSkillIndex = signal<number | null>(null);
  protected readonly activeSkill = computed(() => {
    const idx = this.activeSkillIndex();
    return idx !== null ? this.skills[idx] : null;
  });

  private isLocked = false;
  private previouslyFocused: HTMLElement | null = null;

  constructor() {
    effect(() => {
      const open = this.activeSkillIndex() !== null;
      if (open) {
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

  @HostListener('document:keydown.escape')
  onEscape(): void {
    if (this.activeSkillIndex() !== null) {
      this.closeSkillPopup();
    }
  }

  protected openSkill(index: number): void {
    this.activeSkillIndex.set(index);
  }

  protected closeSkillPopup(): void {
    this.activeSkillIndex.set(null);
  }

  protected stepSkill(delta: -1 | 1): void {
    const current = this.activeSkillIndex();
    if (current === null) return;
    this.activeSkillIndex.set((current + delta + this.skills.length) % this.skills.length);
  }

  protected onBackdropClick(event: MouseEvent): void {
    if (event.target === event.currentTarget) {
      this.closeSkillPopup();
    }
  }
}
