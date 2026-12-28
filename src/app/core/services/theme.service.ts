import { DOCUMENT } from '@angular/common';
import { Injectable, computed, inject, signal } from '@angular/core';
import { SnackbarService } from './snackbar.service';

export type ThemeMode = 'light' | 'dark';

const STORAGE_KEY = 'webfolio-theme';

@Injectable({ providedIn: 'root' })
export class ThemeService {
  private readonly doc = inject(DOCUMENT);
  private readonly snackbar = inject(SnackbarService);

  private readonly themeState = signal<ThemeMode>(this.resolveInitialTheme());

  readonly theme = this.themeState.asReadonly();
  readonly isDark = computed(() => this.themeState() === 'dark');

  constructor() {
    this.applyTheme(this.themeState());
  }

  toggle(): void {
    const next: ThemeMode = this.themeState() === 'dark' ? 'light' : 'dark';
    this.themeState.set(next);
    this.applyTheme(next);
    this.persistTheme(next);
    this.snackbar.show(next === 'dark' ? 'Dark mode enabled' : 'Light mode enabled');
  }

  private resolveInitialTheme(): ThemeMode {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored === 'dark' || stored === 'light') {
        return stored;
      }
    } catch {
      // Storage may be unavailable in restricted contexts
    }

    const attr = this.doc.documentElement.getAttribute('data-theme');
    if (attr === 'dark' || attr === 'light') {
      return attr;
    }

    const prefersDark =
      typeof window !== 'undefined' &&
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-color-scheme: dark)').matches;

    return prefersDark ? 'dark' : 'light';
  }

  private applyTheme(mode: ThemeMode): void {
    this.doc.documentElement.setAttribute('data-theme', mode);
  }

  private persistTheme(mode: ThemeMode): void {
    try {
      localStorage.setItem(STORAGE_KEY, mode);
    } catch {
      // Ignore storage write errors
    }
  }
}
