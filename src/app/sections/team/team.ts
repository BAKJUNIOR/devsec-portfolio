import { TranslatePipe } from '../../core/i18n';
import { Component } from '@angular/core';
import { team } from '../../data';
import { RevealDirective } from '../../shared/reveal.directive';
import { Icon } from '../../shared/icon';

@Component({ selector: 'app-team', templateUrl: './team.html', imports: [TranslatePipe, Icon, RevealDirective] })
export class Team {
  readonly team = team;
}
