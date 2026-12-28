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
  inject,
  signal,
} from '@angular/core';
import { FOLDERS_DATA, HIGHLIGHTS_DATA, TOTAL_PROJECTS_COUNT } from '../../core/data/portfolio.data';
import { FolderId, InquiryTopic, ProjectItem } from '../../core/models/webfolio.models';
import { InquiryService } from '../../core/services/inquiry.service';
import { ScrollService } from '../../core/services/scroll.service';
import { RippleDirective } from '../../shared/directives/ripple.directive';
import { ScrollRevealDirective } from '../../shared/directives/scroll-reveal.directive';
import { FolderTileComponent } from './folder-tile/folder-tile';
import { HighlightsCarouselComponent } from './highlights-carousel/highlights-carousel';
import { ProjectCardComponent } from './project-card/project-card';
import { ProjectModalComponent } from './project-modal/project-modal';

const ALL_FILTER = 'All';

@Component({
  selector: 'app-works',
  standalone: true,
  imports: [
    RippleDirective,
    ScrollRevealDirective,
    FolderTileComponent,
    HighlightsCarouselComponent,
    ProjectCardComponent,
    ProjectModalComponent,
  ],
  templateUrl: './works.html',
  styleUrl: './works.scss',
})
export class WorksComponent implements AfterViewInit {
  protected readonly highlights = HIGHLIGHTS_DATA;
  protected readonly folders = FOLDERS_DATA;
  protected readonly totalProjects = TOTAL_PROJECTS_COUNT;

  @ViewChild('foldersTrack') private foldersTrackRef?: ElementRef<HTMLDivElement>;
  @ViewChildren('folderSlide') private folderSlideRefs?: QueryList<ElementRef<HTMLElement>>;

  private readonly inquiry = inject(InquiryService);
  private readonly scroll = inject(ScrollService);
  private readonly destroyRef = inject(DestroyRef);

  // Mobile centered folder carousel active index
  protected readonly mobileFolderIndex = signal(0);
  protected readonly canPrevFolder = computed(() => this.mobileFolderIndex() > 0);
  protected readonly canNextFolder = computed(
    () => this.mobileFolderIndex() < this.folders.length - 1
  );

  // Folder opening/closing state machine (strictly one open folder at a time; back returns to folders)
  protected readonly activeFolderId = signal<FolderId | null>(null);
  protected readonly activeFilter = signal<string>(ALL_FILTER);
  protected readonly openingFolderId = signal<FolderId | null>(null);
  protected readonly closingBounceId = signal<FolderId | null>(null);
  protected readonly gridLeaving = signal(false);
  protected readonly gridHidden = signal(false);
  protected readonly panelVisible = signal(false);
  protected readonly panelActive = signal(false);
  protected readonly panelClosing = signal(false);
  protected readonly cardsTucking = signal(false);
  protected readonly selectedProject = signal<ProjectItem | null>(null);

  protected readonly activeFolder = computed(() => {
    const id = this.activeFolderId();
    return id ? (this.folders.find((folder) => folder.id === id) ?? null) : null;
  });

  // In-folder filter options derived cleanly from the opened folder's projects
  protected readonly folderFilters = computed<readonly string[]>(() => {
    const folder = this.activeFolder();
    if (!folder) return [ALL_FILTER];

    const groups = new Set<string>();
    for (const project of folder.projects) {
      groups.add(project.filterGroup);
    }
    return [ALL_FILTER, ...groups];
  });

  protected readonly filteredProjects = computed<readonly ProjectItem[]>(() => {
    const folder = this.activeFolder();
    if (!folder) return [];

    const filter = this.activeFilter();
    if (filter === ALL_FILTER) return folder.projects;
    return folder.projects.filter((project) => project.filterGroup === filter);
  });

  private isTransitioning = false;
  private folderScrollRaf = false;
  private readonly timers = new Set<ReturnType<typeof setTimeout>>();

  constructor() {
    this.destroyRef.onDestroy(() => {
      this.timers.forEach((timer) => clearTimeout(timer));
      this.timers.clear();
    });
  }

  ngAfterViewInit(): void {
    if (typeof window === 'undefined') return;
    const onResize = () => this.syncMobileFolderFromScroll();
    window.addEventListener('resize', onResize, { passive: true });
    this.destroyRef.onDestroy(() => window.removeEventListener('resize', onResize));
  }

  @HostListener('document:keydown.escape')
  onEscape(): void {
    if (this.selectedProject()) {
      this.closeProjectModal();
    } else if (this.activeFolderId()) {
      this.closeFolder();
    }
  }

  protected onFolderTileOpen(folderId: FolderId, index: number): void {
    // On narrow mobile carousel, tapping an off-center peeking folder smoothly centers it first
    const isMobileCarousel = typeof window !== 'undefined' && window.innerWidth < 620;
    if (isMobileCarousel && index !== this.mobileFolderIndex()) {
      this.scrollToMobileFolder(index);
      return;
    }
    this.openFolder(folderId);
  }

  protected stepMobileFolder(delta: -1 | 1): void {
    const next = Math.min(Math.max(this.mobileFolderIndex() + delta, 0), this.folders.length - 1);
    this.scrollToMobileFolder(next);
  }

  protected scrollToMobileFolder(index: number): void {
    this.mobileFolderIndex.set(index);
    const track = this.foldersTrackRef?.nativeElement;
    const slides = this.folderSlideRefs?.toArray();
    if (!track || !slides?.[index]) return;

    const slide = slides[index].nativeElement;
    const targetLeft = slide.offsetLeft - (track.clientWidth - slide.offsetWidth) / 2;
    const reduced =
      typeof window !== 'undefined' &&
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (typeof track.scrollTo === 'function') {
      track.scrollTo({
        left: Math.max(targetLeft, 0),
        behavior: reduced ? 'auto' : 'smooth',
      });
    } else {
      track.scrollLeft = Math.max(targetLeft, 0);
    }
  }

  protected onFoldersTrackScroll(): void {
    if (this.folderScrollRaf) return;
    this.folderScrollRaf = true;
    requestAnimationFrame(() => {
      this.folderScrollRaf = false;
      this.syncMobileFolderFromScroll();
    });
  }

  protected openFolder(folderId: FolderId): void {
    if (this.isTransitioning) return;
    if (!this.folders.some((f) => f.id === folderId)) return;

    this.isTransitioning = true;
    this.openingFolderId.set(folderId);

    this.schedule(() => {
      this.gridLeaving.set(true);

      this.schedule(() => {
        this.gridHidden.set(true);
        this.gridLeaving.set(false);
        this.openingFolderId.set(null);

        this.activeFolderId.set(folderId);
        this.activeFilter.set(ALL_FILTER);
        this.cardsTucking.set(false);
        this.panelVisible.set(true);

        requestAnimationFrame(() => {
          this.panelActive.set(true);
          this.isTransitioning = false;
          this.scroll.syncScrollState();
        });
      }, 200);
    }, 360);
  }

  protected setFilter(filter: string): void {
    if (filter === this.activeFilter() || this.isTransitioning) return;

    this.cardsTucking.set(true);
    this.schedule(() => {
      this.activeFilter.set(filter);
      this.cardsTucking.set(false);
    }, 150);
  }

  protected closeFolder(): void {
    const lastId = this.activeFolderId();
    if (!lastId || this.isTransitioning) return;

    this.isTransitioning = true;
    this.cardsTucking.set(true);
    this.panelClosing.set(true);

    this.schedule(() => {
      this.panelVisible.set(false);
      this.panelActive.set(false);
      this.panelClosing.set(false);
      this.cardsTucking.set(false);
      this.activeFolderId.set(null);
      this.activeFilter.set(ALL_FILTER);
      this.gridHidden.set(false);

      const lastIndex = this.folders.findIndex((f) => f.id === lastId);
      if (lastIndex >= 0 && typeof window !== 'undefined' && window.innerWidth < 620) {
        requestAnimationFrame(() => this.scrollToMobileFolder(lastIndex));
      }

      this.closingBounceId.set(lastId);
      this.schedule(() => {
        if (this.closingBounceId() === lastId) {
          this.closingBounceId.set(null);
        }
      }, 500);

      this.isTransitioning = false;
      this.scroll.syncScrollState();
    }, 240);
  }

  protected openProjectModal(project: ProjectItem): void {
    this.selectedProject.set(project);
  }

  protected closeProjectModal(): void {
    this.selectedProject.set(null);
  }

  protected handleProjectInquiry(event: { topic: InquiryTopic; projectTitle: string }): void {
    this.selectedProject.set(null);
    this.inquiry.requestPrefill(event);
    this.scroll.scrollToSection('contact');
  }

  private syncMobileFolderFromScroll(): void {
    if (typeof window === 'undefined' || window.innerWidth >= 620) return;
    const track = this.foldersTrackRef?.nativeElement;
    const slides = this.folderSlideRefs?.toArray();
    if (!track || !slides?.length) return;

    const viewportCenter = track.scrollLeft + track.clientWidth / 2;
    let closestIdx = 0;
    let closestDist = Number.POSITIVE_INFINITY;

    slides.forEach((ref, idx) => {
      const el = ref.nativeElement;
      const slideCenter = el.offsetLeft + el.offsetWidth / 2;
      const dist = Math.abs(slideCenter - viewportCenter);
      if (dist < closestDist) {
        closestDist = dist;
        closestIdx = idx;
      }
    });

    if (this.mobileFolderIndex() !== closestIdx) {
      this.mobileFolderIndex.set(closestIdx);
    }
  }

  private schedule(fn: () => void, delayMs: number): void {
    const timer = setTimeout(() => {
      this.timers.delete(timer);
      fn();
    }, delayMs);
    this.timers.add(timer);
  }
}
