import { Component, DestroyRef, OnInit, computed, inject, signal } from '@angular/core';
import { DomSanitizer } from '@angular/platform-browser';
import { profile } from '../../data';
import { I18n, TranslatePipe } from '../../core/i18n';
import { Icon } from '../../shared/icon';
import { CountUpDirective } from '../../shared/count-up.directive';
import { InViewDirective } from '../../shared/in-view.directive';

@Component({
  selector: 'app-header',
  templateUrl: './header.html',
  imports: [Icon, CountUpDirective, InViewDirective, TranslatePipe],
  host: { '(document:keydown.escape)': 'closeVideo()' },
})
export class Header implements OnInit {
  readonly profile = profile;
  readonly typed = signal('');
  readonly videoOpen = signal(false);
  readonly barsVisible = signal(false);
  readonly bars = [
    { height: 55, color: 'bg-white/85' },
    { height: 75, color: 'bg-primary shadow-neon-blue' },
    { height: 100, color: 'bg-accent shadow-neon-red' },
  ];

  private readonly i18n = inject(I18n);
  private readonly sanitizer = inject(DomSanitizer);
  private readonly destroyRef = inject(DestroyRef);

  // The iframe only gets a URL while the modal is open, so closing it stops the video.
  readonly videoSrc = computed(() =>
    this.videoOpen()
      ? this.sanitizer.bypassSecurityTrustResourceUrl(`${profile.videoUrl}?autoplay=1&modestbranding=1&showinfo=0`)
      : null,
  );

  ngOnInit(): void {
    this.startTyping();
  }

  openVideo(): void {
    this.videoOpen.set(true);
  }

  closeVideo(): void {
    this.videoOpen.set(false);
  }

  /** Replaces typed.js: types each role, erases it, then moves on to the next one. */
  private startTyping(): void {
    const roles = profile.roles;
    let role = 0;
    let chars = 0;
    let deleting = false;
    let timer: ReturnType<typeof setTimeout>;

    const step = () => {
      // Read the language on every tick, so switching FR/EN updates the typed text.
      const word = this.i18n.t(roles[role]);
      chars = Math.min(chars, word.length);
      chars += deleting ? -1 : 1;
      this.typed.set(word.slice(0, chars));

      let delay = deleting ? 20 : 100;
      if (!deleting && chars === word.length) {
        deleting = true;
        delay = 1500;
      } else if (deleting && chars === 0) {
        deleting = false;
        role = (role + 1) % roles.length;
        delay = 500;
      }
      timer = setTimeout(step, delay);
    };

    timer = setTimeout(step, 500);
    this.destroyRef.onDestroy(() => clearTimeout(timer));
  }
}
