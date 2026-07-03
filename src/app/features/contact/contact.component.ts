import { Component, ViewChild } from '@angular/core';
import { CanComponentDeactivate } from '../../core/guards/unsaved-changes.guard';
import { ContactFormComponent } from './contact-form/contact-form.component';
@Component({ standalone: false, selector: 'app-contact', templateUrl: './contact.component.html', styleUrls: ['./contact.component.scss'] })
export class ContactComponent implements CanComponentDeactivate { @ViewChild(ContactFormComponent) form?: ContactFormComponent; canDeactivate(): boolean { return !this.form?.isDirty() || confirm('You have unsent contact form changes. Leave this page?'); } }
