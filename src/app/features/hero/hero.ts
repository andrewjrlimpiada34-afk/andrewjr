import { AfterViewInit, Component, DestroyRef, ElementRef, ViewChild, inject } from '@angular/core';
import { FOLDERS_DATA, PROFILE, TOTAL_PROJECTS_COUNT } from '../../core/data/portfolio.data';
import { SectionId } from '../../core/models/webfolio.models';
import { CvService } from '../../core/services/cv.service';
import { ScrollService } from '../../core/services/scroll.service';
import { RippleDirective } from '../../shared/directives/ripple.directive';

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [RippleDirective],
  templateUrl: './hero.html',
  styleUrl: './hero.scss',
})
export class HeroComponent implements AfterViewInit {
  protected readonly profile = PROFILE;
  protected readonly folderCount = FOLDERS_DATA.length;
  protected readonly projectCount = TOTAL_PROJECTS_COUNT;

  protected readonly cv = inject(CvService);
  private readonly scroll = inject(ScrollService);
  private readonly destroyRef = inject(DestroyRef);

  @ViewChild('heroGeoStage') private heroGeoStage?: ElementRef<HTMLElement>;

  ngAfterViewInit(): void {
    if (typeof window === 'undefined' || !this.heroGeoStage?.nativeElement) {
      return;
    }

    const prefersReduced =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const finePointer =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(hover: hover) and (pointer: fine)').matches;

    if (prefersReduced || !finePointer) {
      return;
    }

    const stageEl = this.heroGeoStage.nativeElement;
    let tx = 0;
    let ty = 0;
    let cx = 0;
    let cy = 0;
    let frameId = 0;
    let alive = true;

    const onMouseMove = (event: MouseEvent) => {
      if (window.innerWidth < 960) {
        tx = 0;
        ty = 0;
        return;
      }
      tx = (event.clientX / window.innerWidth - 0.5) * 16;
      ty = (event.clientY / window.innerHeight - 0.5) * 16;
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });

    const animate = () => {
      if (!alive) return;
      cx += (tx - cx) * 0.08;
      cy += (ty - cy) * 0.08;
      const sy = Math.min(window.scrollY * 0.06, 32);
      stageEl.style.transform = `translate3d(${cx.toFixed(2)}px, ${(cy + sy).toFixed(2)}px, 0)`;
      frameId = requestAnimationFrame(animate);
    };

    frameId = requestAnimationFrame(animate);

    this.destroyRef.onDestroy(() => {
      alive = false;
      cancelAnimationFrame(frameId);
      window.removeEventListener('mousemove', onMouseMove);
    });
  }

  protected navigateTo(event: Event, sectionId: SectionId): void {
    event.preventDefault();
    this.scroll.scrollToSection(sectionId);
  }
}
