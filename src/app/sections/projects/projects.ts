import { Component, computed, signal } from '@angular/core';
import { ProjectCategory, projectCategories, projects } from '../../data';
import { RevealDirective } from '../../shared/reveal.directive';
import { Icon } from '../../shared/icon';

@Component({ selector: 'app-projects', templateUrl: './projects.html', imports: [Icon, RevealDirective] })
export class Projects {
  readonly filters = projectCategories;
  readonly filter = signal<ProjectCategory | 'all'>('all');
  readonly visible = computed(() =>
    this.filter() === 'all' ? projects : projects.filter((p) => p.category === this.filter()),
  );
  /** Titles of the cards whose full task list is open. */
  readonly expanded = signal<ReadonlySet<string>>(new Set());

  toggle(title: string): void {
    this.expanded.update((set) => {
      const next = new Set(set);
      if (next.has(title)) next.delete(title);
      else next.add(title);
      return next;
    });
  }
}
