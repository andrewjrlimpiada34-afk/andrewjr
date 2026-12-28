import { Component, inject } from '@angular/core';
import { NAV_ITEMS } from '../../core/data/portfolio.data';
import { SectionId } from '../../core/models/webfolio.models';
import { ScrollService } from '../../core/services/scroll.service';

@Component({
  selector: 'app-mobile-dock',
  standalone: true,
  templateUrl: './mobile-dock.html',
  styleUrl: './mobile-dock.scss',
})
export class MobileDockComponent {
  protected readonly navItems = NAV_ITEMS;
  protected readonly scroll = inject(ScrollService);

  protected navigateTo(event: Event, sectionId: SectionId): void {
    event.preventDefault();
    this.scroll.scrollToSection(sectionId);
  }
}
