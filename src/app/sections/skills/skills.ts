import { Component, computed, signal } from '@angular/core';
import { education, experience, skills } from '../../data';
import { RevealDirective } from '../../shared/reveal.directive';
import { InViewDirective } from '../../shared/in-view.directive';
import { Icon } from '../../shared/icon';
import { TranslatePipe } from '../../core/i18n';

@Component({
  selector: 'app-skills',
  templateUrl: './skills.html',
  imports: [RevealDirective, InViewDirective, Icon, TranslatePipe],
})
export class Skills {
  readonly skills = skills;
  readonly barsVisible = signal(false);
  readonly tabs = [
    { id: 'experience', label: 'skills.experience' },
    { id: 'education', label: 'skills.education' },
  ] as const;
  readonly tab = signal<'experience' | 'education'>('experience');
  readonly timeline = computed(() => (this.tab() === 'experience' ? experience : education));
}
