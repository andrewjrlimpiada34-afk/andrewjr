import { DOCUMENT } from '@angular/common';
import { Component, effect, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { INQUIRY_TOPICS, PROFILE, SOCIAL_LINKS } from '../../core/data/portfolio.data';
import { InquiryTopic, SocialLink } from '../../core/models/webfolio.models';
import { InquiryService } from '../../core/services/inquiry.service';
import { SnackbarService } from '../../core/services/snackbar.service';
import { RippleDirective } from '../../shared/directives/ripple.directive';
import { ScrollRevealDirective } from '../../shared/directives/scroll-reveal.directive';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [ReactiveFormsModule, RippleDirective, ScrollRevealDirective],
  templateUrl: './contact.html',
  styleUrl: './contact.scss',
})
export class ContactComponent {
  protected readonly profile = PROFILE;
  protected readonly topics = INQUIRY_TOPICS;
  protected readonly socials = SOCIAL_LINKS;

  private readonly fb = inject(FormBuilder);
  private readonly doc = inject(DOCUMENT);
  private readonly snackbar = inject(SnackbarService);
  private readonly inquiry = inject(InquiryService);

  protected readonly selectedTopic = signal<InquiryTopic>('Web App');
  protected readonly errorMessage = signal('');
  protected readonly submitted = signal(false);
  protected readonly mailtoHref = signal(`mailto:${PROFILE.email}`);
  protected readonly successSummary = signal(
    `Your message is pre-filled and ready to send straight to ${PROFILE.email}.`
  );

  protected readonly messageForm = this.fb.nonNullable.group({
    name: ['', [Validators.required]],
    email: ['', [Validators.required, Validators.email]],
    topic: ['Web App' as InquiryTopic, [Validators.required]],
    customTopic: [''],
    message: ['', [Validators.required]],
  });

  constructor() {
    effect(() => {
      const prefill = this.inquiry.prefill();
      if (!prefill) return;

      this.selectedTopic.set(prefill.topic);
      this.messageForm.controls.topic.setValue(prefill.topic);
      this.submitted.set(false);
      this.errorMessage.set('');

      if (prefill.projectTitle) {
        const currentMsg = this.messageForm.controls.message.value.trim();
        if (!currentMsg || currentMsg.startsWith("I'd like to inquire about a build similar to ")) {
          this.messageForm.controls.message.setValue(
            `I'd like to inquire about a build similar to "${prefill.projectTitle}". `
          );
        }
      }
    });
  }

  protected onTopicChange(event: Event): void {
    const value = (event.target as HTMLSelectElement).value as InquiryTopic;
    this.selectedTopic.set(value);
  }

  protected submitMessage(): void {
    const name = this.messageForm.controls.name.value.trim();
    const email = this.messageForm.controls.email.value.trim();
    const message = this.messageForm.controls.message.value.trim();

    if (!name || !email || !message) {
      this.errorMessage.set('Please fill in your name, email, and message before continuing.');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      this.errorMessage.set('Please enter a valid email address.');
      return;
    }

    this.errorMessage.set('');

    const rawTopic = this.messageForm.controls.topic.value;
    const custom = this.messageForm.controls.customTopic.value.trim();
    const topicLabel = rawTopic === 'Something else' && custom ? custom : rawTopic;

    const subject = encodeURIComponent(`[Webfolio · ${topicLabel}] Message from ${name}`);
    const body = encodeURIComponent(
      `Hi Andrew,\n\n${message}\n\n---\nFrom: ${name}\nReply-to: ${email}\nTopic: ${topicLabel}`
    );

    this.mailtoHref.set(`mailto:${this.profile.email}?subject=${subject}&body=${body}`);
    this.successSummary.set(
      `Ready to send your "${topicLabel}" message from ${name} straight to ${this.profile.email}.`
    );
    this.submitted.set(true);
    this.snackbar.show('Message ready to send!');
  }

  protected resetForm(): void {
    this.messageForm.reset({
      name: '',
      email: '',
      topic: 'Web App',
      customTopic: '',
      message: '',
    });
    this.selectedTopic.set('Web App');
    this.errorMessage.set('');
    this.submitted.set(false);
  }

  protected copyEmail(): void {
    const email = this.profile.email;

    if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(email).then(
        () => this.snackbar.show('Email copied to clipboard'),
        () => this.fallbackCopy(email)
      );
    } else {
      this.fallbackCopy(email);
    }
  }

  protected onSocialClick(event: Event, link: SocialLink): void {
    if (!link.href) {
      event.preventDefault();
      this.snackbar.show(link.toastMessage);
    }
  }

  private fallbackCopy(text: string): void {
    const textarea = this.doc.createElement('textarea');
    textarea.value = text;
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    this.doc.body.appendChild(textarea);
    textarea.select();
    try {
      this.doc.execCommand('copy');
      this.snackbar.show('Email copied to clipboard');
    } catch {
      this.snackbar.show(text);
    }
    this.doc.body.removeChild(textarea);
  }
}
