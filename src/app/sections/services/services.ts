import { TranslatePipe } from '../../core/i18n';
import { Component } from '@angular/core';
import { services } from '../../data';
import { RevealDirective } from '../../shared/reveal.directive';
import { Icon } from '../../shared/icon';

@Component({ selector: 'app-services', templateUrl: './services.html', imports: [TranslatePipe, Icon, RevealDirective] })
export class Services {
  readonly services = services;
}
