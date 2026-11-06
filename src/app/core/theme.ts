import { DOCUMENT } from '@angular/common';
import { afterNextRender, inject, Injectable, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class Theme {
  private readonly document = inject(DOCUMENT);
  readonly current = signal<'light' | 'dark'>('light');

  constructor() {
    afterNextRender(() => {
      const value = this.document.documentElement.dataset['theme'];
      this.current.set(value === 'dark' ? 'dark' : 'light');
    });
  }

  toggle(): void {
    const next = this.current() === 'dark' ? 'light' : 'dark';
    this.current.set(next);
    this.document.documentElement.dataset['theme'] = next;
    this.document.documentElement.style.colorScheme = next;
    try {
      this.document.defaultView?.localStorage.setItem('hm-theme', next);
    } catch {
      /* Storage is optional. */
    }
  }
}
