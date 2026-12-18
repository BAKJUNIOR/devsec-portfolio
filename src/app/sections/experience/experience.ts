import { Component, computed, signal } from '@angular/core';
import { education, experience } from '../../data';
import { RevealDirective } from '../../shared/reveal.directive';
import { Icon } from '../../shared/icon';

@Component({ selector: 'app-experience', templateUrl: './experience.html', imports: [Icon, RevealDirective] })
export class Experience {
  readonly tabs = [
    { id: 'experience', label: 'Expériences', icon: 'briefcase' },
    { id: 'education', label: 'Formations & certifications', icon: 'graduation-cap' },
  ] as const;
  readonly tab = signal<'experience' | 'education'>('experience');
  readonly items = computed(() => (this.tab() === 'experience' ? experience : education));
}
