import { Component, signal } from '@angular/core';
import { functionalSkills, otherTech, skillGroups } from '../../data';
import { RevealDirective } from '../../shared/reveal.directive';
import { InViewDirective } from '../../shared/in-view.directive';
import { Icon } from '../../shared/icon';

@Component({
  selector: 'app-skills',
  templateUrl: './skills.html',
  imports: [RevealDirective, InViewDirective, Icon],
})
export class Skills {
  readonly groups = skillGroups;
  readonly otherTech = otherTech;
  readonly functional = functionalSkills;
  readonly visible = signal(false);
  readonly segments = [1, 2, 3];
  readonly legend = ['Connaissance', 'Maîtrise', 'Expert'];

  /** Fill (0-100 %) of segment n (1..3) for a level such as 2.5. */
  fill(level: number, n: number): number {
    return Math.max(0, Math.min(1, level - (n - 1))) * 100;
  }

  label(level: number): string {
    return this.legend[Math.min(2, Math.max(0, Math.floor(level) - 1))] + (level % 1 ? '+' : '');
  }
}
