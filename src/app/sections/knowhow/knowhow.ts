import { Component } from '@angular/core';
import { knowHow } from '../../data';
import { RevealDirective } from '../../shared/reveal.directive';
import { Icon } from '../../shared/icon';

@Component({ selector: 'app-knowhow', templateUrl: './knowhow.html', imports: [Icon, RevealDirective] })
export class KnowHow {
  readonly items = knowHow;
}
