import { TestBed } from '@angular/core/testing';
import { App } from './app';
import {
  CONTACT_FORM_CONFIG,
  CV_CONFIG,
  FOLDERS_DATA,
  HIGHLIGHTS_DATA,
  PROCESS_GALLERY,
  PROCESS_STEPS,
  PROFILE,
  SKILLS_SHOWCASE,
} from './core/data/portfolio.data';
import { ProjectItem } from './core/models/webfolio.models';
import { SnackbarService } from './core/services/snackbar.service';
import { ThemeService } from './core/services/theme.service';
import { ProjectModalComponent } from './features/works/project-modal/project-modal';

describe('Formal Webfolio App', () => {
  beforeAll(() => {
    vi.spyOn(HTMLMediaElement.prototype, 'play').mockImplementation(() => Promise.resolve());
    vi.spyOn(HTMLMediaElement.prototype, 'pause').mockImplementation(() => {});
  });

  afterAll(() => {
    vi.restoreAllMocks();
  });

  beforeEach(async () => {
    localStorage.clear();
    document.documentElement.setAttribute('data-theme', 'light');
    await TestBed.configureTestingModule({
      imports: [App],
    }).compileComponents();
  });

  it('creates the formal Webfolio root component', () => {
    const fixture = TestBed.createComponent(App);
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('renders hero portrait, active CV download links in Hero & Footer, and top-most chevron notch header', () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;

    expect(compiled.querySelector('h1')?.textContent).toContain(PROFILE.fullName);

    const portraitImg = compiled.querySelector<HTMLImageElement>('.portrait-img');
    expect(portraitImg?.getAttribute('src')).toBe('assets/images/profile/andrew-portrait.png');

    const header = compiled.querySelector('.site-header');
    expect(header?.classList.contains('is-top')).toBe(true);
    expect(compiled.querySelector('.scroll-notch-btn')).toBeTruthy();

    const heroCv = compiled.querySelector<HTMLAnchorElement>('.cv-download-btn');
    const footerCv = compiled.querySelector<HTMLAnchorElement>('.footer-cv-link');
    expect(heroCv?.getAttribute('href')).toBe(CV_CONFIG.filePath);
    expect(heroCv?.getAttribute('download')).toBe(CV_CONFIG.downloadFileName);
    expect(footerCv?.getAttribute('download')).toBe(CV_CONFIG.downloadFileName);

    for (const id of ['home', 'about', 'works', 'process', 'contact']) {
      expect(compiled.querySelector(`#${id}`)).toBeTruthy();
    }

    const folderButtons = compiled.querySelectorAll('.bare-folder');
    expect(folderButtons.length).toBe(FOLDERS_DATA.length);

    // Mobile folder carousel controls and pagination dots exist
    expect(compiled.querySelectorAll('.folder-carousel-arrow').length).toBe(2);
    expect(compiled.querySelectorAll('.folder-carousel-dot').length).toBe(FOLDERS_DATA.length);
  });

  it('shows download confirmation snackbar when clicking active Download CV link', () => {
    const fixture = TestBed.createComponent(App);
    const snackbar = TestBed.inject(SnackbarService);
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;

    const cvBtn = compiled.querySelector<HTMLAnchorElement>('.cv-download-btn');
    cvBtn?.addEventListener('click', (e) => e.preventDefault());
    cvBtn?.click();
    fixture.detectChanges();

    expect(snackbar.visible()).toBe(true);
    expect(snackbar.message()).toContain(CV_CONFIG.downloadFileName);
  });

  it('renders Highlights videos & snapshots with pause-on-scroll and manual carousel controls', () => {
    vi.useFakeTimers();
    try {
      const fixture = TestBed.createComponent(App);
      fixture.detectChanges();
      const compiled = fixture.nativeElement as HTMLElement;

      const worksSection = compiled.querySelector('#works')!;
      const highlightsHeading = worksSection.querySelector('#highlightsHeading')!;
      const categoryHeading = worksSection.querySelector('#worksHeading')!;
      expect(
        highlightsHeading.compareDocumentPosition(categoryHeading) &
          Node.DOCUMENT_POSITION_FOLLOWING
      ).toBeTruthy();

      const cards = worksSection.querySelectorAll('.highlight-card');
      expect(cards.length).toBe(HIGHLIGHTS_DATA.length);

      cards.forEach((card) => {
        expect(card.tagName.toLowerCase()).toBe('figure');
        expect(card.querySelector('a')).toBeNull();
        expect(card.querySelectorAll('button:not(.audio-toggle-btn)').length).toBe(0);
      });

      const videos = worksSection.querySelectorAll<HTMLVideoElement>('video');
      expect(videos.length).toBe(8);
      const audioBtns = worksSection.querySelectorAll<HTMLButtonElement>('.audio-toggle-btn');
      expect(audioBtns.length).toBe(8);

      // Only 1 video at a time can be unmuted
      audioBtns[0].click();
      fixture.detectChanges();
      expect(videos[0].muted).toBe(false);
      expect(videos[1].muted).toBe(true);

      audioBtns[1].click();
      fixture.detectChanges();
      expect(videos[0].muted).toBe(true);
      expect(videos[1].muted).toBe(false);

      // Clicking the active unmuted video mutes it again
      audioBtns[1].click();
      fixture.detectChanges();
      expect(videos[1].muted).toBe(true);

      const pauseSpy = vi.spyOn(videos[0], 'pause').mockImplementation(() => {});

      window.dispatchEvent(new Event('scroll'));
      fixture.detectChanges();
      expect(pauseSpy).toHaveBeenCalled();

      // Carousel itself must never auto-advance slides
      vi.advanceTimersByTime(10000);
      fixture.detectChanges();
      expect(worksSection.querySelector('.carousel-controls .status-chip')?.textContent?.trim()).toBe(
        `01 / 0${HIGHLIGHTS_DATA.length}`
      );

      // Manual Next button advances slide cleanly
      const nextBtn = worksSection.querySelector<HTMLButtonElement>(
        'button[aria-label="Next highlight snapshot"]'
      );
      nextBtn?.click();
      fixture.detectChanges();
      expect(worksSection.querySelector('.carousel-controls .status-chip')?.textContent?.trim()).toBe(
        `02 / 0${HIGHLIGHTS_DATA.length}`
      );
    } finally {
      vi.useRealTimers();
    }
  });

  it('toggles between light and dark themes and persists preference', () => {
    const fixture = TestBed.createComponent(App);
    const themeService = TestBed.inject(ThemeService);
    fixture.detectChanges();

    const initial = themeService.theme();
    themeService.toggle();
    fixture.detectChanges();

    const toggled = initial === 'dark' ? 'light' : 'dark';
    expect(themeService.theme()).toBe(toggled);
    expect(document.documentElement.getAttribute('data-theme')).toBe(toggled);
    expect(localStorage.getItem('webfolio-theme')).toBe(toggled);
  });

  it('opens a folder with in-folder filter chips (no other-folder tabs), filters projects, and opens project modal', () => {
    vi.useFakeTimers();
    try {
      const fixture = TestBed.createComponent(App);
      fixture.detectChanges();
      const compiled = fixture.nativeElement as HTMLElement;

      const softwareFolderBtn = compiled.querySelector<HTMLButtonElement>(
        '.bare-folder[data-folder-id="software"]'
      );
      expect(softwareFolderBtn).toBeTruthy();
      softwareFolderBtn?.click();

      vi.advanceTimersByTime(650);
      fixture.detectChanges();

      // Confirm folder switcher tabs are gone and in-folder filter chips are present
      expect(compiled.querySelector('.switcher-chips')).toBeNull();
      const filterChips = Array.from(
        compiled.querySelectorAll<HTMLButtonElement>('.filter-chip')
      );
      expect(filterChips.map((el) => el.textContent?.trim())).toEqual([
        'All',
        'Web',
        'Desktop',
        'Mobile',
      ]);

      // All 5 software projects appear initially
      let projectCards = compiled.querySelectorAll<HTMLButtonElement>('.project-card');
      expect(projectCards.length).toBe(FOLDERS_DATA[0].projects.length);

      // Filtering to Mobile narrows cleanly to the 3 mobile projects
      const mobileChip = filterChips.find((btn) => btn.textContent?.trim() === 'Mobile');
      mobileChip?.click();
      vi.advanceTimersByTime(200);
      fixture.detectChanges();

      projectCards = compiled.querySelectorAll<HTMLButtonElement>('.project-card');
      expect(projectCards.length).toBe(3);

      // Reset to All and open Severino modal
      filterChips[0].click();
      vi.advanceTimersByTime(200);
      fixture.detectChanges();

      projectCards = compiled.querySelectorAll<HTMLButtonElement>('.project-card');
      projectCards[0].click();
      fixture.detectChanges();

      const modal = compiled.querySelector('.modal-backdrop');
      expect(modal?.classList.contains('open')).toBe(true);
      expect(compiled.querySelector('#modalTitle')?.textContent).toContain('Severino');
      expect(compiled.querySelector('.project-links-row a')?.getAttribute('href')).toBe(
        'https://github.com/andrewjrlimpiada34-afk/severino_webapp_shop'
      );
      expect(compiled.querySelector('.gallery-pill')?.textContent?.trim()).toBe('1 / 3');
    } finally {
      vi.useRealTimers();
    }
  });

  it('renders project gallery switcher and external links in ProjectModalComponent when provided', () => {
    const modalFixture = TestBed.createComponent(ProjectModalComponent);
    const sampleWithMedia: ProjectItem = {
      ...FOLDERS_DATA[0].projects[0],
      mediaFit: 'framed',
      gallery: [
        {
          src: 'assets/images/projects/software-dev/severino-storefront.png',
          alt: 'Slide 1',
          caption: 'Desktop storefront view',
          mediaFit: 'framed',
        },
        {
          src: 'assets/images/projects/software-dev/severino-adaptive-scent.png',
          alt: 'Slide 2',
          caption: 'Adaptive Scent Forecast modal',
          mediaFit: 'framed',
        },
      ],
      links: {
        liveUrl: 'https://example.com/demo',
        repoUrl: 'https://github.com/andrewjrlimpiada34-afk/severino_webapp_shop',
        docsUrl: 'https://example.com/docs',
      },
    };

    modalFixture.componentRef.setInput('project', sampleWithMedia);
    modalFixture.componentRef.setInput('folderTitle', 'Software Development');
    modalFixture.detectChanges();

    const compiled = modalFixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('.gallery-pill')?.textContent?.trim()).toBe('1 / 2');
    expect(compiled.querySelector('.gallery-caption')?.textContent).toContain(
      'Desktop storefront view'
    );
    expect(compiled.querySelectorAll('.project-links-row a').length).toBe(3);

    const nextMediaBtn = compiled.querySelector<HTMLButtonElement>(
      'button[aria-label="Next project media"]'
    );
    nextMediaBtn?.click();
    modalFixture.detectChanges();

    expect(compiled.querySelector('.gallery-pill')?.textContent?.trim()).toBe('2 / 2');
    expect(compiled.querySelector('.gallery-caption')?.textContent).toContain(
      'Adaptive Scent Forecast modal'
    );
  });

  it('renders 5-step Process workflow (with Test before Ship) and behind-the-scenes photos', () => {
    vi.useFakeTimers();
    try {
      const fixture = TestBed.createComponent(App);
      fixture.detectChanges();
      const compiled = fixture.nativeElement as HTMLElement;

      const stepButtons = Array.from(compiled.querySelectorAll<HTMLButtonElement>('.step-btn'));
      expect(stepButtons.length).toBe(5);
      expect(stepButtons.map((b) => b.querySelector('.step-label')?.textContent?.trim())).toEqual([
        'Discover',
        'Architect',
        'Build',
        'Test',
        'Ship',
      ]);

      const processPhotos = compiled.querySelectorAll('.scatter-polaroid');
      expect(processPhotos.length).toBe(PROCESS_GALLERY.length);
      // Confirm photos have zero text labels on them
      processPhotos.forEach((card) => {
        expect(card.textContent?.trim()).toBe('');
      });

      const statLogos = compiled.querySelectorAll<HTMLImageElement>('.stat-logo');
      expect(statLogos.length).toBe(4);

      // Mobile circular process carousel triggers open the scroll-locked step popup
      const circleTriggers = compiled.querySelectorAll<HTMLButtonElement>('.circle-step-trigger');
      expect(circleTriggers.length).toBe(5);
      circleTriggers[3].click();
      fixture.detectChanges();

      expect(compiled.querySelector('#processPopupTitle')?.textContent).toContain(
        PROCESS_STEPS[3].title
      );
      expect(document.documentElement.classList.contains('modal-scroll-locked')).toBe(true);

      const closePopupBtn = compiled.querySelector<HTMLButtonElement>(
        'button[aria-label="Close step description"]'
      );
      closePopupBtn?.click();
      fixture.detectChanges();
      expect(document.documentElement.classList.contains('modal-scroll-locked')).toBe(false);

      stepButtons[3].click();
      vi.advanceTimersByTime(200);
      fixture.detectChanges();

      expect(compiled.querySelector('.step-panel-title')?.textContent).toContain(
        PROCESS_STEPS[3].title
      );
    } finally {
      vi.useRealTimers();
    }
  });

  it('renders logo-driven Skills marquee and opens a scroll-locked Skill detail popup', () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;

    const primaryCards = compiled.querySelectorAll<HTMLButtonElement>(
      '.skills-marquee-group[role="list"] .skill-logo-card'
    );
    expect(primaryCards.length).toBe(SKILLS_SHOWCASE.length);

    primaryCards[0].click();
    fixture.detectChanges();

    expect(compiled.querySelector('#skillPopupTitle')?.textContent?.trim()).toBe(
      SKILLS_SHOWCASE[0].name
    );
    expect(document.documentElement.classList.contains('modal-scroll-locked')).toBe(true);

    const nextSkillBtn = compiled.querySelector<HTMLButtonElement>(
      'button[aria-label="Next skill"]'
    );
    nextSkillBtn?.click();
    fixture.detectChanges();
    expect(compiled.querySelector('#skillPopupTitle')?.textContent?.trim()).toBe(
      SKILLS_SHOWCASE[1].name
    );

    const closeBtn = compiled.querySelector<HTMLButtonElement>(
      'button[aria-label="Close skill details"]'
    );
    closeBtn?.click();
    fixture.detectChanges();
    expect(document.documentElement.classList.contains('modal-scroll-locked')).toBe(false);
  });

  it('validates and sends a direct message to Gmail via Web3Forms', async () => {
    const fetchSpy = vi.spyOn(globalThis, 'fetch').mockResolvedValue(
      new Response(JSON.stringify({ success: true, message: 'Email sent successfully!' }), {
        status: 200,
        headers: { 'Content-Type': 'application/json' },
      })
    );

    try {
      const fixture = TestBed.createComponent(App);
      fixture.detectChanges();
      const compiled = fixture.nativeElement as HTMLElement;

      const socialAnchors = Array.from(
        compiled.querySelectorAll<HTMLAnchorElement>('.social-pill')
      ).map((a) => a.getAttribute('href'));
      expect(socialAnchors).toContain('https://github.com/andrewjrlimpiada34-afk');
      expect(socialAnchors).toContain('https://www.linkedin.com/in/andrew-limpiada-3299513b7/');
      expect(socialAnchors).toContain('https://www.facebook.com/profile.php?id=61592241719106');

      const submitBtn = compiled.querySelector<HTMLButtonElement>('button[type="submit"]');
      submitBtn?.click();
      fixture.detectChanges();

      expect(compiled.querySelector('.form-error')?.textContent).toContain('Please fill in');
      expect(fetchSpy).not.toHaveBeenCalled();

      const topicSelect = compiled.querySelector<HTMLSelectElement>('#dmTopic')!;
      expect(topicSelect).toBeTruthy();
      const optionValues = Array.from(topicSelect.options).map((o) => o.value);
      expect(optionValues).toContain('Something else');

      // Selecting "Something else" reveals optional custom topic input
      topicSelect.value = 'Something else';
      topicSelect.dispatchEvent(new Event('change'));
      fixture.detectChanges();
      const customInput = compiled.querySelector<HTMLInputElement>('#dmCustomTopic')!;
      expect(customInput).toBeTruthy();
      customInput.value = 'Technical Workshop';
      customInput.dispatchEvent(new Event('input'));

      const nameInput = compiled.querySelector<HTMLInputElement>('#dmName')!;
      const emailInput = compiled.querySelector<HTMLInputElement>('#dmEmail')!;
      const msgInput = compiled.querySelector<HTMLTextAreaElement>('#dmMessage')!;

      nameInput.value = 'Juan Dela Cruz';
      nameInput.dispatchEvent(new Event('input'));
      emailInput.value = 'juan@example.com';
      emailInput.dispatchEvent(new Event('input'));
      msgInput.value = 'Looking to collaborate on an Angular web app.';
      msgInput.dispatchEvent(new Event('input'));
      fixture.detectChanges();

      submitBtn?.click();
      await fixture.whenStable();
      await Promise.resolve();
      fixture.detectChanges();

      expect(fetchSpy).toHaveBeenCalledTimes(1);
      const [url, init] = fetchSpy.mock.calls[0];
      expect(url).toBe(CONTACT_FORM_CONFIG.endpoint);
      const formData = init?.body as FormData;
      expect(formData).toBeInstanceOf(FormData);
      expect(formData.get('access_key')).toBe(CONTACT_FORM_CONFIG.accessKey);
      expect(formData.get('name')).toBe('Juan Dela Cruz');
      expect(formData.get('email')).toBe('juan@example.com');
      expect(formData.get('replyto')).toBe('juan@example.com');
      expect(formData.get('topic')).toBe('Technical Workshop');
      expect(formData.get('botcheck')).toBe('');

      const successCard = compiled.querySelector('.form-success-card');
      expect(successCard).toBeTruthy();
      expect(successCard?.querySelector('.success-title')?.textContent?.trim()).toBe('Message sent!');
      expect(successCard?.textContent).toContain(PROFILE.email);
    } finally {
      fetchSpy.mockRestore();
    }
  });
});
