import { Injectable, Pipe, PipeTransform, effect, inject, signal } from '@angular/core';
import { Key, dictionary } from './translations';

export type Lang = 'fr' | 'en';
/** A piece of content written in both languages. */
export type L = Record<Lang, string>;

const KEY = 'devsec-lang';

/** French / English switch. The choice is saved; the first visit follows the browser language. */
@Injectable({ providedIn: 'root' })
export class I18n {
  readonly lang = signal<Lang>(this.initial());

  constructor() {
    effect(() => {
      const lang = this.lang();
      document.documentElement.lang = lang;
      document.title = dictionary[lang]['meta.title'];
      localStorage.setItem(KEY, lang);
    });
  }

  toggle(): void {
    this.lang.update((l) => (l === 'fr' ? 'en' : 'fr'));
  }

  /**
   * Translates a dictionary key or a bilingual object.
   * `{name}`-style placeholders are filled from `params`.
   */
  t(value: Key | L, params?: Record<string, string | number>): string {
    const lang = this.lang();
    let text = typeof value === 'string' ? dictionary[lang][value] : value[lang];
    for (const [k, v] of Object.entries(params ?? {})) text = text.replaceAll(`{${k}}`, String(v));
    return text;
  }

  private initial(): Lang {
    const saved = localStorage.getItem(KEY);
    if (saved === 'fr' || saved === 'en') return saved;
    return navigator.language.toLowerCase().startsWith('fr') ? 'fr' : 'en';
  }
}

/** Template helper: {{ 'hero.cta' | t }} or {{ service.title | t }}. Re-renders when the language changes. */
@Pipe({ name: 't', pure: false })
export class TranslatePipe implements PipeTransform {
  private readonly i18n = inject(I18n);
  transform(value: Key | L, params?: Record<string, string | number>): string {
    return this.i18n.t(value, params);
  }
}
