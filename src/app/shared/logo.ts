import { Component, input } from '@angular/core';
import { Icon } from './icon';

/** Logo: gradient shield tile + "junior.dev" wordmark in monospace. */
@Component({
  selector: 'app-logo',
  imports: [Icon],
  template: `
    <span class="inline-flex items-center gap-2.5 font-mono font-bold tracking-[-0.04em] text-ink"
          [class]="size() === 'lg' ? 'text-[1.75rem]' : 'text-[1.25rem]'">
      <span class="grid place-items-center rounded-[0.6rem] bg-linear-to-br from-primary to-accent text-white dark:shadow-neon-blue"
            [class]="size() === 'lg' ? 'size-12' : 'size-9'">
        <svg appIcon="shield-check" [size]="size() === 'lg' ? 28 : 22" [strokeWidth]="2"></svg>
      </span>
      <span>junior<span class="text-accent">.</span><span class="text-primary">sec</span></span>
    </span>
  `,
})
export class Logo {
  readonly size = input<'md' | 'lg'>('md');
}
