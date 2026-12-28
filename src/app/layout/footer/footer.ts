import { Component, inject } from '@angular/core';
import { NAV_ITEMS, PROFILE } from '../../core/data/portfolio.data';
import { SectionId } from '../../core/models/webfolio.models';
import { CvService } from '../../core/services/cv.service';
import { ScrollService } from '../../core/services/scroll.service';

@Component({
  selector: 'app-footer',
  standalone: true,
  templateUrl: './footer.html',
  styleUrl: './footer.scss',
})
export class FooterComponent {
  protected readonly profile = PROFILE;
  protected readonly navItems = NAV_ITEMS;
  protected readonly cv = inject(CvService);
  private readonly scroll = inject(ScrollService);

  protected navigateTo(event: Event, sectionId: SectionId): void {
    event.preventDefault();
    this.scroll.scrollToSection(sectionId);
  }
}
