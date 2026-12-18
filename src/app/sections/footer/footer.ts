import { Component } from '@angular/core';
import { knowHow, profile } from '../../data';
import { Icon } from '../../shared/icon';
import { IconName } from '../../shared/icons';
import { Logo } from '../../shared/logo';
import { RevealDirective } from '../../shared/reveal.directive';
import { scrollToSection } from '../../shared/scroll';
import { navLinks } from '../navbar/navbar';

@Component({ selector: 'app-footer', templateUrl: './footer.html', imports: [Icon, Logo, RevealDirective] })
export class Footer {
  readonly year = new Date().getFullYear();
  readonly profile = profile;
  readonly links = navLinks;
  readonly knowHow = knowHow;
  readonly contact: { icon: IconName; label: string; href?: string }[] = [
    { icon: 'phone', label: profile.phone, href: 'tel:' + profile.phone.replace(/\s/g, '') },
    { icon: 'envelope', label: profile.email, href: 'mailto:' + profile.email },
    { icon: 'location-dot', label: profile.location },
  ];

  go(event: Event, id: string): void {
    event.preventDefault();
    scrollToSection(id);
  }
}
