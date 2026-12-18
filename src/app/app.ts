import { Component, afterNextRender, inject, signal } from '@angular/core';
import { Navbar } from './sections/navbar/navbar';
import { Header } from './sections/header/header';
import { About } from './sections/about/about';
import { Skills } from './sections/skills/skills';
import { Services } from './sections/services/services';
import { Projects } from './sections/projects/projects';
import { Team } from './sections/team/team';
import { Testimonial } from './sections/testimonial/testimonial';
import { Contact } from './sections/contact/contact';
import { Footer } from './sections/footer/footer';
import { Icon } from './shared/icon';
import { TranslatePipe } from './core/i18n';
import { ThemeService } from './core/theme';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  imports: [Icon, TranslatePipe, Navbar, Header, About, Skills, Services, Projects, Team, Testimonial, Contact, Footer],
  host: { '(window:scroll)': 'onScroll()' },
})
export class App {
  // Created here so the theme is applied on start-up.
  private readonly theme = inject(ThemeService);
  readonly loading = signal(true);
  readonly showBackToTop = signal(false);

  constructor() {
    afterNextRender(() => this.loading.set(false));
  }

  onScroll(): void {
    this.showBackToTop.set(window.scrollY > 300);
  }

  toTop(event: Event): void {
    event.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}
