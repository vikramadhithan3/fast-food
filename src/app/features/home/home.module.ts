import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { SharedModule } from '../../shared/shared.module';
import { HomeComponent } from './home.component';
import { HeroSectionComponent } from './hero-section/hero-section.component';
const routes: Routes = [{ path: '', component: HomeComponent }];
@NgModule({ declarations: [HomeComponent, HeroSectionComponent], imports: [SharedModule, RouterModule.forChild(routes)] })
export class HomeModule {}
