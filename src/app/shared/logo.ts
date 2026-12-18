import { Component, input } from '@angular/core';
import { Icon } from './icon';

/** DevSec logo: lime tile with a shield + wordmark (same construction as the MAC logo). */
@Component({
  selector: 'app-logo',
  imports: [Icon],
  template: `
    <span class="inline-flex items-center gap-2.5 font-semibold tracking-[-0.05em] text-ink"
          [class]="size() === 'lg' ? 'text-[2.25rem]' : 'text-[1.625rem]'">
      <span class="grid place-items-center rounded-[0.6rem] bg-linear-to-br from-primary to-accent text-white"
            [class]="size() === 'lg' ? 'size-12' : 'size-9'">
        <svg appIcon="shield-check" [size]="size() === 'lg' ? 28 : 22" [strokeWidth]="2"></svg>
      </span>
      DevSec
    </span>
  `,
})
export class Logo {
  readonly size = input<'md' | 'lg'>('md');
}
