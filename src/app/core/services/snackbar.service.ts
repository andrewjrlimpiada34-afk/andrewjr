import { Injectable, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class SnackbarService {
  private timer: ReturnType<typeof setTimeout> | null = null;

  private readonly messageState = signal('Email copied to clipboard');
  private readonly visibleState = signal(false);

  readonly message = this.messageState.asReadonly();
  readonly visible = this.visibleState.asReadonly();

  show(message: string, durationMs = 2600): void {
    this.messageState.set(message);
    this.visibleState.set(true);

    if (this.timer) {
      clearTimeout(this.timer);
    }

    this.timer = setTimeout(() => {
      this.visibleState.set(false);
      this.timer = null;
    }, durationMs);
  }
}
