import { Component } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { ToastService } from '../../../core/services/toast.service';
@Component({ standalone: false, selector: 'app-contact-form', templateUrl: './contact-form.component.html', styleUrls: ['./contact-form.component.scss'] })
export class ContactFormComponent {
  submitted = false;
  form = this.fb.nonNullable.group({ name: ['', [Validators.required, Validators.minLength(2)]], email: ['', [Validators.required, Validators.email]], phone: ['', [Validators.required, Validators.pattern(/^[0-9 +()-]{8,16}$/)]], message: ['', [Validators.required, Validators.minLength(10)]] });
  constructor(private fb: FormBuilder, private toast: ToastService) {}
  isDirty(): boolean { return this.form.dirty && !this.submitted; }
  submit(): void { if (this.form.invalid) { this.form.markAllAsTouched(); this.toast.show('Please fix form errors', 'error'); return; } this.submitted = true; this.toast.show('Message sent successfully'); this.form.reset(); }
}
