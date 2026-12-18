import { TranslatePipe } from '../../core/i18n';
import { Component, computed, signal } from '@angular/core';
import { ProjectCategory, projects } from '../../data';
import { Key } from '../../core/translations';
import { RevealDirective } from '../../shared/reveal.directive';
import { Icon } from '../../shared/icon';

@Component({
  selector: 'app-projects',
  templateUrl: './projects.html',
  imports: [TranslatePipe, Icon, RevealDirective],
  host: {
    '(document:keydown.escape)': 'closeLightbox()',
    '(document:keydown.arrowright)': 'move(1)',
    '(document:keydown.arrowleft)': 'move(-1)',
  },
})
export class Projects {
  readonly filters: { value: ProjectCategory | 'all'; label: Key }[] = [
    { value: 'all', label: 'projects.all' },
    { value: 'ui', label: 'projects.ui' },
    { value: 'graphic', label: 'projects.graphic' },
  ];
  readonly filter = signal<ProjectCategory | 'all'>('all');
  /** Replaces Isotope: only the projects of the chosen category are shown. */
  readonly visible = computed(() =>
    this.filter() === 'all' ? projects : projects.filter((p) => p.category === this.filter()),
  );

  /** Replaces Lightbox2: index (in `visible`) of the enlarged image, or null. */
  readonly lightbox = signal<number | null>(null);

  open(index: number, event: Event): void {
    event.preventDefault();
    this.lightbox.set(index);
  }

  closeLightbox(): void {
    this.lightbox.set(null);
  }

  move(step: number): void {
    const i = this.lightbox();
    if (i === null) return;
    const n = this.visible().length;
    this.lightbox.set((i + step + n) % n);
  }
}
