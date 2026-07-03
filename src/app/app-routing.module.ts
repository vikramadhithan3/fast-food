import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
const routes: Routes = [
  { path: '', loadChildren: () => import('./features/home/home.module').then(m => m.HomeModule), title: 'Crunchy Bites | Hot, Fresh & Fast' },
  { path: 'menu', loadChildren: () => import('./features/menu/menu.module').then(m => m.MenuModule), title: 'Menu | Crunchy Bites' },
  { path: 'product/:id', loadChildren: () => import('./features/product-details/product-details.module').then(m => m.ProductDetailsModule), title: 'Product Details | Crunchy Bites' },
  { path: 'cart', loadChildren: () => import('./features/cart/cart.module').then(m => m.CartModule), title: 'Cart | Crunchy Bites' },
  { path: 'offers', loadChildren: () => import('./features/offers/offers.module').then(m => m.OffersModule), title: 'Offers | Crunchy Bites' },
  { path: 'about', loadChildren: () => import('./features/about/about.module').then(m => m.AboutModule), title: 'About Us | Crunchy Bites' },
  { path: 'contact', loadChildren: () => import('./features/contact/contact.module').then(m => m.ContactModule), title: 'Contact | Crunchy Bites' },
  { path: '**', redirectTo: '' }
];

@NgModule({ imports: [RouterModule.forRoot(routes, { scrollPositionRestoration: 'enabled', anchorScrolling: 'enabled' })], exports: [RouterModule] })
export class AppRoutingModule {}
