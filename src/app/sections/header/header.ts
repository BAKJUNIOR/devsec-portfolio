import { Component, DestroyRef, OnInit, inject, signal } from '@angular/core';
import { profile, roadmap, stats } from '../../data';
import { Icon } from '../../shared/icon';
import { CountUpDirective } from '../../shared/count-up.directive';
import { scrollToSection } from '../../shared/scroll';

@Component({
  selector: 'app-header',
  templateUrl: './header.html',
  imports: [Icon, CountUpDirective],
})
export class Header implements OnInit {
  readonly profile = profile;
  readonly stats = stats;
  readonly typed = signal('');
  /** True when public/img/photo.jpg is missing: the initials are shown instead. */
  readonly photoFailed = signal(false);
  /** Overall progress of the security roadmap, shown in the hero terminal. */
  readonly cyberProgress = Math.round(roadmap.reduce((sum, s) => sum + s.progress, 0) / roadmap.length);
  readonly currentStep = roadmap.find((s) => s.status === 'progress') ?? roadmap.find((s) => s.status === 'todo');
  readonly ticks = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];
  /** At least one lit tick once the roadmap has started. */
  readonly cyberTicks = Math.max(this.cyberProgress > 0 ? 1 : 0, Math.round(this.cyberProgress / 10));

  private readonly destroyRef = inject(DestroyRef);

  ngOnInit(): void {
    this.startTyping();
  }

  go(event: Event, id: string): void {
    event.preventDefault();
    scrollToSection(id);
  }

  /** Types each role, erases it, then moves on to the next one. */
  private startTyping(): void {
    const roles = profile.roles;
    let role = 0;
    let chars = 0;
    let deleting = false;
    let timer: ReturnType<typeof setTimeout>;

    const step = () => {
      const word = roles[role];
      chars += deleting ? -1 : 1;
      this.typed.set(word.slice(0, chars));

      let delay = deleting ? 20 : 90;
      if (!deleting && chars === word.length) {
        deleting = true;
        delay = 1600;
      } else if (deleting && chars === 0) {
        deleting = false;
        role = (role + 1) % roles.length;
        delay = 400;
      }
      timer = setTimeout(step, delay);
    };

    timer = setTimeout(step, 500);
    this.destroyRef.onDestroy(() => clearTimeout(timer));
  }
}
