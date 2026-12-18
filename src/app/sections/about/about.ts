import { Component } from '@angular/core';
import { education, languages, profile, strengths } from '../../data';
import { Icon } from '../../shared/icon';
import { RevealDirective } from '../../shared/reveal.directive';

@Component({
  selector: 'app-about',
  templateUrl: './about.html',
  imports: [RevealDirective, Icon],
})
export class About {
  readonly profile = profile;
  readonly strengths = strengths;
  readonly languages = languages;
  readonly degrees = education.slice(0, 2);
}
