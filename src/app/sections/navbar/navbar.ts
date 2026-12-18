import { Component, ElementRef, inject, signal } from '@angular/core';
import { services } from '../../data';
import { I18n, TranslatePipe } from '../../core/i18n';
import { ThemeService } from '../../core/theme';
import { Key } from '../../core/translations';
import { Icon } from '../../shared/icon';
import { Logo } from '../../shared/logo';
import { scrollToSection } from '../../shared/scroll';

export const navLinks: { id: string; label: Key }[] = [
  { id: 'about', label: 'nav.about' },
  { id: 'skill', label: 'nav.skill' },
  { id: 'service', label: 'nav.service' },
  { id: 'project', label: 'nav.project' },
  { id: 'team', label: 'nav.team' },
  { id: 'testimonial', label: 'nav.testimonial' },
  { id: 'contact', label: 'nav.contact' },
];

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.html',
  imports: [Icon, Logo, TranslatePipe],
  host: {
    '(window:scroll)': 'onScroll()',
    '(document:keydown.escape)': 'menuOpen.set(false); megaOpen.set(false)',
    '(document:click)': 'onDocumentClick($event)',
  },
})
export class Navbar {
  readonly i18n = inject(I18n);
  readonly theme = inject(ThemeService);

  readonly links = navLinks;
  readonly services = services;
  /** Services mega menu (desktop). */
  readonly megaOpen = signal(false);
  private closeTimer?: ReturnType<typeof setTimeout>;
  private readonly host = inject(ElementRef).nativeElement as HTMLElement;
  readonly scrolled = signal(false);
  readonly menuOpen = signal(false);
  readonly active = signal('home');

  onScroll(): void {
    this.scrolled.set(window.scrollY > 10);
    // Scroll-spy: the active link is the last section whose top has passed under the header.
    let current = 'home';
    for (const { id } of this.links) {
      const el = document.getElementById(id);
      if (el && el.getBoundingClientRect().top <= 120) current = id;
    }
    this.active.set(current);
  }

  go(event: Event, id: string): void {
    event.preventDefault();
    scrollToSection(id);
    this.menuOpen.set(false);
    this.megaOpen.set(false);
  }

  // Hover opens the menu; a short delay on leave lets the pointer travel to the panel.
  openMega(): void {
    clearTimeout(this.closeTimer);
    this.megaOpen.set(true);
  }
  closeMegaSoon(): void {
    this.closeTimer = setTimeout(() => this.megaOpen.set(false), 150);
  }

  onDocumentClick(event: Event): void {
    if (!this.host.contains(event.target as Node)) this.megaOpen.set(false);
  }
}
