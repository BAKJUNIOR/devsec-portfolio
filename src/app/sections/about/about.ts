import { Component } from '@angular/core';
import { TranslatePipe } from '../../core/i18n';
import { Key } from '../../core/translations';
import { profile } from '../../data';
import { CountUpDirective } from '../../shared/count-up.directive';
import { Icon } from '../../shared/icon';
import { IconName } from '../../shared/icons';
import { RevealDirective } from '../../shared/reveal.directive';

@Component({
  selector: 'app-about',
  templateUrl: './about.html',
  imports: [RevealDirective, CountUpDirective, Icon, TranslatePipe],
})
export class About {
  readonly profile = profile;
  readonly stats: { icon: IconName; value: number; label: Key }[] = [
    { icon: 'users', value: profile.happyClients, label: 'about.statClients' },
    { icon: 'chart-no-axes-combined', value: profile.projectsCompleted, label: 'about.statProjects' },
  ];
  readonly highlights: Key[] = ['about.h1', 'about.h2', 'about.h3'];
}
