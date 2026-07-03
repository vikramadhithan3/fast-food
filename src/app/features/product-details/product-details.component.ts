import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Product } from '../../core/models/product.model';
import { CartService } from '../../core/services/cart.service';
import { MenuService } from '../../core/services/menu.service';
import { ToastService } from '../../core/services/toast.service';
@Component({ standalone: false, selector: 'app-product-details', templateUrl: './product-details.component.html', styleUrls: ['./product-details.component.scss'] })
export class ProductDetailsComponent implements OnInit {
  product?: Product; activeImage = ''; quantity = 1;
  constructor(private route: ActivatedRoute, private router: Router, private menu: MenuService, private cart: CartService, private toast: ToastService) {}
  ngOnInit(): void { const id = Number(this.route.snapshot.paramMap.get('id')); this.menu.getProduct(id).subscribe(p => { if (!p) { this.router.navigateByUrl('/menu'); return; } this.product = p; this.activeImage = p.image; }); }
  add(): void { if (!this.product) return; this.cart.add(this.product, this.quantity); this.toast.show(`${this.quantity} × ${this.product.name} added`); }
}
