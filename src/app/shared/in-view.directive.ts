import { Directive, ElementRef, OnDestroy, OnInit, inject, output } from '@angular/core';
import { observeOnce } from './observe-once';

/** Replaces waypoints.js: emits once when the element scrolls into view. */
@Directive({ selector: '[appInView]' })
export class InViewDirective implements OnInit, OnDestroy {
  readonly appInView = output<void>();
  private readonly el = inject(ElementRef).nativeElement as HTMLElement;
  private stop?: () => void;

  ngOnInit(): void {
    this.stop = observeOnce(this.el, () => this.appInView.emit());
  }

  ngOnDestroy(): void {
    this.stop?.();
  }
}
