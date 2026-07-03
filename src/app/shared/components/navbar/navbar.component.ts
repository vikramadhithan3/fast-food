import { Component } from '@angular/core';
import { CartService } from '../../../core/services/cart.service';
import { ThemeService } from '../../../core/services/theme.service';

@Component({ standalone: false, selector: 'app-navbar', templateUrl: './navbar.component.html', styleUrls: ['./navbar.component.scss'] })
export class NavbarComponent {
  open = false;
  readonly count$ = this.cart.count$;
  readonly dark$ = this.theme.dark$;
  links = [
    { label: 'Home', path: '/' }, { label: 'Menu', path: '/menu' }, { label: 'Offers', path: '/offers' }, { label: 'About Us', path: '/about' }, { label: 'Contact', path: '/contact' }
  ];
  constructor(private cart: CartService, public theme: ThemeService) {}
}
