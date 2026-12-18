import { Directive, ElementRef, OnDestroy, OnInit, inject, input } from '@angular/core';
import { observeOnce } from './observe-once';

/** Replaces counterup.js: counts from 0 to the target when visible. */
@Directive({ selector: '[appCountUp]' })
export class CountUpDirective implements OnInit, OnDestroy {
  readonly appCountUp = input.required<number>();
  readonly duration = input(2000);

  private readonly el = inject(ElementRef<HTMLElement>).nativeElement as HTMLElement;
  private stop?: () => void;
  private frame = 0;

  ngOnInit(): void {
    this.el.textContent = '0';
    this.stop = observeOnce(this.el, () => {
      const start = performance.now();
      const tick = (now: number) => {
        const progress = Math.min((now - start) / this.duration(), 1);
        this.el.textContent = String(Math.round(this.appCountUp() * progress));
        if (progress < 1) this.frame = requestAnimationFrame(tick);
      };
      this.frame = requestAnimationFrame(tick);
    });
  }

  ngOnDestroy(): void {
    this.stop?.();
    cancelAnimationFrame(this.frame);
  }
}
