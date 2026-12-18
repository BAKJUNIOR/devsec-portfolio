import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { profile } from '../../data';
import { RevealDirective } from '../../shared/reveal.directive';
import { Icon } from '../../shared/icon';
import { IconName } from '../../shared/icons';

@Component({
  selector: 'app-contact',
  templateUrl: './contact.html',
  imports: [ReactiveFormsModule, RevealDirective, Icon],
})
export class Contact {
  readonly profile = profile;
  readonly sent = signal(false);

  readonly contactRows: { icon: IconName; label: string; value: string; href?: string }[] = [
    { icon: 'phone', label: 'Téléphone', value: profile.phone, href: 'tel:' + profile.phone.replace(/\s/g, '') },
    { icon: 'envelope', label: 'E-mail', value: profile.email, href: 'mailto:' + profile.email },
    { icon: 'location-dot', label: 'Localisation', value: profile.location },
  ];

  readonly fields = [
    { name: 'name', label: 'Votre nom', placeholder: 'Jean Kouassi', type: 'text', wide: false, error: 'Le nom est obligatoire.' },
    { name: 'email', label: 'Votre e-mail', placeholder: 'jean@exemple.ci', type: 'email', wide: false, error: 'Adresse e-mail invalide.' },
    { name: 'subject', label: 'Sujet', placeholder: 'Proposition de poste, mission…', type: 'text', wide: true, error: 'Le sujet est obligatoire.' },
    { name: 'message', label: 'Message', placeholder: 'Présentez votre besoin…', type: 'textarea', wide: true, error: '10 caractères minimum.' },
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

  /** No backend: opens the visitor's mail app with the message ready to send. */
  submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    const { name, email, subject, message } = this.form.getRawValue();
    const body = `${message}\n\n${name} (${email})`;
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    this.sent.set(true);
    this.form.reset();
  }
}
