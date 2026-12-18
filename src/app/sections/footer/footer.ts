import { Component } from '@angular/core';
import { L, TranslatePipe } from '../../core/i18n';
import { profile, services } from '../../data';
import { Icon } from '../../shared/icon';
import { IconName } from '../../shared/icons';
import { Logo } from '../../shared/logo';
import { RevealDirective } from '../../shared/reveal.directive';
import { scrollToSection } from '../../shared/scroll';
import { navLinks } from '../navbar/navbar';

@Component({ selector: 'app-footer', templateUrl: './footer.html', imports: [Icon, Logo, RevealDirective, TranslatePipe] })
export class Footer {
  readonly year = new Date().getFullYear();
  readonly profile = profile;
  readonly links = navLinks.slice(0, 5);
  readonly services = services;
  readonly contact: { icon: IconName; label: L; href?: string }[] = [
    { icon: 'phone', label: { fr: profile.phone, en: profile.phone }, href: 'tel:' + profile.phone.replace(/\s/g, '') },
    { icon: 'envelope', label: { fr: profile.email, en: profile.email }, href: 'mailto:' + profile.email },
    { icon: 'location-dot', label: profile.address },
  ];

  go(event: Event, id: string): void {
    event.preventDefault();
    scrollToSection(id);
  }
}
