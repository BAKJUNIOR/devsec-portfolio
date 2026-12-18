import { Component, computed, inject, input } from '@angular/core';
import { DomSanitizer } from '@angular/platform-browser';
import { IconName, icons } from './icons';

/**
 * Inline SVG icon (same set and look as the MAC template).
 * Usage: <svg appIcon="arrow-right" [size]="20"></svg>
 */
@Component({
  selector: 'svg[appIcon]',
  template: '',
  host: {
    xmlns: 'http://www.w3.org/2000/svg',
    'aria-hidden': 'true',
    class: 'shrink-0',
    '[attr.width]': 'size()',
    '[attr.height]': 'size()',
    '[attr.viewBox]': 'def().viewBox',
    '[attr.fill]': "def().stroke ? 'none' : 'currentColor'",
    '[attr.stroke]': "def().stroke ? 'currentColor' : null",
    '[attr.stroke-width]': 'def().stroke ? strokeWidth() : null',
    '[attr.stroke-linecap]': "def().stroke ? 'round' : null",
    '[attr.stroke-linejoin]': "def().stroke ? 'round' : null",
    '[innerHTML]': 'body()',
  },
})
export class Icon {
  readonly appIcon = input.required<IconName>();
  readonly size = input(24);
  readonly strokeWidth = input(1.75);

  private readonly sanitizer = inject(DomSanitizer);
  protected readonly def = computed(() => icons[this.appIcon()]);
  // The markup comes from our own static icon file, never from user input.
  protected readonly body = computed(() => this.sanitizer.bypassSecurityTrustHtml(this.def().body));
}
