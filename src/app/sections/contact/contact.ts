import { TranslatePipe } from '../../core/i18n';
import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { profile } from '../../data';
import { L } from '../../core/i18n';
import { Key } from '../../core/translations';
import { RevealDirective } from '../../shared/reveal.directive';
import { Icon } from '../../shared/icon';
import { IconName } from '../../shared/icons';

/** Same text in both languages. */
const same = (text: string): L => ({ fr: text, en: text });

@Component({
  selector: 'app-contact',
  templateUrl: './contact.html',
  imports: [TranslatePipe, ReactiveFormsModule, RevealDirective, Icon],
})
export class Contact {
  readonly profile = profile;
  readonly sent = signal(false);

  readonly contactRows: { icon: IconName; label: Key; value: L }[] = [
    { icon: 'phone', label: 'contact.call', value: same(profile.phone) },
    { icon: 'envelope', label: 'contact.mail', value: same(profile.email) },
    { icon: 'location-dot', label: 'contact.office', value: profile.address },
  ];

  readonly fields = [
    { name: 'name', label: 'contact.name', placeholder: 'contact.namePh', type: 'text', wide: false, error: 'contact.nameErr' },
    { name: 'email', label: 'contact.email', placeholder: 'contact.emailPh', type: 'email', wide: false, error: 'contact.emailErr' },
    { name: 'subject', label: 'contact.subject', placeholder: 'contact.subjectPh', type: 'text', wide: true, error: 'contact.subjectErr' },
    { name: 'message', label: 'contact.message', placeholder: 'contact.messagePh', type: 'textarea', wide: true, error: 'contact.messageErr' },
  ] as const;

  readonly form = inject(FormBuilder).nonNullable.group({
    name: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    subject: ['', Validators.required],
    message: ['', [Validators.required, Validators.minLength(10)]],
  });

  invalid(field: keyof typeof this.form.controls): boolean {
    const c = this.form.controls[field];
    return c.invalid && (c.touched || c.dirty);
  }

  submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    // No backend yet: plug an HTTP call (HttpClient) or a service such as Formspree in here.
    console.log('Message à envoyer :', this.form.getRawValue());
    this.sent.set(true);
    this.form.reset();
  }
}
