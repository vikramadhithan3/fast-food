import { Component } from '@angular/core';
import { combineLatest, map } from 'rxjs';
import { CartService } from '../../core/services/cart.service';
import { ToastService } from '../../core/services/toast.service';
@Component({ standalone: false, selector: 'app-cart', templateUrl: './cart.component.html', styleUrls: ['./cart.component.scss'] })
export class CartComponent {
  readonly vm$ = combineLatest([this.cart.items$, this.cart.subtotal$]).pipe(map(([items, subtotal]) => ({ items, subtotal, totals: this.cart.totals(subtotal) })));
  constructor(public cart: CartService, private toast: ToastService) {}
  checkout(): void { this.toast.show('Checkout flow ready to connect with payment gateway', 'info'); }
}
