import { Directive, ElementRef, OnDestroy, OnInit, inject, input } from '@angular/core';
import { observeOnce } from './observe-once';

export type RevealAnimation = 'fade-in' | 'fade-in-up' | 'zoom-in';

/** Plays an entrance animation (keyframes defined in styles.css) when the element scrolls into view. */
@Directive({ selector: '[appReveal]' })
export class RevealDirective implements OnInit, OnDestroy {
  readonly appReveal = input<RevealAnimation | ''>('fade-in-up');
  readonly revealDelay = input('0s');

  private readonly el = inject(ElementRef<HTMLElement>).nativeElement as HTMLElement;
  private stop?: () => void;

  ngOnInit(): void {
    // Respect users who asked the system for less motion.
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    this.el.style.visibility = 'hidden';
    this.stop = observeOnce(
      this.el,
      () => {
        this.el.style.visibility = 'visible';
        this.el.style.animation = `${this.appReveal() || 'fade-in-up'} 0.8s cubic-bezier(0.22, 1, 0.36, 1) ${this.revealDelay()} both`;
      },
      '0px',
    );
  }

  ngOnDestroy(): void {
    this.stop?.();
  }
}
