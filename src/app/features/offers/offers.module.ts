import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { SharedModule } from '../../shared/shared.module';
import { OffersComponent } from './offers.component';
const routes: Routes = [{ path: '', component: OffersComponent }];
@NgModule({ declarations: [OffersComponent], imports: [SharedModule, RouterModule.forChild(routes)] })
export class OffersModule {}
