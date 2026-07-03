import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { SharedModule } from '../../shared/shared.module';
import { ProductDetailsComponent } from './product-details.component';
const routes: Routes = [{ path: '', component: ProductDetailsComponent }];
@NgModule({ declarations: [ProductDetailsComponent], imports: [SharedModule, RouterModule.forChild(routes)] })
export class ProductDetailsModule {}
