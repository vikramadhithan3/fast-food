import { Component, Input } from '@angular/core';
import { Product } from '../../../core/models/product.model';
import { CartService } from '../../../core/services/cart.service';
import { ToastService } from '../../../core/services/toast.service';

@Component({ standalone: false, selector: 'app-product-card', templateUrl: './product-card.component.html', styleUrls: ['./product-card.component.scss'] })
export class ProductCardComponent {
  @Input({ required: true }) product!: Product;
  constructor(private cart: CartService, private toast: ToastService) {}
  add(): void { this.cart.add(this.product); this.toast.show(`${this.product.name} added to cart`); }
}
