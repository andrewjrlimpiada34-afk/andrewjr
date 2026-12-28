import {
  AfterViewInit,
  Component,
  DestroyRef,
  ElementRef,
  QueryList,
  ViewChild,
  ViewChildren,
  effect,
  inject,
  signal,
} from '@angular/core';
import { NAV_ITEMS, PROFILE } from '../../core/data/portfolio.data';
import { SectionId } from '../../core/models/webfolio.models';
import { ScrollService } from '../../core/services/scroll.service';
import { ThemeService } from '../../core/services/theme.service';
import { RippleDirective } from '../../shared/directives/ripple.directive';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [RippleDirective],
  templateUrl: './header.html',
  styleUrl: './header.scss',
})
export class HeaderComponent implements AfterViewInit {
  protected readonly profile = PROFILE;
  protected readonly navItems = NAV_ITEMS;
  protected readonly scroll = inject(ScrollService);
  protected readonly theme = inject(ThemeService);
  private readonly destroyRef = inject(DestroyRef);

  @ViewChild('desktopNav') private desktopNav?: ElementRef<HTMLElement>;
  @ViewChildren('navLink') private navLinks?: QueryList<ElementRef<HTMLAnchorElement>>;

  protected readonly indicatorLeft = signal(0);
  protected readonly indicatorWidth = signal(72);
  protected readonly indicatorReady = signal(false);

  private morphMeasureTimer: ReturnType<typeof setTimeout> | null = null;

  constructor() {
    effect(() => {
      const active = this.scroll.activeSection();
      const scrolled = this.scroll.isScrolled();
      queueMicrotask(() => this.measureActiveIndicator(active));
      if (scrolled) {
        if (this.morphMeasureTimer) clearTimeout(this.morphMeasureTimer);
        this.morphMeasureTimer = setTimeout(() => this.measureActiveIndicator(active), 360);
      }
    });

    this.destroyRef.onDestroy(() => {
      if (this.morphMeasureTimer) clearTimeout(this.morphMeasureTimer);
    });
  }

  ngAfterViewInit(): void {
    this.measureActiveIndicator(this.scroll.activeSection());

    if (typeof window !== 'undefined') {
      const onResize = () => this.measureActiveIndicator(this.scroll.activeSection());
      window.addEventListener('resize', onResize, { passive: true });

      let resizeObserver: ResizeObserver | undefined;
      if (typeof ResizeObserver !== 'undefined' && this.desktopNav?.nativeElement) {
        resizeObserver = new ResizeObserver(() =>
          this.measureActiveIndicator(this.scroll.activeSection())
        );
        resizeObserver.observe(this.desktopNav.nativeElement);
      }

      if (document.fonts && document.fonts.ready) {
        document.fonts.ready.then(() => this.measureActiveIndicator(this.scroll.activeSection()));
      }

      this.destroyRef.onDestroy(() => {
        window.removeEventListener('resize', onResize);
        resizeObserver?.disconnect();
      });
    }
  }

  protected navigateTo(event: Event, sectionId: SectionId): void {
    event.preventDefault();
    this.scroll.scrollToSection(sectionId);
  }

  protected scrollDownFromNotch(): void {
    this.scroll.scrollToSection('about');
  }

  private measureActiveIndicator(activeId: SectionId): void {
    if (!this.navLinks || typeof window === 'undefined' || window.innerWidth < 768) {
      return;
    }

    const activeEl = this.navLinks.find(
      (ref) => ref.nativeElement.dataset['section'] === activeId
    )?.nativeElement;

    if (!activeEl) return;

    const width = activeEl.offsetWidth;
    if (width <= 0) return;

    this.indicatorWidth.set(width);
    this.indicatorLeft.set(activeEl.offsetLeft - 4);
    this.indicatorReady.set(true);
  }
}
