import { Injectable, inject } from '@angular/core';
import { CV_CONFIG } from '../data/portfolio.data';
import { SnackbarService } from './snackbar.service';

@Injectable({ providedIn: 'root' })
export class CvService {
  readonly config = CV_CONFIG;
  private readonly snackbar = inject(SnackbarService);

  handleDownloadClick(event: Event): void {
    if (!this.config.available) {
      event.preventDefault();
      this.snackbar.show(this.config.pendingNotice, 3200);
      return;
    }

    this.snackbar.show(`Downloading ${this.config.downloadFileName}...`);
  }
}
