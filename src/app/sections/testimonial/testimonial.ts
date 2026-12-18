import { TranslatePipe } from '../../core/i18n';
import { Component, DestroyRef, OnInit, inject, signal } from '@angular/core';
import { testimonials } from '../../data';
import { RevealDirective } from '../../shared/reveal.directive';
import { Icon } from '../../shared/icon';

/** Replaces Owl Carousel: one testimonial at a time, autoplay, clickable dots. */
@Component({ selector: 'app-testimonial', templateUrl: './testimonial.html', imports: [TranslatePipe, RevealDirective, Icon] })
export class Testimonial implements OnInit {
  readonly items = testimonials;
  readonly current = signal(0);

  private timer?: ReturnType<typeof setInterval>;
  private readonly destroyRef = inject(DestroyRef);

  ngOnInit(): void {
    this.restart();
    this.destroyRef.onDestroy(() => clearInterval(this.timer));
  }

  goTo(index: number): void {
    this.current.set(index);
    this.restart();
  }

  private restart(): void {
    clearInterval(this.timer);
    this.timer = setInterval(() => this.current.update((i) => (i + 1) % this.items.length), 5000);
  }
}
