import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { SharedModule } from '../../shared/shared.module';
import { ContactComponent } from './contact.component';
import { ContactFormComponent } from './contact-form/contact-form.component';
import { UnsavedChangesGuard } from '../../core/guards/unsaved-changes.guard';
const routes: Routes = [{ path: '', component: ContactComponent, canDeactivate: [UnsavedChangesGuard] }];
@NgModule({ declarations: [ContactComponent, ContactFormComponent], imports: [SharedModule, RouterModule.forChild(routes)] })
export class ContactModule {}
