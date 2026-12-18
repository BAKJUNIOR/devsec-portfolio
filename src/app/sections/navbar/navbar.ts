import { Component, inject, signal } from '@angular/core';
import { ThemeService } from '../../core/theme';
import { Icon } from '../../shared/icon';
import { Logo } from '../../shared/logo';
import { scrollToSection } from '../../shared/scroll';

export const navLinks: { id: string; label: string }[] = [
  { id: 'about', label: 'À propos' },
  { id: 'skill', label: 'Compétences' },
  { id: 'knowhow', label: 'Savoir-faire' },
  { id: 'experience', label: 'Parcours' },
  { id: 'project', label: 'Projets' },
  { id: 'security', label: 'Sécurité' },
  { id: 'contact', label: 'Contact' },
];

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.html',
  imports: [Icon, Logo],
  host: {
    '(window:scroll)': 'onScroll()',
    '(document:keydown.escape)': 'menuOpen.set(false)',
  },
})
export class Navbar {
  readonly theme = inject(ThemeService);
  readonly links = navLinks;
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
  }
}
